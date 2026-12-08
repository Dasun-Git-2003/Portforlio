"use client";

import { BarChart3 } from "lucide-react";
import type { ProjectChartItem, ProjectMetricItem } from "@/data/projects";

interface PerformanceMetricsProps {
  metrics?: ProjectMetricItem[];
  charts?: ProjectChartItem[];
}

export default function PerformanceMetrics({
  metrics,
  charts,
}: PerformanceMetricsProps) {
  const hasMetrics = metrics && metrics.length > 0;
  const hasCharts = charts && charts.length > 0;

  if (!hasMetrics && !hasCharts) return null;

  return (
    <section id="modal-sec-results" className="scroll-mt-20 space-y-5">
      <div className="flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-[#38BDF8]" aria-hidden="true" />
        <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
          Results &amp; Performance
        </h3>
      </div>

      {hasMetrics && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
          {metrics.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl p-4 text-center"
              style={{
                background:
                  "linear-gradient(145deg, rgba(16,21,42,0.75) 0%, rgba(8,11,22,0.9) 100%)",
                border: "1px solid rgba(139, 92, 246, 0.3)",
              }}
            >
              <div className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-[#C084FC] to-[#38BDF8] bg-clip-text text-transparent">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-[#F8FAFC] mt-1">
                {metric.label}
              </div>
              <div className="text-[11px] text-[#94A3B8] mt-0.5">
                {metric.detail}
              </div>
            </div>
          ))}
        </div>
      )}

      {hasCharts && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {charts.map((chart) => {
            const maxVal = Math.max(...chart.data.map((d) => d.value), 1);
            return (
              <div
                key={chart.title}
                className="rounded-2xl p-5"
                style={{
                  background: "rgba(16, 21, 42, 0.6)",
                  border: "1px solid rgba(139, 92, 246, 0.26)",
                }}
              >
                <div className="text-sm font-bold text-[#F8FAFC]">
                  {chart.title}
                </div>
                <p className="text-xs text-[#94A3B8] mb-4">{chart.subtitle}</p>
                <div className="space-y-3">
                  {chart.data.map((row) => (
                    <div key={row.label}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="text-[#CBD5E1] font-medium">
                          {row.label}
                        </span>
                        <span className="font-mono text-[#38BDF8] font-semibold">
                          {row.value}
                          {chart.unit}
                        </span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-[#080B16] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${(row.value / maxVal) * 100}%`,
                            background: row.highlight
                              ? "linear-gradient(90deg, #9333EA, #38BDF8)"
                              : "linear-gradient(90deg, #4C1D95, #7C3AED)",
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
