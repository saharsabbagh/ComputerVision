import type { ImagePrediction, VideoPrediction } from "../types";
import { mockImagePrediction, mockVideoPrediction } from "./mock";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000";
export const MOCK_MODE = (import.meta.env.VITE_MOCK_MODE ?? "true") === "true";

async function parseJsonResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.detail ?? "Prediction request failed.");
  }
  return response.json() as Promise<T>;
}

export async function predictImage(file: File): Promise<ImagePrediction> {
  if (MOCK_MODE) {
    return mockImagePrediction(file);
  }

  const formData = new FormData();
  formData.append("file", file);
  const response = await fetch(`${API_BASE_URL}/predict/image`, {
    method: "POST",
    body: formData,
  });
  return parseJsonResponse<ImagePrediction>(response);
}

export async function predictImages(files: File[]): Promise<ImagePrediction[]> {
  if (MOCK_MODE) {
    return Promise.all(files.map((file) => mockImagePrediction(file)));
  }

  const formData = new FormData();
  files.forEach((file) => formData.append("files", file));
  const response = await fetch(`${API_BASE_URL}/predict/images`, {
    method: "POST",
    body: formData,
  });
  return parseJsonResponse<ImagePrediction[]>(response);
}

export async function predictVideo(file: File, samplingRate: number): Promise<VideoPrediction> {
  if (MOCK_MODE) {
    return mockVideoPrediction(file, samplingRate);
  }

  const formData = new FormData();
  formData.append("file", file);
  formData.append("sampling_rate", String(samplingRate));
  const response = await fetch(`${API_BASE_URL}/predict/video`, {
    method: "POST",
    body: formData,
  });
  return parseJsonResponse<VideoPrediction>(response);
}
