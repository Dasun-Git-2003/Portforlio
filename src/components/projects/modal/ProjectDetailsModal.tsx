"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Users2, User, Code2, Calendar, CheckCircle2, X } from "lucide-react";
import type { ProjectData } from "@/data/projects";
import ProjectModalHero from "./ProjectModalHero";
import ProjectSidebar, {
  type SidebarItem,
  type SidebarSectionId,
} from "./ProjectSidebar";
import ProjectOverview from "./ProjectOverview";
import ProjectGallery from "./ProjectGallery";
import ProjectFeatures from "./ProjectFeatures";
import ArchitectureViewer from "./ArchitectureViewer";
import TechnologyStack from "./TechnologyStack";
import ImplementationTimeline from "./ImplementationTimeline";
import ProjectContributions from "./ProjectContributions";
import PerformanceMetrics from "./PerformanceMetrics";
import ChallengeAccordion from "./ChallengeAccordion";
import ProjectRoadmap from "./ProjectRoadmap";
import ProjectModalFooter from "./ProjectModalFooter";

interface ProjectDetailsModalProps {
  project: ProjectData | null;
  currentIndex: number;
  totalProjects: number;
  onClose: () => void;
  onPrevProject: () => void;
  onNextProject: () => void;
  onSelectIndex: (index: number) => void;
}

