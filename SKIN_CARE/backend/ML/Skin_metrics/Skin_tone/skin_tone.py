"""
Skin Tone Classification (1–6)
Based on cosine similarity with dataset RGB values
"""

import pandas as pd
import os
from sklearn.metrics.pairwise import cosine_similarity


# -----------------------------
# CONFIG
# -----------------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_PATH = os.path.join(BASE_DIR, "public", "skin_tone_dataset.csv")


# -----------------------------
# MAIN FUNCTION
# -----------------------------
def skin_tone(mean_values):
    """
    mean_values: [R, G, B]
    Returns: tone (int between 1 and 6)
    """

    # Validate input
    if not isinstance(mean_values, (list, tuple)) or len(mean_values) != 3:
        raise ValueError("mean_values must be a list of 3 RGB values")

    if not all(isinstance(x, (int, float)) for x in mean_values):
        raise ValueError("RGB values must be numbers")

    # Load dataset
    if not os.path.exists(DATASET_PATH):
        raise FileNotFoundError(f"Dataset not found at {DATASET_PATH}")

    df = pd.read_csv(DATASET_PATH)

    # Validate dataset structure
    if not {"Type"}.issubset(df.columns):
        raise ValueError("Dataset must contain 'Type' column")

    if df.shape[1] < 4:
        raise ValueError("Dataset must have columns: Type, R, G, B")

    # Compute cosine similarity
    similarities = cosine_similarity(
        df.iloc[:, 1:4].values,
        [mean_values]
    )

    df["similarity"] = similarities.flatten()

    # Get best match
    best_match = df.sort_values(by="similarity", ascending=False).iloc[0]

    tone = int(best_match["Type"])

    # Ensure tone is between 1–6
    if tone < 1 or tone > 6:
        tone = 3  # fallback

    return tone
