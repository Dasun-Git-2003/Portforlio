"use client";

import { useCallback, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import {
  projects,
  type ProjectData,
  type ProjectFilterCategory,
} from "@/data/projects";
import ProjectsHeading from "./ProjectsHeading";
import ProjectCategoryFilter from "./ProjectCategoryFilter";
import ProjectGrid from "./ProjectGrid";
import ProjectsLinkedInCTA from "./ProjectsLinkedInCTA";

// Lazy-load the rich Project Details Modal for optimal initial bundle performance
const ProjectDetailsModal = dynamic(
  () => import("./modal/ProjectDetailsModal"),
  { ssr: false }
);

export default function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    useState<ProjectFilterCategory>("All Projects");
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(
    null
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Projects") return projects;
    return projects.filter((p) => p.filterCategories.includes(activeCategory));
  }, [activeCategory]);

  const selectedProject = useMemo(
    () => projects.find((p) => p.id === selectedProjectId) ?? null,
    [selectedProjectId]
  );

  const handleSelectProject = useCallback((project: ProjectData) => {
    setSelectedProjectId(project.id);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  const handleSwitchProject = useCallback(
    (direction: -1 | 1) => {
      if (!selectedProjectId) return;
      const list = filteredProjects.length > 0 ? filteredProjects : projects;
      const idx = list.findIndex((p) => p.id === selectedProjectId);
      if (idx === -1) return;
      const nextIdx = (idx + direction + list.length) % list.length;
      setSelectedProjectId(list[nextIdx].id);
    },
    [selectedProjectId, filteredProjects]
  );

  const activeList = filteredProjects.length > 0 ? filteredProjects : projects;
  const currentProjectIndex = useMemo(() => {
    if (!selectedProjectId) return 0;
    const idx = activeList.findIndex((p) => p.id === selectedProjectId);
    return idx >= 0 ? idx : 0;
  }, [selectedProjectId, activeList]);

  const handleSelectIndex = useCallback(
    (index: number) => {
      const target = activeList[index];
      if (target) setSelectedProjectId(target.id);
    },
    [activeList]
  );

  return (
    <section
      id="projects"
      aria-label="Featured Projects"
      className="relative py-24 px-5 sm:px-8 bg-[#080B16] overflow-hidden"
    >
      {/* Subtle Futuristic Background Effects Matching Hero, About & Skills */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 78% 60% at 50% 25%, #10152A 0%, #080B16 68%, #060913 100%)",
          }}
        />
        <div
          className="absolute -top-24 left-[10%] w-[420px] h-[420px] rounded-full blur-[120px] opacity-25"
          style={{
            background:
              "radial-gradient(circle, rgba(147,51,234,0.55) 0%, transparent 72%)",
          }}
        />
        <div
          className="absolute bottom-[-80px] right-[8%] w-[440px] h-[440px] rounded-full blur-[120px] opacity-22"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(124,58,237,0.2) 50%, transparent 74%)",
          }}
        />

        {/* Subtle Top-Right Dot Matrix */}
        <div
          className="absolute top-10 right-6 w-40 h-28 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(139, 92, 246, 0.7) 1.25px, transparent 1.25px)",
            backgroundSize: "16px 16px",
            maskImage:
              "radial-gradient(circle at top right, black 25%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(circle at top right, black 25%, transparent 78%)",
          }}
        />

        {/* Sweeping Corner Orbital Curves */}
        <svg
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-45"
        >
          <defs>
            <linearGradient id="projCurveTL" x1="0" y1="0" x2="260" y2="200" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="projCurveBR" x1="1150" y1="760" x2="1440" y2="900" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="100%" stopColor="#9333EA" stopOpacity="0.75" />
            </linearGradient>
          </defs>
          <path d="M -20 190 Q 95 110 190 -10" stroke="url(#projCurveTL)" strokeWidth="1.6" />
          <path d="M 1180 910 Q 1310 830 1460 760" stroke="url(#projCurveBR)" strokeWidth="1.8" />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto">
        <ProjectsHeading />
        <ProjectCategoryFilter
          activeCategory={activeCategory}
          onChange={setActiveCategory}
        />
        <ProjectGrid
          projects={filteredProjects}
          onSelectProject={handleSelectProject}
        />
        <ProjectsLinkedInCTA />
      </div>

      {/* Lazy-Loaded Interactive Project Details Popup Modal */}
      {selectedProject && (
        <ProjectDetailsModal
          project={selectedProject}
          currentIndex={currentProjectIndex}
          totalProjects={activeList.length}
          onClose={handleCloseModal}
          onPrevProject={() => handleSwitchProject(-1)}
          onNextProject={() => handleSwitchProject(1)}
          onSelectIndex={handleSelectIndex}
        />
      )}
    </section>
  );
}
