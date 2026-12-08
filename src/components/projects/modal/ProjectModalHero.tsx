"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ExternalLink, BookOpen, Globe } from "lucide-react";
import type { ProjectData } from "@/data/projects";
import ProjectIllustration from "../ProjectIllustration";

const GithubGlyph = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

interface ProjectModalHeroProps {
  project: ProjectData;
  projectNumber: number;
}

/**
 * Normal-flow scrollable hero header inside the Project Details modal.
 * Scrolls naturally out of view with the case study content.
 */
export default function ProjectModalHero({
  project,
  projectNumber,
}: ProjectModalHeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const formattedIndex = String(projectNumber).padStart(2, "0");

  return (
    <div
      className="relative px-5 sm:px-8 pt-6 pb-6 border-b border-[#8B5CF6]/25 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, #10152A 0%, #0D1224 55%, #090D1C 100%)",
      }}
    >
      {/* Purple & Electric Blue Ambient Header Lighting */}
      <div
        className="absolute -top-12 right-[12%] w-[360px] h-[260px] rounded-full blur-[95px] opacity-45 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.72) 0%, rgba(56, 189, 248, 0.35) 55%, transparent 76%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[8%] w-[260px] h-[140px] rounded-full blur-[80px] opacity-25 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.65) 0%, transparent 75%)",
        }}
        aria-hidden="true"
      />

      {/* Two-Column Hero Header (Normal Document Flow) */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center pr-10">
        {/* Left: Case Study Meta, Categories, Title, Summary & Actions */}
        <div className="lg:col-span-7 space-y-3">
          <div className="inline-flex items-center gap-2 text-[10.5px] font-mono uppercase tracking-[0.2em] text-[#94A3B8]">
            <span className="w-0.5 h-3.5 rounded-full bg-[#A855F7]" />
            <span>PROJECT CASE STUDY</span>
            <span className="text-[#475569]">/</span>
            <span className="text-[#C084FC] font-bold">{formattedIndex}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {project.categories.map((cat) => (
              <span
                key={cat}
                className="text-[11px] font-medium px-3 py-0.5 rounded-full text-[#E9D5FF]"
                style={{
                  background: "rgba(147, 51, 234, 0.18)",
                  border: "1px solid rgba(168, 85, 247, 0.42)",
                }}
              >
                {cat}
              </span>
            ))}
            {project.alternativeName && (
              <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#38BDF8]/12 border border-[#38BDF8]/35 text-[#BAE6FD]">
                {project.alternativeName}
              </span>
            )}
          </div>

          <div>
            <h2
              id="project-modal-title"
              className="font-[family-name:var(--font-heading)] text-2xl sm:text-3xl md:text-[34px] font-extrabold text-[#F8FAFC] leading-tight tracking-tight"
            >
              {project.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-[#CBD5E1] font-medium mt-1">
              {project.tagline}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed max-w-xl">
            {project.shortDescription}
          </p>

          {/* Action Buttons Row (Conditional — same centralized URLs) */}
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#F8FAFC] transition-all hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(147,51,234,0.6)] clickable"
                style={{
                  background:
                    "linear-gradient(135deg, #9333EA 0%, #7C3AED 55%, #38BDF8 145%)",
                  boxShadow: "0 4px 18px rgba(147, 51, 234, 0.35)",
                }}
              >
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E0F2FE] opacity-80" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#FFFFFF]" />
                </span>
                <Globe className="w-3.5 h-3.5" />
                <span>Live</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#E2E8F0] hover:text-white hover:border-[#A855F7]/70 transition-all clickable"
                style={{
                  background: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(139, 92, 246, 0.4)",
                }}
              >
                <GithubGlyph className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>GitHub</span>
              </a>
            )}
            {project.secondaryDemoUrl && (
              <a
                href={project.secondaryDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#E2E8F0] hover:text-white hover:border-[#38BDF8]/65 transition-all clickable"
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(56, 189, 248, 0.35)",
                }}
              >
                <span>{project.secondaryDemoLabel ?? "Analytics"}</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#38BDF8]" />
              </a>
            )}
            {project.documentationUrl && (
              <a
                href={project.documentationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#E2E8F0] hover:text-white hover:border-[#38BDF8]/65 transition-all clickable"
                style={{
                  background: "rgba(255, 255, 255, 0.04)",
                  border: "1px solid rgba(139, 92, 246, 0.38)",
                }}
              >
                <BookOpen className="w-3.5 h-3.5 text-[#C084FC]" />
                <span>Documentation</span>
              </a>
            )}
          </div>
        </div>

        {/* Right: Large Floating 3D Project Illustration */}
        <div className="lg:col-span-5 flex items-center justify-center relative min-h-[160px] sm:min-h-[210px]">
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="w-full max-w-[330px] flex items-center justify-center will-change-transform"
          >
            <ProjectIllustration project={project} size="hero" />
          </motion.div>
        </div>
      </div>
    </div>
  );
}
