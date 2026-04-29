export type PageId = "overview" | "image" | "video" | "batch" | "about";

export type PredictionLabel = "AI-generated" | "Real";

export interface ImagePrediction {
  filename: string;
  prediction: PredictionLabel;
  confidence: number;
  ai_probability: number;
  real_probability: number;
}

export interface FramePrediction {
  timestamp: string;
  prediction: PredictionLabel;
  confidence: number;
  ai_probability: number;
  real_probability: number;
}

export interface VideoPrediction {
  filename: string;
  overall_prediction: PredictionLabel;
  overall_confidence: number;
  total_frames_sampled: number;
  ai_frames: number;
  real_frames: number;
  frame_results: FramePrediction[];
}

export interface UnifiedResult {
  id: string;
  filename: string;
  type: "Image" | "Video";
  prediction: PredictionLabel;
  confidence: number;
  ai_probability: number;
  real_probability: number;
  analyzedAt: string;
}

export interface ImageUploadItem {
  id: string;
  file: File;
  previewUrl: string;
  status: "idle" | "loading" | "done" | "error";
  result?: ImagePrediction;
  error?: string;
}
