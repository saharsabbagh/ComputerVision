import { useMemo, useState } from "react";
import { Download, Search } from "lucide-react";
import type { PredictionLabel, UnifiedResult } from "../types";
import { exportResultsCsv, exportResultsJson } from "../lib/export";
import { formatPercent } from "../lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";

interface ResultsTableProps {
  results: UnifiedResult[];
  compact?: boolean;
}

export function ResultsTable({ results, compact = false }: ResultsTableProps) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"All" | PredictionLabel>("All");
  const [sortDescending, setSortDescending] = useState(true);

  const filteredResults = useMemo(() => {
    return results
      .filter((result) => filter === "All" || result.prediction === filter)
      .filter((result) => result.filename.toLowerCase().includes(query.toLowerCase()))
      .sort((a, b) => (sortDescending ? b.confidence - a.confidence : a.confidence - b.confidence));
  }, [filter, query, results, sortDescending]);

  return (
    <Card>
      {!compact && (
        <div className="mb-5 flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h3 className="text-lg font-semibold text-rv-text">Unified Batch Results</h3>
            <p className="text-sm text-rv-muted">Search, filter, sort, and export all analysis results.</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-rv-border bg-rv-elevated px-3 py-2">
              <Search className="h-4 w-4 text-rv-muted" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search filename"
                className="w-40 bg-transparent text-sm text-rv-text outline-none placeholder:text-rv-muted"
              />
            </div>
            <select
              value={filter}
              onChange={(event) => setFilter(event.target.value as "All" | PredictionLabel)}
              className="focus-ring rounded-xl border border-rv-border bg-rv-elevated px-3 py-2 text-sm text-rv-text"
            >
              <option>All</option>
              <option>AI-generated</option>
              <option>Real</option>
            </select>
            <Button variant="secondary" onClick={() => setSortDescending((value) => !value)}>
              Sort {sortDescending ? "High" : "Low"}
            </Button>
            <Button variant="secondary" onClick={() => exportResultsCsv(filteredResults)} disabled={!filteredResults.length}>
              <Download className="h-4 w-4" /> CSV
            </Button>
            <Button variant="secondary" onClick={() => exportResultsJson(filteredResults)} disabled={!filteredResults.length}>
              JSON
            </Button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>File name</TableHead>
              {!compact && <TableHead>Type</TableHead>}
              <TableHead>Prediction</TableHead>
              <TableHead>Confidence</TableHead>
              {!compact && <TableHead>AI probability</TableHead>}
              {!compact && <TableHead>Real probability</TableHead>}
              {!compact && <TableHead>Date/time analyzed</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredResults.length ? (
              filteredResults.map((result) => (
                <TableRow key={result.id}>
                  <TableCell className="font-medium">{result.filename}</TableCell>
                  {!compact && <TableCell>{result.type}</TableCell>}
                  <TableCell>
                    <Badge tone={result.prediction === "Real" ? "real" : "ai"}>{result.prediction}</Badge>
                  </TableCell>
                  <TableCell>{formatPercent(result.confidence)}</TableCell>
                  {!compact && <TableCell>{formatPercent(result.ai_probability)}</TableCell>}
                  {!compact && <TableCell>{formatPercent(result.real_probability)}</TableCell>}
                  {!compact && <TableCell className="text-rv-muted">{result.analyzedAt}</TableCell>}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={compact ? 4 : 7} className="py-10 text-center text-rv-muted">
                  No detections yet. Upload images or videos to begin.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
