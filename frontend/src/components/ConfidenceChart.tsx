import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { UnifiedResult, VideoPrediction } from "../types";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface ConfidenceChartProps {
  results?: UnifiedResult[];
  video?: VideoPrediction;
  title?: string;
  description?: string;
}

export function ConfidenceChart({ results = [], video, title = "Confidence by File", description = "Higher values indicate stronger model certainty." }: ConfidenceChartProps) {
  const data = video
    ? video.frame_results.map((frame) => ({
        name: frame.timestamp,
        confidence: Math.round(frame.confidence * 100),
        fill: frame.prediction === "AI-generated" ? "#F97316" : "#22C55E",
      }))
    : results.map((result) => ({
        name: result.filename.length > 14 ? `${result.filename.slice(0, 14)}...` : result.filename,
        confidence: Math.round(result.confidence * 100),
        fill: result.prediction === "AI-generated" ? "#F97316" : "#22C55E",
      }));

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>{title}</CardTitle>
          <CardDescription>{description}</CardDescription>
        </div>
      </CardHeader>
      <div className="h-72">
        <ResponsiveContainer>
          <BarChart data={data}>
            <CartesianGrid stroke="#334155" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" stroke="#94A3B8" tick={{ fontSize: 12 }} />
            <YAxis stroke="#94A3B8" domain={[0, 100]} tickFormatter={(value) => `${value}%`} />
            <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid #334155", borderRadius: 12 }} />
            <Bar dataKey="confidence" radius={[10, 10, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
