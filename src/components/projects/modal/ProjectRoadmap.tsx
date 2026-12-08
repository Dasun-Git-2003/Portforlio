"use client";

import { Compass } from "lucide-react";
import type { ProjectRoadmapItem } from "@/data/projects";

interface ProjectRoadmapProps {
  items: ProjectRoadmapItem[];
}

export default function ProjectRoadmap({ items }: ProjectRoadmapProps) {
  if (!items || items.length === 0) return null;

  return (
    <section id="modal-sec-roadmap" className="scroll-mt-6 space-y-3.5">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-[#C084FC]" aria-hidden="true" />
          <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
            Future Improvements
          </h3>
        </div>
        <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8]">
          Planned Roadmap
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {items.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl p-4"
            style={{
              background: "rgba(16, 21, 42, 0.5)",
              border: "1px dashed rgba(139, 92, 246, 0.38)",
            }}
          >
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <h4 className="text-xs sm:text-sm font-bold text-[#F8FAFC]">
                {item.title}
              </h4>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#9333EA]/20 text-[#E9D5FF] shrink-0">
                Planned · {item.category}
              </span>
            </div>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
