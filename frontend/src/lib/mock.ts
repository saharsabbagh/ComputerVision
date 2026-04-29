import type { FramePrediction, ImagePrediction, PredictionLabel, VideoPrediction } from "../types";

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min);
}

function makePrediction(): Omit<ImagePrediction, "filename"> {
  const isAi = Math.random() > 0.48;
  const confidence = randomBetween(0.68, 0.96);
  const aiProbability = isAi ? confidence : 1 - confidence;
  const realProbability = 1 - aiProbability;

  return {
    prediction: isAi ? "AI-generated" : "Real",
    confidence,
    ai_probability: aiProbability,
    real_probability: realProbability,
  };
}

export async function mockImagePrediction(file: File): Promise<ImagePrediction> {
  await new Promise((resolve) => setTimeout(resolve, randomBetween(600, 1300)));
  return { filename: file.name, ...makePrediction() };
}

export async function mockVideoPrediction(file: File, samplingRate: number): Promise<VideoPrediction> {
  await new Promise((resolve) => setTimeout(resolve, randomBetween(1000, 1800)));
  const frameCount = Math.max(8, Math.min(28, Math.round(randomBetween(10, 24) / samplingRate) * samplingRate));
  const frame_results: FramePrediction[] = Array.from({ length: frameCount }, (_, index) => {
    const prediction = makePrediction();
    return {
      timestamp: `00:${String(index * samplingRate).padStart(2, "0")}`,
      ...prediction,
    };
  });

  const ai_frames = frame_results.filter((frame) => frame.prediction === "AI-generated").length;
  const real_frames = frame_results.length - ai_frames;
  const overall_prediction: PredictionLabel = ai_frames >= real_frames ? "AI-generated" : "Real";
  const relevantConfidence =
    frame_results.reduce((sum, frame) => {
      return sum + (overall_prediction === "AI-generated" ? frame.ai_probability : frame.real_probability);
    }, 0) / frame_results.length;

  return {
    filename: file.name,
    overall_prediction,
    overall_confidence: relevantConfidence,
    total_frames_sampled: frame_results.length,
    ai_frames,
    real_frames,
    frame_results,
  };
}
