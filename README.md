# RealVision Detector

RealVision Detector is a React + FastAPI dashboard for AI vs real media detection. Users can drag and drop images or videos, run model inference, review confidence scores, inspect video frame-level results, and export CSV or JSON reports.

The project uses a trained Keras model for a People-image AI vs real classification assignment. Predictions are estimates and should not be treated as forensic proof.

## Features

- Modern React dashboard with dark cyber/forensics styling.
- Drag-and-drop image upload with preview cards.
- Batch image detection.
- Video upload with frame sampling.
- Confidence scores, AI probability, and real probability.
- Overview metrics, distribution charts, and confidence charts.
- Unified batch results table with search, filter, sort, CSV export, and JSON export.
- Mock mode for frontend testing without the backend.
- FastAPI backend for TensorFlow/Keras inference.

## Folder Structure

```text
backend/
  main.py
  requirements.txt
  models/
    ai_vs_real_detector.keras
  utils/
    preprocessing.py
    video.py
frontend/
  src/
    components/
    components/ui/
    lib/
    pages/
    App.tsx
    main.tsx
```

## Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

By default, `VITE_MOCK_MODE` is treated as `true`, so the UI can be tested without FastAPI. To use the backend, create `frontend/.env`:

```env
VITE_MOCK_MODE=false
VITE_API_BASE_URL=http://localhost:8000
```

## Backend Setup

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Fly.io Deployment

Fly app names are lowercase, so the public URLs are:

```text
https://computervision.fly.dev
https://computervision-backend.fly.dev
```

Create and deploy the backend:

```bash
cd backend
fly apps create computervision-backend
fly deploy
```

Create and deploy the frontend:

```bash
cd frontend
fly apps create computervision
fly deploy
```

The frontend build uses `VITE_MOCK_MODE=false` and `VITE_API_BASE_URL=https://computervision-backend.fly.dev`. The backend allows the deployed frontend through `CORS_ORIGINS`.

## Model Placement

Place the trained Keras model here:

```text
backend/models/ai_vs_real_detector.keras
```

The backend loads it with:

```python
from tensorflow.keras.models import load_model
model = load_model("models/ai_vs_real_detector.keras")
```

## API Endpoints

### `POST /predict/image`

Accepts one image file and returns:

```json
{
  "filename": "example.jpg",
  "prediction": "AI-generated",
  "confidence": 0.91,
  "ai_probability": 0.91,
  "real_probability": 0.09
}
```

### `POST /predict/images`

Accepts multiple image files and returns an array of image prediction results.

### `POST /predict/video`

Accepts one video file, samples frames, classifies each frame, and returns the overall result plus frame-level results.

## How Image Prediction Works

The backend converts each image to RGB, resizes it to `224 x 224`, keeps pixel values on the raw `0-255` scale, adds a batch dimension, and sends it to the saved ResNet50 Keras model. The model contains its own ResNet50 preprocessing layer. The model output is treated as one sigmoid value.

Prediction rule:

- Output `>= 0.5`: `Real`
- Output `< 0.5`: `AI-generated`

Confidence is the selected class probability.

## How Video Prediction Works

The backend temporarily stores the uploaded video, samples frames with OpenCV, preprocesses each frame like an image, and classifies each frame individually. The final video prediction uses majority voting across sampled frames plus an average confidence summary.

## Limitations

- This is not a perfect deepfake detector.
- Results depend on the People-image training dataset.
- Heavy compression, filters, screenshots, and low-resolution media can reduce accuracy.
- The model may fail on AI generators or real images that differ strongly from the training data.
- Predictions should be treated as estimates, not forensic proof.

## Future Improvements

- Add Grad-CAM heatmaps.
- Add model comparison mode for CNN, VGG16, and ResNet50.
- Add authentication.
- Add history database.
- Add PDF report generation.
- Add better video temporal analysis.
- Fine-tune transfer learning models.
# ComputerVision
