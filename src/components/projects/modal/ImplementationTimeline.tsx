"use client";

import {
  ClipboardList,
  Compass,
  Database,
  Sliders,
  Sparkles,
  Brain,
  BarChart3,
  Server,
  Layout,
  Plug,
  CheckCircle2,
  Rocket,
} from "lucide-react";
import type { ImplementationStage } from "@/data/projects";

const STAGE_ICONS: Record<
  ImplementationStage["icon"],
  React.ComponentType<{ className?: string }>
> = {
  ClipboardList,
  Compass,
  Database,
  Sliders,
  Sparkles,
  Brain,
  BarChart3,
  Server,
  Layout,
  Plug,
  CheckCircle2,
  Rocket,
};

interface ImplementationTimelineProps {
  stages: ImplementationStage[];
}

export default function ImplementationTimeline({
  stages,
}: ImplementationTimelineProps) {
  if (!stages || stages.length === 0) return null;

  return (
    <section id="modal-sec-implementation" className="scroll-mt-20">
      <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC] mb-5">
        Technical Implementation
      </h3>
      <div className="relative pl-7 space-y-4 border-l border-[#8B5CF6]/35 ml-3">
        {stages.map((item, idx) => {
          const Icon = STAGE_ICONS[item.icon] ?? CheckCircle2;
          return (
            <div key={item.stage} className="relative">
              <div
                className="absolute -left-[41px] top-1 w-7 h-7 rounded-full flex items-center justify-center bg-[#0B1024]"
                style={{
                  border: "1px solid rgba(168, 85, 247, 0.55)",
                  boxShadow: "0 0 14px rgba(147, 51, 234, 0.35)",
                }}
              >
                <Icon className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
              </div>

              <div
                className="rounded-xl p-4"
                style={{
                  background: "rgba(16, 21, 42, 0.55)",
                  border: "1px solid rgba(139, 92, 246, 0.22)",
                }}
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#38BDF8] mb-0.5">
                  Stage 0{idx + 1}
                </div>
                <h4 className="text-sm font-bold text-[#F8FAFC] mb-1">
                  {item.stage}
                </h4>
                <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
