"use client";

import { useState } from "react";
import { ArrowRight, Maximize2, X, Network } from "lucide-react";
import type { ProjectArchitecture } from "@/data/projects";

const ACCENT_STYLES: Record<
  ProjectArchitecture["layers"][number]["accent"],
  { border: string; label: string; dot: string }
> = {
  purple: {
    border: "rgba(168, 85, 247, 0.45)",
    label: "#C084FC",
    dot: "#9333EA",
  },
  blue: {
    border: "rgba(59, 130, 246, 0.45)",
    label: "#60A5FA",
    dot: "#3B82F6",
  },
  cyan: {
    border: "rgba(56, 189, 248, 0.45)",
    label: "#38BDF8",
    dot: "#0EA5E9",
  },
  emerald: {
    border: "rgba(16, 185, 129, 0.45)",
    label: "#34D399",
    dot: "#10B981",
  },
};

interface ArchitectureViewerProps {
  architecture: ProjectArchitecture;
}

export default function ArchitectureViewer({
  architecture,
}: ArchitectureViewerProps) {
  const [enlarged, setEnlarged] = useState(false);

  const renderDiagram = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {architecture.layers.map((layer, idx) => {
          const style = ACCENT_STYLES[layer.accent];
          return (
            <div
              key={layer.layer}
              className="relative rounded-xl p-3.5"
              style={{
                background: "rgba(8, 11, 22, 0.88)",
                border: `1px solid ${style.border}`,
              }}
            >
              <div className="flex items-center justify-between mb-2.5">
                <span
                  className="text-[10px] font-mono font-bold uppercase tracking-wider"
                  style={{ color: style.label }}
                >
                  0{idx + 1} · {layer.layer}
                </span>
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: style.dot }}
                />
              </div>
              <div className="space-y-1.5">
                {layer.nodes.map((node) => (
                  <div
                    key={node}
                    className="text-xs font-medium text-[#F8FAFC] px-2.5 py-1.5 rounded-lg bg-[#10152A] border border-[#8B5CF6]/20"
                  >
                    {node}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Data Flow Steps */}
      <div
        className="rounded-xl p-4"
        style={{
          background: "rgba(16, 21, 42, 0.55)",
          border: "1px solid rgba(139, 92, 246, 0.22)",
        }}
      >
        <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#38BDF8] mb-2.5">
          End-to-End Data Flow
        </div>
        <div className="flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2">
          {architecture.dataFlow.map((step, idx) => (
            <div key={step} className="flex items-center gap-2 text-xs text-[#CBD5E1]">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#080B16] border border-[#8B5CF6]/25">
                <span className="font-mono text-[10px] text-[#C084FC]">
                  {idx + 1}.
                </span>
                <span>{step}</span>
              </span>
              {idx < architecture.dataFlow.length - 1 && (
                <ArrowRight className="w-3.5 h-3.5 text-[#38BDF8] hidden sm:block shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <section id="modal-sec-architecture" className="scroll-mt-20">
      <div className="flex items-center justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <Network className="w-5 h-5 text-[#C084FC]" aria-hidden="true" />
          <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
            System Architecture
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setEnlarged(true)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#38BDF8] hover:text-white px-3 py-1.5 rounded-lg bg-[#10152A] border border-[#8B5CF6]/30 transition-colors clickable"
        >
          <Maximize2 className="w-3.5 h-3.5" />
          <span>Enlarge Diagram</span>
        </button>
      </div>

      <p className="text-sm text-[#94A3B8] leading-relaxed mb-4">
        {architecture.summary}
      </p>

      {renderDiagram()}

      {enlarged && (
        <div
          className="fixed inset-0 z-[120] bg-[#050816]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setEnlarged(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged system architecture diagram"
        >
          <button
            type="button"
            onClick={() => setEnlarged(false)}
            aria-label="Close diagram preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-xl flex items-center justify-center bg-[#10152A] border border-[#8B5CF6]/45 text-white hover:border-[#38BDF8] clickable"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-6xl w-full rounded-2xl p-6 bg-[#0B1024] border border-[#8B5CF6]/40 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h4 className="font-[family-name:var(--font-heading)] text-lg font-bold text-[#F8FAFC] mb-2">
              System Architecture Diagram
            </h4>
            <p className="text-xs sm:text-sm text-[#94A3B8] mb-5">
              {architecture.summary}
            </p>
            {renderDiagram()}
          </div>
        </div>
      )}
    </section>
  );
}
