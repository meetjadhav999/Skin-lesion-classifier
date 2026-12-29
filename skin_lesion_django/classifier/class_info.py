# Display metadata per HAM10000 class: friendly name, risk tier, and a short
# explanatory note shown alongside each prediction.
CLASS_INFO = {
    "akiec": {
        "name": "Actinic keratosis",
        "risk": "Monitor",
        "note": "A rough, sun-related patch that can require professional review. Consider discussing persistent changes with a dermatologist.",
    },
    "bcc": {
        "name": "Basal cell carcinoma (suspected)",
        "risk": "High",
        "note": "The model flagged features associated with basal cell carcinoma. This should be evaluated by a qualified dermatologist.",
    },
    "bkl": {
        "name": "Benign keratosis-like lesion",
        "risk": "Low",
        "note": "A typically harmless, wart-like growth. Continue routine monitoring for visible changes.",
    },
    "df": {
        "name": "Dermatofibroma",
        "risk": "Low",
        "note": "A common, non-cancerous skin nodule. No urgent action is typically needed.",
    },
    "mel": {
        "name": "Melanoma (suspected)",
        "risk": "High",
        "note": "The model flagged irregular features associated with melanoma. A concerning lesion should be evaluated promptly by a qualified dermatologist.",
    },
    "nv": {
        "name": "Melanocytic nevus (benign mole)",
        "risk": "Low",
        "note": "A common, non-cancerous mole. Continue monitoring for visible changes over time.",
    },
    "vasc": {
        "name": "Vascular lesion",
        "risk": "Monitor",
        "note": "A blood-vessel-related skin lesion. Discuss with a dermatologist if it changes in size, shape, or color.",
    },
}
