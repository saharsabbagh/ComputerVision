import { BrainCircuit, Files, Gauge, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import type { UnifiedResult } from "../types";
import { ConfidenceChart } from "../components/ConfidenceChart";
import { DistributionChart } from "../components/DistributionChart";
import { MetricCard } from "../components/MetricCard";
import { ResultsTable } from "../components/ResultsTable";

interface OverviewProps {
  results: UnifiedResult[];
}

export function Overview({ results }: OverviewProps) {
  const aiCount = results.filter((result) => result.prediction === "AI-generated").length;
  const realCount = results.filter((result) => result.prediction === "Real").length;
  const avgConfidence = results.length
    ? `${Math.round((results.reduce((sum, result) => sum + result.confidence, 0) / results.length) * 100)}%`
    : "0%";

  return (
    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total Files Analyzed" value={results.length} detail="Images and videos processed" icon={Files} />
        <MetricCard label="AI-generated Detected" value={aiCount} detail="Flagged as synthetic" icon={BrainCircuit} tone="ai" />
        <MetricCard label="Real Detected" value={realCount} detail="Estimated authentic media" icon={ShieldCheck} tone="real" />
        <MetricCard label="Average Confidence" value={avgConfidence} detail="Mean model certainty" icon={Gauge} tone="warning" />
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        <DistributionChart results={results} />
        <ConfidenceChart results={results} />
      </div>
      <ResultsTable results={results.slice(0, 6)} compact />
    </motion.div>
  );
}
