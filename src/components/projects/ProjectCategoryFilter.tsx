"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  LayoutGrid,
  BrainCircuit,
  ScanEye,
  Sparkles,
  Bot,
  Layers,
  Smartphone,
  Cpu,
} from "lucide-react";
import {
  PROJECT_FILTER_OPTIONS,
  type ProjectFilterCategory,
} from "@/data/projects";

const FILTER_ICONS: Record<
  ProjectFilterCategory,
  React.ComponentType<{ className?: string }>
> = {
  "All Projects": LayoutGrid,
  "AI / ML": BrainCircuit,
  "Computer Vision": ScanEye,
  "Generative AI": Sparkles,
  "Agentic AI": Bot,
  "Full-Stack": Layers,
  Mobile: Smartphone,
  IoT: Cpu,
};

interface ProjectCategoryFilterProps {
  activeCategory: ProjectFilterCategory;
  onChange: (category: ProjectFilterCategory) => void;
}

export default function ProjectCategoryFilter({
  activeCategory,
  onChange,
}: ProjectCategoryFilterProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      role="tablist"
      aria-label="Filter projects by category"
      className="flex items-center justify-start lg:justify-center gap-2.5 overflow-x-auto pb-3 mb-10 no-scrollbar px-1"
    >
      {PROJECT_FILTER_OPTIONS.map((category) => {
        const Icon = FILTER_ICONS[category];
        const isActive = activeCategory === category;

        return (
          <button
            key={category}
            role="tab"
            type="button"
            aria-selected={isActive}
            onClick={() => onChange(category)}
            className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all duration-300 clickable"
            style={{
              color: isActive ? "#F8FAFC" : "#CBD5E1",
              background: isActive
                ? "transparent"
                : "rgba(255, 255, 255, 0.04)",
              border: isActive
                ? "1px solid rgba(192, 132, 252, 0.65)"
                : "1px solid rgba(139, 92, 246, 0.25)",
              boxShadow: isActive
                ? "0 0 24px rgba(147, 51, 234, 0.45), inset 0 1px 0 rgba(255,255,255,0.22)"
                : "none",
            }}
          >
            {isActive && (
              <motion.span
                layoutId={prefersReducedMotion ? undefined : "activeProjectFilter"}
                transition={{ type: "spring", stiffness: 360, damping: 28 }}
                className="absolute inset-0 rounded-full -z-10"
                style={{
                  background:
                    "linear-gradient(135deg, #9333EA 0%, #7C3AED 55%, #38BDF8 145%)",
                }}
              />
            )}
            <Icon
              className={`w-3.5 h-3.5 ${
                isActive ? "text-[#F8FAFC]" : "text-[#C084FC]"
              }`}
              aria-hidden="true"
            />
            <span>{category}</span>
          </button>
        );
      })}
    </div>
  );
}
