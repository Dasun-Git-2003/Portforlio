"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";

interface ProjectModalFooterProps {
  currentIndex: number;
  totalProjects: number;
  onPrevProject: () => void;
  onNextProject: () => void;
  onSelectIndex: (index: number) => void;
  onClose: () => void;
}

export default function ProjectModalFooter({
  currentIndex,
  totalProjects,
  onPrevProject,
  onNextProject,
  onSelectIndex,
  onClose,
}: ProjectModalFooterProps) {
  const displayCurr = String(currentIndex + 1).padStart(2, "0");
  const displayTotal = String(totalProjects).padStart(2, "0");

  return (
    <div
      className="sticky bottom-0 z-30 px-5 sm:px-8 py-3.5 border-t border-[#8B5CF6]/25 backdrop-blur-xl flex items-center justify-between gap-3 shrink-0"
      style={{
        background:
          "linear-gradient(0deg, rgba(8, 11, 22, 0.98) 0%, rgba(13, 18, 36, 0.95) 100%)",
      }}
    >
      {/* Left: Previous Project Button */}
      <button
        type="button"
        onClick={onPrevProject}
        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#CBD5E1] hover:text-white hover:border-[#38BDF8]/60 transition-all clickable"
        style={{
          background: "rgba(255, 255, 255, 0.04)",
          border: "1px solid rgba(139, 92, 246, 0.32)",
        }}
      >
        <ChevronLeft className="w-3.5 h-3.5" />
        <span className="hidden sm:inline">Previous Project</span>
        <span className="sm:hidden">Prev</span>
      </button>

      {/* Center: Project Position Indicator + Pagination Dots */}
      <div className="flex flex-col items-center gap-1.5">
        <span className="text-[11px] font-mono font-semibold text-[#CBD5E1]">
          Project <span className="text-[#F8FAFC]">{displayCurr}</span> /{" "}
          <span className="text-[#94A3B8]">{displayTotal}</span>
        </span>
        <div className="hidden sm:flex items-center gap-1.5">
          {Array.from({ length: totalProjects }).map((_, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => onSelectIndex(idx)}
                aria-label={`Jump to project ${idx + 1}`}
                className="h-2 rounded-full transition-all duration-300 clickable"
                style={{
                  width: isActive ? 18 : 7,
                  background: isActive
                    ? "linear-gradient(90deg, #9333EA, #38BDF8)"
                    : "rgba(148, 163, 184, 0.35)",
                  boxShadow: isActive
                    ? "0 0 10px rgba(147, 51, 234, 0.85)"
                    : "none",
                }}
              />
            );
          })}
        </div>
      </div>

      {/* Right: Next Project Gradient Pill + Close */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onNextProject}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#F8FAFC] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_22px_rgba(147,51,234,0.55)] clickable"
          style={{
            background:
              "linear-gradient(135deg, #9333EA 0%, #7C3AED 55%, #38BDF8 145%)",
            boxShadow: "0 4px 16px rgba(147, 51, 234, 0.35)",
          }}
        >
          <span className="hidden sm:inline">Next Project</span>
          <span className="sm:hidden">Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close project popup"
          className="hidden md:inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-[#94A3B8] hover:text-white hover:border-[#8B5CF6]/60 transition-colors clickable"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(139, 92, 246, 0.25)",
          }}
        >
          <X className="w-3.5 h-3.5" />
          <span>Close</span>
        </button>
      </div>
    </div>
  );
}
