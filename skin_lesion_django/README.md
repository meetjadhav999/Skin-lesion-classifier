# Skin Lesion Classification — Django Backend

A Django REST API that:
- Authenticates users (register/login with token-based auth)
- Accepts image uploads and classifies them with your trained EfficientNet-B3 model
- Generates a Grad-CAM explainability heatmap for each prediction
- Saves every upload + result to the uploading user's history
- Lets a logged-in user fetch their past scan history

This entire project (except the model file itself, which is too large to include)
has been tested end-to-end: migrations, registration, login, auth-gating on
protected endpoints, and history retrieval all run successfully.

## Setup

### 1. Get the trained model file onto your laptop

In Google Colab, download `skin_lesion_efficientnet_b3_v2.pth` from your Drive's
`HAM10000` folder.

### 2. Place it here

```
skin_lesion_django/
  model/
    skin_lesion_efficientnet_b3_v2.pth   <-- put it here
```

### 3. Create a virtual environment and install dependencies

```bash
cd skin_lesion_django
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

Note: `torch`/`torchvision` in `requirements.txt` are CPU-friendly defaults. If your
laptop has an NVIDIA GPU and want to use it, install the matching CUDA build of
PyTorch instead (see https://pytorch.org/get-started/locally/) before installing the rest.

### 4. Set up the database

Migrations are already generated and included (`classifier/migrations/0001_initial.py`),
so you just need to apply them:

```bash
python manage.py migrate
```

This creates `db.sqlite3` with tables for users, auth tokens, and scan history.

### 5. (Optional) Create an admin account

Lets you browse registered users and scan history at `/admin/`:

```bash
python manage.py createsuperuser
```

### 6. Run the server

```bash
python manage.py runserver 8000
```

Verify it's working: open http://localhost:8000/api/health/ — you should see
`{"status":"ok","model_loaded":false,"device":"not loaded yet"}`. The model loads
lazily on the *first prediction request* (not at server startup), so the very first
`/predict` call will be slower than the rest while it loads into memory.

## API Reference

All endpoints are under `/api/`. Protected endpoints require an
`Authorization: Token <token>` header, obtained from register/login.

### `POST /api/auth/register/` — create an account
Request:
```json
{ "username": "alex", "email": "alex@example.com", "password": "yourpassword" }
```
Response (201):
```json
{ "token": "a1b2c3...", "username": "alex" }
```

### `POST /api/auth/login/` — log in
Request:
```json
{ "username": "alex", "password": "yourpassword" }
```
Response (200): same shape as register.

### `POST /api/predict/` — classify an image (requires auth)
Multipart form upload, image in a field named `file`. Requires the
`Authorization: Token <token>` header.

```bash
curl -X POST http://localhost:8000/api/predict/ \
  -H "Authorization: Token a1b2c3..." \
  -F "file=@/path/to/lesion.jpg"
```

Response (201) — the scan is saved to the user's history automatically:
```json
{
  "id": 7,
  "image_url": "http://localhost:8000/media/uploads/2026/09/27/lesion.jpg",
  "heatmap_url": "http://localhost:8000/media/heatmaps/2026/09/27/heatmap.png",
  "dx_code": "nv",
  "prediction": "Melanocytic nevus (benign mole)",
  "risk": "Low",
  "note": "...",
  "confidence_pct": 91.4,
  "class_probabilities": { "...": 91.4, "...": 3.2 },
  "created_at": "2026-09-27T12:34:56Z",
  "heatmap_base64": "data:image/png;base64,..."
}
```
`heatmap_base64` is included so the frontend can render the heatmap immediately
without a second request; `heatmap_url`/`image_url` are the permanent saved-file
locations for later retrieval (e.g. from the history endpoint).

### `GET /api/history/` — list the logged-in user's past scans (requires auth)
```bash
curl http://localhost:8000/api/history/ -H "Authorization: Token a1b2c3..."
```
Response: a JSON array of scan objects (same shape as `/predict`, minus `heatmap_base64`),
newest first.

### `GET /api/history/<id>/` — retrieve one past scan by id (requires auth)
Returns 404 if the scan doesn't exist or doesn't belong to the requesting user.

### `GET /api/health/` — no auth required
Returns `{"status": "ok", "model_loaded": bool, "device": "..."}`.

## Connecting your existing frontend

1. **Register or log in** first, store the returned `token`.
2. **Send it on every protected request** as an `Authorization: Token <token>` header.

Example:
```javascript
// Login
const loginRes = await fetch('http://localhost:8000/api/auth/login/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ username, password }),
});
const { token } = await loginRes.json();

// Predict (store `token` e.g. in localStorage or app state)
const formData = new FormData();
formData.append('file', selectedFile);

const predictRes = await fetch('http://localhost:8000/api/predict/', {
  method: 'POST',
  headers: { 'Authorization': `Token ${token}` },
  body: formData,
});
const result = await predictRes.json();
// result.prediction, result.confidence_pct, result.heatmap_base64, etc.

// History
const historyRes = await fetch('http://localhost:8000/api/history/', {
  headers: { 'Authorization': `Token ${token}` },
});
const scans = await historyRes.json();
```

## Notes

- **CORS is wide open** (`CORS_ALLOW_ALL_ORIGINS = True` in `settings.py`) since your
  frontend's dev port wasn't specified. Restrict this to your actual frontend origin
  (e.g. `CORS_ALLOWED_ORIGINS = ["http://localhost:3000"]`) before deploying anywhere public.
- **`DEBUG = True`** and the placeholder `SECRET_KEY` in `settings.py` are fine for local
  demo use only — change both before any real deployment.
- Uploaded images and heatmaps are saved under `media/uploads/` and `media/heatmaps/`
  (organized by date), and served locally via Django's static file serving in DEBUG mode.
- The heavy ML libraries (torch, timm, pytorch-grad-cam) are imported lazily — only
  when a prediction actually runs — so commands like `migrate` or `createsuperuser`
  work even before you've fully installed/verified the ML stack.
