"use client";

import type { ProjectData } from "@/data/projects";
import ProjectThumbnail from "./ProjectThumbnail";

interface ProjectIllustrationProps {
  project: ProjectData;
  size?: "card" | "hero";
  className?: string;
}

/**
 * Renders the project's cinematic 3D illustration from `public/images/projects/`
 * with seamless gradient blending, configurable scale/position, and graceful fallback.
 */
export default function ProjectIllustration({
  project,
  size = "card",
  className = "",
}: ProjectIllustrationProps) {
  const imageSrc = project.illustration ?? project.thumbnail;
  const isHero = size === "hero";

  if (imageSrc) {
    return (
      <div
        className={`relative w-full h-full flex items-center justify-center pointer-events-none select-none ${className}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={imageSrc}
          alt={`${project.title} 3D visual illustration`}
          loading={isHero ? "eager" : "lazy"}
          decoding="async"
          className={`w-full h-full object-contain transition-transform duration-500 ease-out ${
            isHero
              ? "max-h-[210px] sm:max-h-[245px]"
              : "group-hover:scale-[1.06] group-hover:-translate-y-1.5"
          }`}
          style={{
            objectPosition: project.imagePosition ?? "right center",
            transform:
              !isHero && project.imageScale && project.imageScale !== 1
                ? `scale(${project.imageScale})`
                : undefined,
            filter: isHero
              ? "drop-shadow(0 18px 34px rgba(8, 11, 22, 0.85)) drop-shadow(0 0 26px rgba(147, 51, 234, 0.35))"
              : "drop-shadow(0 12px 24px rgba(5, 8, 22, 0.8))",
          }}
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out ${
        isHero ? "" : "group-hover:scale-[1.06] group-hover:-translate-y-1"
      } ${className}`}
    >
      <ProjectThumbnail
        variant={project.visualVariant}
        thumbnail={project.thumbnail}
        title={project.title}
        large={isHero}
      />
    </div>
  );
}
