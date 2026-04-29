import type { LucideIcon } from "lucide-react";
import { Card } from "./ui/card";

interface MetricCardProps {
  label: string;
  value: string | number;
  detail: string;
  icon: LucideIcon;
  tone?: "primary" | "real" | "ai" | "warning";
}

const toneClasses = {
  primary: "text-rv-primary bg-rv-primary/15 border-rv-primary/30",
  real: "text-rv-real bg-rv-real/15 border-rv-real/30",
  ai: "text-rv-ai bg-rv-ai/15 border-rv-ai/30",
  warning: "text-rv-warning bg-rv-warning/15 border-rv-warning/30",
};

export function MetricCard({ label, value, detail, icon: Icon, tone = "primary" }: MetricCardProps) {
  return (
    <Card>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-rv-muted">{label}</p>
          <p className="mt-2 text-3xl font-bold text-rv-text">{value}</p>
          <p className="mt-2 text-xs text-rv-muted">{detail}</p>
        </div>
        <div className={`rounded-2xl border p-3 ${toneClasses[tone]}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </Card>
  );
}
