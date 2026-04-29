import { useState } from "react";
import { motion } from "framer-motion";
import { predictVideo } from "../lib/api";
import { nowLabel } from "../lib/utils";
import type { UnifiedResult, VideoPrediction } from "../types";
import { ConfidenceChart } from "../components/ConfidenceChart";
import { DistributionChart } from "../components/DistributionChart";
import { ResultsTable } from "../components/ResultsTable";
import { UploadDropzone } from "../components/UploadDropzone";
import { VideoSummary } from "../components/VideoSummary";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";

interface VideoDetectionProps {
  onResults: (results: UnifiedResult[]) => void;
}

export function VideoDetection({ onResults }: VideoDetectionProps) {
  const [file, setFile] = useState<File | null>(null);
  const [samplingRate, setSamplingRate] = useState(1);
  const [threshold, setThreshold] = useState(0.5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<VideoPrediction | null>(null);

  async function analyzeVideo() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const prediction = await predictVideo(file, samplingRate);
      setResult(prediction);
      onResults([
        {
          id: crypto.randomUUID(),
          filename: prediction.filename,
          type: "Video",
          prediction: prediction.overall_prediction,
          confidence: prediction.overall_confidence,
          ai_probability: prediction.ai_frames / prediction.total_frames_sampled,
          real_probability: prediction.real_frames / prediction.total_frames_sampled,
          analyzedAt: nowLabel(),
        },
      ]);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Video analysis failed.");
    } finally {
      setLoading(false);
    }
  }

  const frameRows: UnifiedResult[] =
    result?.frame_results.map((frame) => ({
      id: `${result.filename}-${frame.timestamp}`,
      filename: `Frame ${frame.timestamp}`,
      type: "Video",
      prediction: frame.prediction,
      confidence: frame.confidence,
      ai_probability: frame.ai_probability,
      real_probability: frame.real_probability,
      analyzedAt: frame.timestamp,
    })) ?? [];

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <UploadDropzone
        title="Upload a video to analyze sampled frames."
        subtitle="Drag and drop MP4, MOV, or WEBM. The backend samples frames and classifies each frame."
        accept="video/mp4,video/quicktime,video/webm"
        onFiles={(files) => {
          setFile(files[0]);
          setResult(null);
        }}
      />

      <Card>
        <div className="grid gap-5 lg:grid-cols-3">
          <div>
            <label className="mb-2 block text-sm font-semibold text-rv-text">Frame sampling rate</label>
            <select
              value={samplingRate}
              onChange={(event) => setSamplingRate(Number(event.target.value))}
              className="focus-ring w-full rounded-xl border border-rv-border bg-rv-elevated px-3 py-2 text-rv-text"
            >
              <option value={1}>1 frame per second</option>
              <option value={2}>1 frame every 2 seconds</option>
              <option value={5}>1 frame every 5 seconds</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm font-semibold text-rv-text">Confidence threshold: {threshold.toFixed(2)}</label>
            <input
              type="range"
              min={0.5}
              max={0.95}
              step={0.01}
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
              className="w-full accent-rv-primary"
            />
            <p className="mt-2 text-xs text-rv-muted">Used as a review aid in the dashboard display.</p>
          </div>
          <div className="flex flex-col justify-end">
            <Button onClick={analyzeVideo} disabled={!file || loading}>
              {loading ? "Analyzing Video..." : "Analyze Video"}
            </Button>
            {file && <p className="mt-2 text-xs text-rv-muted">Selected: {file.name}</p>}
            {error && <p className="mt-2 text-sm text-rv-ai">{error}</p>}
          </div>
        </div>
      </Card>

      {result && (
        <>
          <VideoSummary result={result} />
          <div className="grid gap-6 xl:grid-cols-2">
            <ConfidenceChart video={result} title="Frame Prediction Timeline" description="Confidence score for each sampled frame." />
            <DistributionChart results={frameRows} />
          </div>
          <ResultsTable results={frameRows} compact={false} />
        </>
      )}
    </motion.div>
  );
}
