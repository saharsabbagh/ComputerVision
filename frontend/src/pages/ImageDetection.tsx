import { useState } from "react";
import { motion } from "framer-motion";
import { predictImage, predictImages } from "../lib/api";
import { nowLabel } from "../lib/utils";
import type { ImageUploadItem, UnifiedResult } from "../types";
import { ImageResultCard } from "../components/ImageResultCard";
import { UploadDropzone } from "../components/UploadDropzone";
import { Button } from "../components/ui/button";

interface ImageDetectionProps {
  onResults: (results: UnifiedResult[]) => void;
}

export function ImageDetection({ onResults }: ImageDetectionProps) {
  const [items, setItems] = useState<ImageUploadItem[]>([]);

  function addFiles(files: File[]) {
    const imageFiles = files.filter((file) => file.type.startsWith("image/"));
    setItems((current) => [
      ...imageFiles.map((file) => ({
        id: crypto.randomUUID(),
        file,
        previewUrl: URL.createObjectURL(file),
        status: "idle" as const,
      })),
      ...current,
    ]);
  }

  async function analyzeOne(id: string) {
    const item = items.find((candidate) => candidate.id === id);
    if (!item) return;

    setItems((current) => current.map((candidate) => (candidate.id === id ? { ...candidate, status: "loading" } : candidate)));
    try {
      const result = await predictImage(item.file);
      setItems((current) => current.map((candidate) => (candidate.id === id ? { ...candidate, status: "done", result } : candidate)));
      onResults([
        {
          id: crypto.randomUUID(),
          filename: result.filename,
          type: "Image",
          prediction: result.prediction,
          confidence: result.confidence,
          ai_probability: result.ai_probability,
          real_probability: result.real_probability,
          analyzedAt: nowLabel(),
        },
      ]);
    } catch (error) {
      setItems((current) =>
        current.map((candidate) =>
          candidate.id === id ? { ...candidate, status: "error", error: error instanceof Error ? error.message : "Analysis failed." } : candidate,
        ),
      );
    }
  }

  async function analyzeAll() {
    const pending = items.filter((item) => item.status !== "done");
    if (!pending.length) return;
    setItems((current) => current.map((item) => (item.status === "done" ? item : { ...item, status: "loading" })));
    try {
      const predictions = await predictImages(pending.map((item) => item.file));
      const analyzedAt = nowLabel();
      setItems((current) =>
        current.map((item) => {
          const index = pending.findIndex((pendingItem) => pendingItem.id === item.id);
          return index >= 0 ? { ...item, status: "done", result: predictions[index] } : item;
        }),
      );
      onResults(
        predictions.map((result) => ({
          id: crypto.randomUUID(),
          filename: result.filename,
          type: "Image",
          prediction: result.prediction,
          confidence: result.confidence,
          ai_probability: result.ai_probability,
          real_probability: result.real_probability,
          analyzedAt,
        })),
      );
    } catch (error) {
      setItems((current) =>
        current.map((item) => ({
          ...item,
          status: item.status === "loading" ? "error" : item.status,
          error: error instanceof Error ? error.message : "Batch analysis failed.",
        })),
      );
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <UploadDropzone
        title="Drag and drop images here"
        subtitle="Supports JPG, JPEG, PNG, WEBP. Analyze one image or run batch detection."
        accept="image/jpeg,image/jpg,image/png,image/webp"
        multiple
        onFiles={addFiles}
      />

      {items.length > 0 && (
        <div className="flex items-center justify-between">
          <p className="text-sm text-rv-muted">{items.length} image file(s) staged for detection.</p>
          <Button onClick={analyzeAll}>Analyze All</Button>
        </div>
      )}

      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {items.map((item) => (
          <ImageResultCard key={item.id} item={item} onAnalyze={analyzeOne} />
        ))}
      </div>
    </motion.div>
  );
}
