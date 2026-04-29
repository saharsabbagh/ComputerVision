import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { UnifiedResult } from "../types";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

interface DistributionChartProps {
  results: UnifiedResult[];
}

export function DistributionChart({ results }: DistributionChartProps) {
  const ai = results.filter((result) => result.prediction === "AI-generated").length;
  const real = results.filter((result) => result.prediction === "Real").length;
  const data = [
    { name: "AI-generated", value: ai, color: "#F97316" },
    { name: "Real", value: real, color: "#22C55E" },
  ];

  return (
    <Card>
      <CardHeader>
        <div>
          <CardTitle>AI vs Real Distribution</CardTitle>
          <CardDescription>Classification split across analyzed media.</CardDescription>
        </div>
      </CardHeader>
      <div className="h-72">
        <ResponsiveContainer>
          <PieChart>
            <Pie data={data} innerRadius={70} outerRadius={105} paddingAngle={4} dataKey="value">
              {data.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip contentStyle={{ background: "#0F172A", border: "1px solid #334155", borderRadius: 12 }} />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="flex justify-center gap-5 text-sm text-rv-muted">
        <span><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-rv-ai" />AI-generated: {ai}</span>
        <span><span className="mr-2 inline-block h-2.5 w-2.5 rounded-full bg-rv-real" />Real: {real}</span>
      </div>
    </Card>
  );
}
