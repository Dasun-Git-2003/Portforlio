"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ProjectData } from "@/data/projects";
import ProjectCard from "./ProjectCard";

interface ProjectGridProps {
  projects: ProjectData[];
  onSelectProject: (project: ProjectData) => void;
}

export default function ProjectGrid({
  projects,
  onSelectProject,
}: ProjectGridProps) {
  if (projects.length === 0) {
    return (
      <div
        className="rounded-2xl p-10 text-center text-sm text-[#94A3B8]"
        style={{
          background: "rgba(255, 255, 255, 0.03)",
          border: "1px solid rgba(139, 92, 246, 0.22)",
        }}
      >
        No projects match this category yet.
      </div>
    );
  }

  return (
    <motion.div
      layout
      className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
    >
      <AnimatePresence mode="popLayout">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={index}
            onSelectProject={onSelectProject}
          />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
