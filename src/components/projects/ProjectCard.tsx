"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ProjectData } from "@/data/projects";
import FeaturedBadge from "./FeaturedBadge";
import ProjectIllustration from "./ProjectIllustration";
import TechnologyIcon from "./TechnologyIcon";
import ProjectActionButtons from "./ProjectActionButtons";

interface ProjectCardProps {
  project: ProjectData;
  index: number;
  onSelectProject: (project: ProjectData) => void;
}

export default function ProjectCard({
  project,
  index,
  onSelectProject,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [spotlight, setSpotlight] = useState({ x: 72, y: 40, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 210, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 210, damping: 24 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4, 4]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const rx = (e.clientX - rect.left) / rect.width;
    const ry = (e.clientY - rect.top) / rect.height;
    mouseX.set(rx - 0.5);
    mouseY.set(ry - 0.5);
    setSpotlight({ x: rx * 100, y: ry * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpotlight((prev) => ({ ...prev, active: false }));
  };

  const glowAccent = project.accentColor ?? "#9333EA";

  return (
    <motion.article
      layout
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 1100 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative h-full rounded-[20px] p-[1.25px] group transition-all duration-400 will-change-transform"
      >
        {/* Animated Purple-to-Blue Gradient Border */}
        <div
          className="absolute inset-0 rounded-[20px] opacity-75 group-hover:opacity-100 transition-opacity duration-400"
          style={{
            background:
              "linear-gradient(135deg, rgba(147, 51, 234, 0.68) 0%, rgba(139, 92, 246, 0.25) 48%, rgba(56, 189, 248, 0.68) 100%)",
          }}
        />

        {/* Layer 1: Dark Navy Card Background (24px Internal Padding) */}
        <div
          className="relative h-full min-h-[290px] rounded-[19px] p-6 flex flex-col justify-between overflow-hidden backdrop-blur-xl transition-shadow duration-400 group-hover:shadow-[0_16px_44px_rgba(8,11,22,0.9),0_0_36px_rgba(147,51,234,0.3),0_0_22px_rgba(56,189,248,0.16)]"
          style={{
            background:
              "linear-gradient(145deg, #10152A 0%, #0D1224 55%, #080B16 100%)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          }}
        >
          {/* Layer 2: Ambient Radial Lighting & Mouse-Responsive Spotlight */}
          <div
            className="absolute -top-8 -right-8 z-[1] w-60 h-60 rounded-full blur-[70px] opacity-40 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none"
            style={{
              background: `radial-gradient(circle, ${glowAccent}88 0%, rgba(147, 51, 234, 0.32) 52%, transparent 76%)`,
            }}
          />
          <div
            className="absolute inset-0 z-[1] pointer-events-none transition-opacity duration-300"
            style={{
              opacity: spotlight.active ? 1 : 0,
              background: `radial-gradient(280px circle at ${spotlight.x}% ${spotlight.y}%, rgba(147, 51, 234, 0.16), rgba(56, 189, 248, 0.08) 46%, transparent 75%)`,
            }}
          />

          {/* Layer 3: Right-Side Cinematic 3D Illustration (Desktop Absolute / Mobile Inline) */}
          <div className="hidden sm:flex absolute right-1 top-3 bottom-16 w-[46%] z-[2] items-center justify-center pointer-events-none">
            <ProjectIllustration project={project} size="card" />
          </div>

          {/* Layer 4: Smooth Gradient Blending Overlay Protecting Left Typography */}
          <div
            className="hidden sm:block absolute inset-0 z-[3] pointer-events-none"
            style={{
              background:
                "linear-gradient(90deg, #0D1224 0%, rgba(13, 18, 36, 0.94) 44%, rgba(13, 18, 36, 0.48) 62%, transparent 82%)",
            }}
          />
          <div
            className="hidden sm:block absolute inset-x-0 bottom-0 h-20 z-[3] pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, #090D1D 28%, rgba(9, 13, 29, 0.6) 65%, transparent 100%)",
            }}
          />

          {/* Mobile Inline Illustration (Prevents Text Overlap on Small Viewports) */}
          <div className="sm:hidden relative z-[2] h-40 w-full mb-4 flex items-center justify-center">
            <ProjectIllustration project={project} size="card" />
          </div>

          {/* Layer 5: Left-Area Project Information (~58% Width on Desktop) */}
          <div className="relative z-[4] sm:w-[60%] flex flex-col justify-center">
            {project.featured && <FeaturedBadge />}

            <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-[19px] font-bold text-[#F8FAFC] leading-tight tracking-tight mb-1 group-hover:text-white transition-colors">
              {project.title}
            </h3>

            <p className="text-[11.5px] font-medium text-[#C084FC] mb-2.5 leading-snug">
              {project.tagline}
            </p>

            <p className="text-xs text-[#94A3B8] leading-relaxed line-clamp-3 mb-3.5">
              {project.shortDescription}
            </p>

            {/* Compact Rounded Category Tags */}
            <div className="flex flex-wrap gap-1.5">
              {project.categories.map((cat) => (
                <span
                  key={cat}
                  className="text-[10px] font-medium px-2.5 py-0.5 rounded-full text-[#CBD5E1]"
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(139, 92, 246, 0.28)",
                  }}
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>

          {/* Layer 6: Bottom Technology Icons + Action Buttons (Zero Overlap) */}
          <div className="relative z-[5] mt-5 pt-4 border-t border-[#8B5CF6]/20 flex flex-col gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {project.cardTech.slice(0, 5).map((tech) => (
                <TechnologyIcon key={tech} name={tech} variant="icon" />
              ))}
            </div>

            <ProjectActionButtons
              projectTitle={project.title}
              githubUrl={project.githubUrl}
              liveDemoUrl={project.liveDemoUrl}
              onViewProject={() => onSelectProject(project)}
            />
          </div>
        </div>
      </motion.div>
    </motion.article>
  );
}
