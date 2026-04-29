import { Loader2, ScanSearch } from "lucide-react";
import type { ImageUploadItem } from "../types";
import { formatPercent } from "../lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

interface ImageResultCardProps {
  item: ImageUploadItem;
  onAnalyze: (id: string) => void;
}

function ProbabilityBar({ label, value, tone }: { label: string; value: number; tone: "ai" | "real" }) {
  return (
    <div>
      <div className="mb-1 flex justify-between text-xs text-rv-muted">
        <span>{label}</span>
        <span>{formatPercent(value)}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-950/70">
        <div
          className={tone === "ai" ? "h-full rounded-full bg-rv-ai" : "h-full rounded-full bg-rv-real"}
          style={{ width: formatPercent(value) }}
        />
      </div>
    </div>
  );
}

export function ImageResultCard({ item, onAnalyze }: ImageResultCardProps) {
  const result = item.result;

  return (
    <Card className="overflow-hidden p-0">
      <img src={item.previewUrl} alt={item.file.name} className="h-48 w-full object-cover" />
      <div className="space-y-4 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-semibold text-rv-text">{item.file.name}</p>
            <p className="text-xs text-rv-muted">{(item.file.size / 1024).toFixed(1)} KB</p>
          </div>
          {result && <Badge tone={result.prediction === "Real" ? "real" : "ai"}>{result.prediction}</Badge>}
        </div>

        {item.status === "loading" && (
          <div className="rounded-xl border border-rv-border bg-white/5 p-4 text-sm text-rv-muted">
            <Loader2 className="mr-2 inline h-4 w-4 animate-spin text-rv-primary" />
            Analyzing visual fingerprints...
          </div>
        )}

        {item.status === "error" && <p className="text-sm text-rv-ai">{item.error}</p>}

        {result ? (
          <div className="space-y-3">
            <p className="text-sm text-rv-muted">
              Confidence: <span className="font-semibold text-rv-text">{formatPercent(result.confidence)}</span>
            </p>
            <ProbabilityBar label="AI probability" value={result.ai_probability} tone="ai" />
            <ProbabilityBar label="Real probability" value={result.real_probability} tone="real" />
          </div>
        ) : (
          <Button className="w-full" onClick={() => onAnalyze(item.id)} disabled={item.status === "loading"}>
            <ScanSearch className="h-4 w-4" />
            Analyze
          </Button>
        )}
      </div>
    </Card>
  );
}
