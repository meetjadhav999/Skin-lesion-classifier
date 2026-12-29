"""
Loads the trained EfficientNet-B3 model once (lazily, on first request) and runs
inference + Grad-CAM. Kept separate from views.py so the ML logic is easy to find
and test independently of Django request/response handling.

Note: torch/timm/pytorch_grad_cam are imported lazily inside functions, not at the
top of this file. This means `python manage.py <any command>` -- including things
like makemigrations that have nothing to do with the model -- doesn't require those
(large) packages to be installed just to import this module via views.py -> urls.py.
They're only actually needed once a real prediction request comes in.
"""

import base64
import io
import os
import threading

from django.conf import settings
from .class_info import CLASS_INFO

MODEL_PATH = os.path.join(settings.BASE_DIR, "model", "skin_lesion_efficientnet_b3_v3.pth")


class _ModelState:
    """Lazily-loaded singleton so the (large) model and its dependencies are
    loaded once per process, on the first prediction request, rather than at
    import time."""

    def __init__(self):
        self.lock = threading.Lock()
        self.loaded = False
        self.model = None
        self.cam = None
        self.class_to_idx = None
        self.idx_to_class = None
        self.img_size = 224
        self.eval_transform = None
        self.device = None

    def load(self):
        if self.loaded:
            return
        with self.lock:
            if self.loaded:  # re-check after acquiring the lock
                return

            # Heavy imports happen here, on first actual use.
            import torch
            import torch.nn as nn
            import timm
            from torchvision import transforms
            from pytorch_grad_cam import GradCAM

            self.device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

            if not os.path.exists(MODEL_PATH):
                raise FileNotFoundError(
                    f"Model file not found at {MODEL_PATH}. Download "
                    "'skin_lesion_efficientnet_b3_v2.pth' from your Google Drive "
                    "(HAM10000 folder) and place it in the backend's model/ folder."
                )

            class SkinLesionClassifier(nn.Module):
                """Must match the architecture used during training exactly."""

                def __init__(self, num_classes=7, pretrained=False, backbone_name="efficientnet_b3"):
                    super().__init__()
                    self.backbone = timm.create_model(backbone_name, pretrained=pretrained, num_classes=0)
                    in_features = self.backbone.num_features
                    self.classifier = nn.Sequential(
                        nn.Linear(in_features, 256),
                        nn.ReLU(),
                        nn.Dropout(0.4),
                        nn.Linear(256, num_classes),
                    )

                def forward(self, x):
                    return self.classifier(self.backbone(x))

            checkpoint = torch.load(MODEL_PATH, map_location=self.device)
            self.class_to_idx = checkpoint["class_to_idx"]
            self.idx_to_class = checkpoint["idx_to_class"]
            self.img_size = checkpoint["img_size"]

            model = SkinLesionClassifier(num_classes=len(self.class_to_idx), pretrained=False)
            model.load_state_dict(checkpoint["model_state_dict"])
            model.to(self.device)
            model.eval()
            self.model = model

            target_layers = [model.backbone.blocks[-1]]
            self.cam = GradCAM(model=model, target_layers=target_layers)

            self.eval_transform = transforms.Compose([
                transforms.Resize((self.img_size, self.img_size)),
                transforms.ToTensor(),
                transforms.Normalize(mean=[0.485, 0.456, 0.406], std=[0.229, 0.224, 0.225]),
            ])

            self.loaded = True
            print(f"[classifier] Model loaded on {self.device}. Classes: {self.class_to_idx}")


_state = _ModelState()


def predict_and_explain(pil_image) -> dict:
    """
    Runs the model on a PIL image and returns a dict with the prediction,
    confidence, per-class probabilities, a Grad-CAM heatmap overlay (both as a
    base64 data URI and as raw PNG bytes for saving to disk).
    """
    _state.load()

    import numpy as np
    import torch
    from PIL import Image
    from pytorch_grad_cam.utils.image import show_cam_on_image

    pil_image = pil_image.convert("RGB")
    input_tensor = _state.eval_transform(pil_image).unsqueeze(0).to(_state.device)

    rgb_img = pil_image.resize((_state.img_size, _state.img_size))
    rgb_img_np = np.array(rgb_img).astype(np.float32) / 255.0

    with torch.no_grad():
        outputs = _state.model(input_tensor)
        probs = torch.softmax(outputs, dim=1)[0]
        predicted_idx = outputs.argmax(dim=1).item()

    grayscale_cam = _state.cam(input_tensor=input_tensor, targets=None)[0, :]
    heatmap_overlay = show_cam_on_image(rgb_img_np, grayscale_cam, use_rgb=True)

    heatmap_pil = Image.fromarray(heatmap_overlay)
    buffer = io.BytesIO()
    heatmap_pil.save(buffer, format="PNG")
    heatmap_bytes = buffer.getvalue()
    heatmap_b64 = base64.b64encode(heatmap_bytes).decode("utf-8")

    dx_code = _state.idx_to_class[predicted_idx]
    info = CLASS_INFO[dx_code]
    class_probabilities = {
        CLASS_INFO[_state.idx_to_class[i]]["name"]: round(probs[i].item() * 100, 1)
        for i in range(len(_state.idx_to_class))
    }

    return {
        "dx_code": dx_code,
        "prediction": info["name"],
        "risk": info["risk"],
        "note": info["note"],
        "confidence_pct": round(probs[predicted_idx].item() * 100, 1),
        "class_probabilities": class_probabilities,
        "heatmap_base64": f"data:image/png;base64,{heatmap_b64}",
        "heatmap_bytes": heatmap_bytes,  # raw PNG bytes, for saving to disk in views.py
    }


def health_status() -> dict:
    return {
        "status": "ok",
        "model_loaded": _state.loaded,
        "device": str(_state.device) if _state.device else "not loaded yet",
    }
