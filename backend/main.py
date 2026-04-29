from __future__ import annotations

import os
import tempfile
from pathlib import Path
from typing import Any

import numpy as np
from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from tensorflow.keras.models import load_model

from utils.preprocessing import InvalidImageError, preprocess_frame, preprocess_image_bytes
from utils.video import InvalidVideoError, sample_video_frames

MODEL_PATH = Path("models/ai_vs_real_detector.keras")
DEFAULT_CORS_ORIGINS = (
    "http://localhost:5173,"
    "http://127.0.0.1:5173,"
    "https://computervision.fly.dev"
)


def get_cors_origins() -> list[str]:
    return [
        origin.strip()
        for origin in os.getenv("CORS_ORIGINS", DEFAULT_CORS_ORIGINS).split(",")
        if origin.strip()
    ]

app = FastAPI(
    title="RealVision Detector API",
    description="FastAPI inference service for AI vs real media detection.",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=get_cors_origins(),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

model = load_model("models/ai_vs_real_detector.keras")


def classify_probability(raw_output: float) -> dict[str, Any]:
    # Keras assigned labels alphabetically in training: ai=0, real=1.
    real_probability = float(raw_output)
    ai_probability = float(1.0 - raw_output)

    if ai_probability >= 0.5:
        prediction = "AI-generated"
        confidence = ai_probability
    else:
        prediction = "Real"
        confidence = real_probability

    return {
        "prediction": prediction,
        "confidence": round(confidence, 4),
        "ai_probability": round(ai_probability, 4),
        "real_probability": round(real_probability, 4),
    }


def predict_tensor(tensor: np.ndarray) -> dict[str, Any]:
    output = model.predict(tensor, verbose=0)
    raw_value = float(np.ravel(output)[0])
    return classify_probability(raw_value)


def ensure_content_type(file: UploadFile, allowed_prefix: str) -> None:
    if file.content_type is None or not file.content_type.startswith(allowed_prefix):
        raise HTTPException(
            status_code=400,
            detail=f"Invalid file type. Expected {allowed_prefix.rstrip('/')} upload.",
        )


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "model": "loaded" if MODEL_PATH.exists() else "missing"}


@app.post("/predict/image")
async def predict_image(file: UploadFile = File(...)) -> dict[str, Any]:
    ensure_content_type(file, "image/")
    try:
        tensor = preprocess_image_bytes(await file.read())
        result = predict_tensor(tensor)
    except InvalidImageError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Image prediction failed.") from exc

    return {"filename": file.filename, **result}


@app.post("/predict/images")
async def predict_images(files: list[UploadFile] = File(...)) -> list[dict[str, Any]]:
    if not files:
        raise HTTPException(status_code=400, detail="No image files were uploaded.")

    results = []
    for file in files:
        results.append(await predict_image(file))
    return results


@app.post("/predict/video")
async def predict_video(
    file: UploadFile = File(...),
    sampling_rate: int = Form(1),
) -> dict[str, Any]:
    ensure_content_type(file, "video/")

    suffix = Path(file.filename or "uploaded_video").suffix or ".mp4"
    temp_path: Path | None = None

    try:
        with tempfile.NamedTemporaryFile(delete=False, suffix=suffix) as temp_file:
            temp_file.write(await file.read())
            temp_path = Path(temp_file.name)

        sampled_frames = sample_video_frames(temp_path, every_seconds=sampling_rate)
        frame_results = []

        for timestamp, frame in sampled_frames:
            result = predict_tensor(preprocess_frame(frame))
            frame_results.append({"timestamp": timestamp, **result})

    except InvalidVideoError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(status_code=500, detail="Video prediction failed.") from exc
    finally:
        if temp_path and temp_path.exists():
            temp_path.unlink(missing_ok=True)

    ai_frames = sum(1 for result in frame_results if result["prediction"] == "AI-generated")
    real_frames = len(frame_results) - ai_frames
    overall_prediction = "AI-generated" if ai_frames >= real_frames else "Real"
    avg_confidence = (
        sum(
            result["ai_probability"] if overall_prediction == "AI-generated" else result["real_probability"]
            for result in frame_results
        )
        / len(frame_results)
    )

    return {
        "filename": file.filename,
        "overall_prediction": overall_prediction,
        "overall_confidence": round(avg_confidence, 4),
        "total_frames_sampled": len(frame_results),
        "ai_frames": ai_frames,
        "real_frames": real_frames,
        "frame_results": frame_results,
    }
