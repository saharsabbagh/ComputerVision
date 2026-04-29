from __future__ import annotations

from io import BytesIO

import numpy as np
from PIL import Image, UnidentifiedImageError

IMG_SIZE = (224, 224)


class InvalidImageError(ValueError):
    """Raised when an uploaded file cannot be decoded as an image."""


def preprocess_image_bytes(file_bytes: bytes) -> np.ndarray:
    """Convert uploaded image bytes into the model's expected input tensor."""
    try:
        image = Image.open(BytesIO(file_bytes)).convert("RGB")
    except (UnidentifiedImageError, OSError) as exc:
        raise InvalidImageError("Uploaded file is not a valid image.") from exc

    image = image.resize(IMG_SIZE)
    # The saved ResNet50 model contains its own Keras preprocess_input layer.
    array = np.asarray(image, dtype=np.float32)
    return np.expand_dims(array, axis=0)


def preprocess_frame(frame: np.ndarray) -> np.ndarray:
    """Convert an RGB video frame into the same tensor format as images."""
    image = Image.fromarray(frame).convert("RGB")
    image = image.resize(IMG_SIZE)
    array = np.asarray(image, dtype=np.float32)
    return np.expand_dims(array, axis=0)
