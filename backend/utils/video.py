from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np


class InvalidVideoError(ValueError):
    """Raised when video frames cannot be sampled."""


def format_timestamp(seconds: float) -> str:
    minutes = int(seconds // 60)
    remaining_seconds = int(seconds % 60)
    return f"{minutes:02d}:{remaining_seconds:02d}"


def sample_video_frames(video_path: Path, every_seconds: int = 1) -> list[tuple[str, np.ndarray]]:
    """Sample one frame every N seconds from a video file."""
    if every_seconds not in {1, 2, 5}:
        every_seconds = 1

    capture = cv2.VideoCapture(str(video_path))
    if not capture.isOpened():
        raise InvalidVideoError("Uploaded file is not a readable video.")

    fps = capture.get(cv2.CAP_PROP_FPS) or 0
    frame_count = int(capture.get(cv2.CAP_PROP_FRAME_COUNT) or 0)
    if fps <= 0 or frame_count <= 0:
        capture.release()
        raise InvalidVideoError("Could not read video duration or frame rate.")

    duration_seconds = frame_count / fps
    frames: list[tuple[str, np.ndarray]] = []

    current_second = 0.0
    while current_second <= duration_seconds:
        capture.set(cv2.CAP_PROP_POS_MSEC, current_second * 1000)
        success, frame = capture.read()
        if success:
            rgb_frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            frames.append((format_timestamp(current_second), rgb_frame))
        current_second += every_seconds

    capture.release()

    if not frames:
        raise InvalidVideoError("No frames could be sampled from this video.")

    return frames
