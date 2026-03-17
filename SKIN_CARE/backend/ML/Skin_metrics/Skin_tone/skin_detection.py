"""
Skin Detection Module
Returns mean HSV & YCrCb values for skin region
"""

import cv2
import numpy as np
import pandas as pd
from sklearn.cluster import KMeans


# ---------------------------------------------------
# MAIN FUNCTION
# ---------------------------------------------------

def skin_detection(img_path):
    """
    Takes image path
    Returns: mean [H, Cr, Cb] of detected skin region
    """

    img = read_image(img_path)

    if img is None:
        raise ValueError("Image not found or invalid path")

    images = image_conversions(img)

    height, width = skin_predict(images)

    dframe, dframe_removed = dataframe(images)

    skin_cluster_row, skin_cluster_label = skin_cluster(dframe)

    cluster_label_mat = cluster_matrix(
        dframe, dframe_removed, skin_cluster_label, height, width
    )

    final_segment(images, cluster_label_mat)

    # Extract only H, Cr, Cb (remove Y, X, I)
    result = skin_cluster_row[0][[0, 3, 4]]

    return result.tolist()


# ---------------------------------------------------
# IMAGE READING
# ---------------------------------------------------

def read_image(path):
    img = cv2.imread(path)

    if img is None:
        return None

    max_width, max_height = 400, 500

    f1 = max_width / img.shape[1]
    f2 = max_height / img.shape[0]
    f = min(f1, f2)

    dim = (int(img.shape[1] * f), int(img.shape[0] * f))

    return cv2.resize(img, dim)


# ---------------------------------------------------
# IMAGE CONVERSIONS
# ---------------------------------------------------

def image_conversions(img_BGR):
    images = {
        "BGR": img_BGR,
        "grayscale": cv2.cvtColor(img_BGR, cv2.COLOR_BGR2GRAY)
    }

    images["thresholded"] = thresholding(images)

    images["HSV"] = cv2.cvtColor(images["thresholded"], cv2.COLOR_BGR2HSV)
    images["YCrCb"] = cv2.cvtColor(images["thresholded"], cv2.COLOR_BGR2YCrCb)

    return images


# ---------------------------------------------------
# THRESHOLDING
# ---------------------------------------------------

def thresholding(images):
    Totsu, threshold_image = cv2.threshold(
        images["grayscale"],
        0,
        255,
        cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU
    )

    masked_img = cv2.bitwise_and(
        images["BGR"],
        images["BGR"],
        mask=threshold_image
    )

    return masked_img


# ---------------------------------------------------
# SKIN PIXEL PREDICTION (Optimized)
# ---------------------------------------------------

def skin_predict(images):
    hsv = images["HSV"]
    ycrcb = images["YCrCb"]

    mask = (
        (hsv[:, :, 0] <= 170) &
        (ycrcb[:, :, 1] >= 140) &
        (ycrcb[:, :, 1] <= 170) &
        (ycrcb[:, :, 2] >= 90) &
        (ycrcb[:, :, 2] <= 120)
    )

    images["skin_predict"] = np.where(mask, 255, 0).astype(np.uint8)

    return images["grayscale"].shape


# ---------------------------------------------------
# DATAFRAME CREATION
# ---------------------------------------------------

def dataframe(images):
    h, w = images["grayscale"].shape

    dframe = pd.DataFrame({
        "H": images["HSV"][:, :, 0].flatten(),
        "Cr": images["YCrCb"][:, :, 1].flatten(),
        "Cb": images["YCrCb"][:, :, 2].flatten(),
        "I": images["skin_predict"].flatten()
    })

    dframe_removed = dframe[dframe["H"] == 0]
    dframe = dframe[dframe["H"] != 0]

    return dframe, dframe_removed


# ---------------------------------------------------
# KMEANS CLUSTERING
# ---------------------------------------------------

def skin_cluster(dframe):

    kmeans = KMeans(
        n_clusters=3,
        n_init=5,
        max_iter=100,
        random_state=42
    )

    kmeans.fit(dframe)

    centers = kmeans.cluster_centers_

    # cluster with highest I value = skin
    skin_cluster_label = np.argmax(centers[:, -1])

    dframe["cluster"] = kmeans.labels_

    skin_cluster_row = centers[skin_cluster_label]

    return np.array([skin_cluster_row]), skin_cluster_label


# ---------------------------------------------------
# CLUSTER MATRIX
# ---------------------------------------------------

def cluster_matrix(dframe, dframe_removed, skin_cluster_label, height, width):

    dframe_removed["cluster"] = -1

    dframe = pd.concat([dframe, dframe_removed]).sort_index()

    dframe["cluster"] = (
        (dframe["cluster"] == skin_cluster_label).astype(int) * 255
    )

    return dframe["cluster"].values.reshape(height, width).astype(np.uint8)


# ---------------------------------------------------
# FINAL SEGMENT
# ---------------------------------------------------

def final_segment(images, cluster_label_mat):
    images["final_segment"] = cv2.bitwise_and(
        images["BGR"],
        images["BGR"],
        mask=cluster_label_mat
    )
