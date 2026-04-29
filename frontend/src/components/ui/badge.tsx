import * as React from "react";
import { cn } from "../../lib/utils";

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: "ai" | "real" | "neutral" | "warning";
}

const tones = {
  ai: "border-rv-ai/40 bg-rv-ai/15 text-orange-200",
  real: "border-rv-real/40 bg-rv-real/15 text-green-200",
  neutral: "border-rv-border bg-white/5 text-rv-muted",
  warning: "border-rv-warning/50 bg-rv-warning/10 text-yellow-200",
};

export function Badge({ className, tone = "neutral", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold",
        tones[tone],
        className,
      )}
      {...props}
    />
  );
}
