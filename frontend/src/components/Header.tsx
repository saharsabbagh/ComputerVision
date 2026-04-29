import { Download, FlaskConical } from "lucide-react";
import { exportResultsCsv } from "../lib/export";
import type { UnifiedResult } from "../types";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

interface HeaderProps {
  results: UnifiedResult[];
}

export function Header({ results }: HeaderProps) {
  return (
    <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <div className="mb-3 flex items-center gap-3">
          <Badge tone="neutral" className="gap-1.5">
            <FlaskConical className="h-3.5 w-3.5" />
            Prototype
          </Badge>
          <Badge tone="warning">Estimate only</Badge>
        </div>
        <h1 className="font-mono text-3xl font-bold tracking-tight text-rv-text md:text-4xl">
          AI vs Real Media Detection Dashboard
        </h1>
        <p className="mt-2 max-w-3xl text-rv-muted">
          Upload images or videos to estimate whether content is AI-generated or real.
        </p>
      </div>
      <Button onClick={() => exportResultsCsv(results)} disabled={!results.length} variant="secondary">
        <Download className="h-4 w-4" />
        Export Report
      </Button>
    </header>
  );
}
