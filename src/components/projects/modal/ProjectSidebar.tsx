"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  LayoutDashboard,
  Images,
  Sparkles,
  Network,
  Layers,
  Code2,
  UserRound,
  ChartNoAxesCombined,
  Lightbulb,
  Rocket,
} from "lucide-react";

export type SidebarSectionId =
  | "overview"
  | "screenshots"
  | "features"
  | "architecture"
  | "technologies"
  | "implementation"
  | "contributions"
  | "results"
  | "challenges"
  | "roadmap";

export interface SidebarItem {
  id: SidebarSectionId;
  label: string;
}

const SECTION_ICONS: Record<
  SidebarSectionId,
  React.ComponentType<{ className?: string }>
> = {
  overview: LayoutDashboard,
  screenshots: Images,
  features: Sparkles,
  architecture: Network,
  technologies: Layers,
  implementation: Code2,
  contributions: UserRound,
  results: ChartNoAxesCombined,
  challenges: Lightbulb,
  roadmap: Rocket,
};

interface ProjectSidebarProps {
  items: SidebarItem[];
  activeId: SidebarSectionId;
  progress: number;
  onSelect: (id: SidebarSectionId) => void;
}

/**
 * Sticky navigation within the single scrollable modal container:
 * - Desktop: sticky left vertical sidebar (`lg:sticky lg:top-0 lg:self-start`)
 * - Mobile/Tablet: compact sticky horizontal tab bar at the top of the body
 */
export default function ProjectSidebar({
  items,
  activeId,
  progress,
  onSelect,
}: ProjectSidebarProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <>
      {/* Desktop Sticky Left Sidebar inside unified scroll layout */}
      <aside
        aria-label="Project contents"
        className="hidden lg:flex flex-col w-[224px] shrink-0 lg:sticky lg:top-0 lg:self-start border-r border-[#8B5CF6]/20 px-4 py-5 bg-[#0A0E1E]/85"
      >
        <div className="mb-3 px-2">
          <div className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#94A3B8] mb-2">
            PROJECT CONTENTS
          </div>
          <div className="h-[3px] w-full rounded-full bg-[#1E293B]/75 overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#9333EA] via-[#A855F7] to-[#38BDF8] transition-[width] duration-150"
              style={{ width: `${Math.min(100, Math.max(4, progress))}%` }}
            />
          </div>
        </div>

        <nav className="space-y-1">
          {items.map((item) => {
            const Icon = SECTION_ICONS[item.id];
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`relative w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold text-left transition-colors clickable ${
                  isActive
                    ? "text-[#F8FAFC]"
                    : "text-[#94A3B8] hover:text-[#E2E8F0] hover:bg-white/[0.03]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId={prefersReducedMotion ? undefined : "modalSidebarActive"}
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-xl -z-10"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(147,51,234,0.38) 0%, rgba(124,58,237,0.16) 75%, transparent 100%)",
                      border: "1px solid rgba(168, 85, 247, 0.45)",
                      boxShadow: "0 0 18px rgba(147, 51, 234, 0.22)",
                    }}
                  />
                )}
                {isActive && (
                  <span
                    className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-full bg-gradient-to-b from-[#C084FC] to-[#38BDF8]"
                    style={{ boxShadow: "0 0 10px rgba(168, 85, 247, 0.95)" }}
                  />
                )}
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    isActive ? "text-[#C084FC]" : "text-[#64748B]"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Mobile / Tablet Compact Sticky Horizontal Tabs */}
      <div className="lg:hidden sticky top-0 z-30 w-full border-b border-[#8B5CF6]/20 bg-[#0A0E1E]/95 backdrop-blur-md">
        <div className="h-[2px] w-full bg-[#1E293B]/75">
          <div
            className="h-full bg-gradient-to-r from-[#9333EA] to-[#38BDF8] transition-[width] duration-150"
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          />
        </div>
        <nav
          aria-label="Project sections"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar px-4 py-2 pr-14"
        >
          {items.map((item) => {
            const Icon = SECTION_ICONS[item.id];
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelect(item.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap shrink-0 transition-colors clickable ${
                  isActive
                    ? "text-[#F8FAFC] bg-[#9333EA]/30 border border-[#A855F7]/55"
                    : "text-[#94A3B8] bg-white/[0.03] border border-transparent"
                }`}
              >
                <Icon className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </>
  );
}
