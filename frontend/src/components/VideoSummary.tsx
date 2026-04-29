import { Film, Gauge, Layers3, ShieldAlert } from "lucide-react";
import type { VideoPrediction } from "../types";
import { formatPercent } from "../lib/utils";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";

interface VideoSummaryProps {
  result: VideoPrediction;
}

export function VideoSummary({ result }: VideoSummaryProps) {
  return (
    <Card>
      <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-rv-muted">Video file</p>
          <h3 className="text-xl font-semibold text-rv-text">{result.filename}</h3>
        </div>
        <Badge tone={result.overall_prediction === "Real" ? "real" : "ai"}>{result.overall_prediction}</Badge>
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        <SummaryItem icon={Gauge} label="Overall Confidence" value={formatPercent(result.overall_confidence)} />
        <SummaryItem icon={Layers3} label="Frames Sampled" value={result.total_frames_sampled} />
        <SummaryItem icon={ShieldAlert} label="AI Frames" value={result.ai_frames} />
        <SummaryItem icon={Film} label="Real Frames" value={result.real_frames} />
      </div>
    </Card>
  );
}

function SummaryItem({ icon: Icon, label, value }: { icon: typeof Gauge; label: string; value: string | number }) {
  return (
    <div className="rounded-2xl border border-rv-border bg-rv-elevated/60 p-4">
      <Icon className="mb-3 h-5 w-5 text-rv-primary" />
      <p className="text-xs text-rv-muted">{label}</p>
      <p className="mt-1 text-xl font-bold text-rv-text">{value}</p>
    </div>
  );
}
