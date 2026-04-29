import type { UnifiedResult } from "../types";

export function downloadTextFile(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

export function exportResultsCsv(results: UnifiedResult[]) {
  const header = ["filename", "type", "prediction", "confidence", "ai_probability", "real_probability", "analyzed_at"];
  const rows = results.map((result) => [
    result.filename,
    result.type,
    result.prediction,
    result.confidence.toFixed(4),
    result.ai_probability.toFixed(4),
    result.real_probability.toFixed(4),
    result.analyzedAt,
  ]);

  const csv = [header, ...rows]
    .map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
    .join("\n");

  downloadTextFile("realvision_results.csv", csv, "text/csv;charset=utf-8");
}

export function exportResultsJson(results: UnifiedResult[]) {
  downloadTextFile("realvision_report.json", JSON.stringify({ generatedAt: new Date().toISOString(), results }, null, 2), "application/json");
}