export default function ProjectDetailsModal({
  project,
  currentIndex,
  totalProjects,
  onClose,
  onPrevProject,
  onNextProject,
  onSelectIndex,
}: ProjectDetailsModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [activeId, setActiveId] = useState<SidebarSectionId>("overview");
  const [scrollProgress, setScrollProgress] = useState(0);

  const sidebarItems = useMemo<SidebarItem[]>(() => {
    if (!project) return [];
    const items: SidebarItem[] = [{ id: "overview", label: "Overview" }];
    if (project.images && project.images.length > 0) {
      items.push({ id: "screenshots", label: "Screenshots" });
    }
    if (project.features && project.features.length > 0) {
      items.push({ id: "features", label: "Key Features" });
    }
    items.push({ id: "architecture", label: "Architecture" });
    items.push({ id: "technologies", label: "Technologies" });
    if (project.implementation && project.implementation.length > 0) {
      items.push({ id: "implementation", label: "Implementation" });
    }
    items.push({ id: "contributions", label: "My Contributions" });
    if (
      (project.metrics && project.metrics.length > 0) ||
      (project.charts && project.charts.length > 0)
    ) {
      items.push({ id: "results", label: "Results" });
    }
    if (project.challenges && project.challenges.length > 0) {
      items.push({ id: "challenges", label: "Challenges" });
    }
    if (project.futureImprovements && project.futureImprovements.length > 0) {
      items.push({ id: "roadmap", label: "Future Improvements" });
    }
    return items;
  }, [project]);

  // Lock background page scroll, restore scroll & focus on close, handle Escape & focus trap
  useEffect(() => {
    if (!project) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const savedScrollY = window.scrollY;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key === "Tab" && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
      window.scrollTo({ top: savedScrollY });
      previousFocusRef.current?.focus();
    };
  }, [project, onClose]);

  // Reset single modal scroll position to top when switching projects
  useEffect(() => {
    if (!project) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
  }, [project]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;

    const maxScroll = el.scrollHeight - el.clientHeight;
    setScrollProgress(maxScroll > 0 ? (el.scrollTop / maxScroll) * 100 : 0);

    const containerTop = el.getBoundingClientRect().top;
    let current: SidebarSectionId = sidebarItems[0]?.id ?? "overview";
    for (const item of sidebarItems) {
      const target = el.querySelector<HTMLElement>(`#modal-sec-${item.id}`);
      if (target) {
        const offset = target.getBoundingClientRect().top - containerTop;
        if (offset <= 140) {
          current = item.id;
        }
      }
    }
    setActiveId(current);
  };

  const handleSelectSection = (id: SidebarSectionId) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const target = el.querySelector<HTMLElement>(`#modal-sec-${id}`);
    if (target) {
      const mobileTabOffset = window.innerWidth < 1024 ? 58 : 20;
      const top =
        target.getBoundingClientRect().top -
        el.getBoundingClientRect().top +
        el.scrollTop -
        mobileTabOffset;
      el.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
      setActiveId(id);
    }
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-study-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[90] bg-[#040611]/84 backdrop-blur-md flex items-center justify-center p-0 sm:p-4 md:p-6"
        >
          <motion.div
            ref={dialogRef}
            key={project.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            onClick={(e) => e.stopPropagation()}
            initial={
              prefersReducedMotion
                ? { opacity: 1 }
                : { opacity: 0, scale: 0.95, y: 18 }
            }
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : { opacity: 0, scale: 0.96, y: 12 }
            }
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full h-[100dvh] sm:h-[90vh] sm:max-h-[90vh] sm:max-w-[1200px] sm:rounded-[24px] p-[1.5px] flex flex-col overflow-hidden"
            style={{
              background:
                "linear-gradient(135deg, rgba(147,51,234,0.8) 0%, rgba(139,92,246,0.32) 50%, rgba(56,189,248,0.8) 100%)",
              boxShadow:
                "0 30px 96px rgba(4, 6, 17, 0.94), 0 0 64px rgba(147, 51, 234, 0.3)",
            }}
          >
            {/* Modal Inner Wrapper: Flex Column + Overflow Hidden */}
            <div className="relative flex flex-col w-full h-full sm:rounded-[22.5px] bg-[#0D1224] overflow-hidden">
              {/* Always-Accessible Floating Close Button Relative to Modal */}
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute top-3.5 right-3.5 sm:top-4 sm:right-5 z-40 w-9 h-9 rounded-full flex items-center justify-center text-[#CBD5E1] hover:text-white hover:border-[#38BDF8]/75 hover:shadow-[0_0_16px_rgba(147,51,234,0.5)] backdrop-blur-md transition-all clickable"
                style={{
                  background: "rgba(11, 16, 36, 0.88)",
                  border: "1px solid rgba(139, 92, 246, 0.45)",
                }}
              >
                <X className="w-4 h-4" />
              </button>

              {/* SINGLE Primary Vertical Scroll Container (Hero + Sidebar + All Sections) */}
              <div
                ref={scrollContainerRef}
                onScroll={handleScroll}
                className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden scroll-smooth"
              >
                {/* Normal-Flow Scrollable Project Hero Header */}
                <ProjectModalHero
                  project={project}
                  projectNumber={currentIndex + 1}
                />

                {/* Two-Column Case Study Body Inside Same Scroll Container */}
                <div className="flex flex-col lg:flex-row items-stretch lg:items-start min-h-full bg-[#080B16]/80">
                  {/* Sticky Sidebar (Desktop Left / Mobile Top Tabs) */}
                  <ProjectSidebar
                    items={sidebarItems}
                    activeId={activeId}
                    progress={scrollProgress}
                    onSelect={handleSelectSection}
                  />

                  {/* Right Main Case Study Content */}
                  <div className="flex-1 min-w-0 px-5 sm:px-7 py-6 space-y-9">
                    {/* Compact 4-Column Metadata Strip */}
                    <div
                      className="rounded-2xl p-4 grid grid-cols-2 md:grid-cols-4 gap-4"
                      style={{
                        background: "rgba(16, 21, 42, 0.72)",
                        border: "1px solid rgba(139, 92, 246, 0.28)",
                      }}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        {project.projectType === "Group Project" ? (
                          <Users2 className="w-4 h-4 text-[#C084FC] shrink-0" />
                        ) : (
                          <User className="w-4 h-4 text-[#C084FC] shrink-0" />
                        )}
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-[#94A3B8]">
                            Project Type
                          </div>
                          <div className="text-xs font-bold text-[#F8FAFC] truncate">
                            {project.projectType.replace(" Project", "")}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 min-w-0">
                        <Code2 className="w-4 h-4 text-[#38BDF8] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-[#94A3B8]">
                            My Role
                          </div>
                          <div className="text-xs font-bold text-[#F8FAFC] truncate">
                            {project.role}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 min-w-0">
                        <Calendar className="w-4 h-4 text-[#C084FC] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-[#94A3B8]">
                            Development Period
                          </div>
                          <div className="text-xs font-bold text-[#F8FAFC] truncate">
                            {project.duration}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 min-w-0">
                        <CheckCircle2 className="w-4 h-4 text-[#34D399] shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono text-[#94A3B8]">
                            Project Status
                          </div>
                          <div className="text-xs font-bold text-[#34D399] truncate">
                            {project.status}
                          </div>
                        </div>
                      </div>
                    </div>

                    <ProjectOverview project={project} />

                    {project.images && project.images.length > 0 && (
                      <section id="modal-sec-screenshots" className="scroll-mt-6">
                        <div className="flex items-center gap-2.5 mb-3.5">
                          <span className="w-1 h-5 rounded-full bg-gradient-to-b from-[#C084FC] to-[#38BDF8]" />
                          <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
                            Screenshots &amp; Media
                          </h3>
                        </div>
                        <ProjectGallery key={project.id} project={project} />
                      </section>
                    )}

                    <ProjectFeatures features={project.features} />
                    <ArchitectureViewer architecture={project.architecture} />
                    <TechnologyStack technologies={project.technologies} />
                    <ImplementationTimeline stages={project.implementation} />
                    <ProjectContributions
                      contributions={project.contributions}
                      projectType={project.projectType}
                    />
                    <PerformanceMetrics
                      metrics={project.metrics}
                      charts={project.charts}
                    />
                    <ChallengeAccordion challenges={project.challenges} />
                    <ProjectRoadmap items={project.futureImprovements} />
                  </div>
                </div>
              </div>

              {/* Compact Docked Footer */}
              <ProjectModalFooter
                currentIndex={currentIndex}
                totalProjects={totalProjects}
                onPrevProject={onPrevProject}
                onNextProject={onNextProject}
                onSelectIndex={onSelectIndex}
                onClose={onClose}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
