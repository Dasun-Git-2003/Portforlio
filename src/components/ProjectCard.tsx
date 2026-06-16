"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ExternalLink, Layers, Cpu, Code2, Network, CheckCircle2, Users2 } from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export interface ProjectData {
  title: string;
  description: string;
  features: string[];
  tech: string[];
  projectLink?: string;
  webLink?: string;
  githubLink?: string;
  accent: "blue" | "purple" | "cyan" | "indigo" | "green";
  image?: string;
  team?: string[];
}

interface ProjectCardProps {
  project: ProjectData;
  idx: number;
}

export default function ProjectCard({ project, idx }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);

  // Motion values for tilt effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth springs for rotation
  const rotateXSpring = useSpring(x, { damping: 25, stiffness: 200 });
  const rotateYSpring = useSpring(y, { damping: 25, stiffness: 200 });

  // Map mouse positions to rotation values
  const rotateX = useTransform(rotateXSpring, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(rotateYSpring, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left - width / 2;
    const mouseY = e.clientY - rect.top - height / 2;
    
    // Normalize coordinates to range [-0.5, 0.5]
    x.set(mouseY / height);
    y.set(mouseX / width);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // Border accents mapping
  const borderAccents = {
    blue: "border-blue-500/20 hover:border-blue-500/40 card-glow-blue",
    purple: "border-purple-500/20 hover:border-purple-500/40 card-glow-purple",
    cyan: "border-cyan-500/20 hover:border-cyan-500/40 card-glow-cyan",
    indigo: "border-indigo-500/20 hover:border-indigo-500/40 card-glow-blue",
    green: "border-emerald-500/20 hover:border-emerald-500/40 card-glow-blue",
  };

  const bgGlowAccents = {
    blue: "from-blue-600/5 via-transparent to-transparent",
    purple: "from-purple-600/5 via-transparent to-transparent",
    cyan: "from-cyan-600/5 via-transparent to-transparent",
    indigo: "from-indigo-600/5 via-transparent to-transparent",
    green: "from-emerald-600/5 via-transparent to-transparent",
  };

  const isEven = idx % 2 === 0;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
        perspective: 1200,
      }}
      className={`glass-panel rounded-3xl p-6 md:p-8 transition-all duration-300 relative overflow-hidden w-full border ${
        borderAccents[project.accent]
      } group clickable`}
    >
      {/* Background glow shadow effect on hover */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${
          bgGlowAccents[project.accent]
        } opacity-40 group-hover:opacity-80 transition-opacity duration-300 pointer-events-none -z-10`}
      />

      <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-8 lg:gap-12 items-stretch w-full`}>
        
        {/* Project Visual side */}
        <div className="flex-1 min-h-[260px] sm:min-h-[320px] md:min-h-[380px] rounded-2xl overflow-hidden border border-slate-800/80 bg-slate-950/70 p-3 sm:p-4 flex items-center justify-center relative">
          
          {/* Blueprint background grid pattern */}
          <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:14px_14px] pointer-events-none" />

          {/* Ambient accent blob */}
          <div className="absolute w-44 h-44 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
            style={{
              background: project.accent === "blue" ? "#3b82f6" : 
                          project.accent === "purple" ? "#a78bfa" : 
                          project.accent === "cyan" ? "#22d3ee" : 
                          project.accent === "green" ? "#10b981" : "#6366f1"
            }}
          />

          {project.image ? (
            <div className="w-full h-full flex items-center justify-center relative z-10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={project.image}
                alt={project.title}
                className="max-w-full max-h-[360px] object-contain rounded-xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02] drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)]"
              />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center relative z-10 py-8 text-center px-4">
              {/* Large central icon */}
              <div className="w-16 h-16 rounded-2xl bg-slate-900/90 border border-slate-800/80 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors duration-300 mb-4 shadow-xl">
                {project.accent === "blue" && <Cpu className="w-8 h-8 text-blue-400" />}
                {project.accent === "purple" && <Network className="w-8 h-8 text-purple-400" />}
                {project.accent === "cyan" && <Layers className="w-8 h-8 text-cyan-400" />}
                {project.accent === "indigo" && <Code2 className="w-8 h-8 text-indigo-400" />}
              </div>
              <h4 className="text-sm font-bold tracking-widest uppercase text-slate-500 mb-2">
                System Blueprint
              </h4>
              <div className="text-[11px] text-slate-400 max-w-xs leading-relaxed">
                Dynamic architecture logic visualized below. Compiled using structural patterns and local server nodes.
              </div>
              
              {/* Mock system nodes display */}
              <div className="flex gap-4 mt-6 items-center justify-center">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 bg-slate-900 px-3 py-1 rounded border border-slate-800">
                  SYSTEM READY
                </span>
              </div>
            </div>
          )}

          {/* Accent tag in corner */}
          <div className="absolute top-4 left-4 z-10">
            <span className="text-[9px] font-extrabold uppercase tracking-widest px-3 py-1 rounded bg-[#0b0616]/95 border border-slate-800/80 text-slate-300">
              {project.accent}
            </span>
          </div>
        </div>

        {/* Project Details side */}
        <div className="flex-1 flex flex-col justify-between p-2 lg:py-4" style={{ transform: "translateZ(30px)" }}>
          <div>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white mb-4 group-hover:text-glow transition-all duration-300">
              {project.title}
            </h3>

            <p className="text-slate-400 text-sm mb-6 leading-relaxed font-normal">
              {project.description}
            </p>

            {/* Key Features */}
            <div className="mb-6">
              <h4 className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-3.5">
                Key Features & Capabilities
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-slate-300 font-medium">
                {project.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0" 
                      style={{
                        color: project.accent === "blue" ? "#3b82f6" : 
                               project.accent === "purple" ? "#a78bfa" : 
                               project.accent === "cyan" ? "#22d3ee" : 
                               project.accent === "green" ? "#10b981" : "#6366f1"
                      }}
                    />
                    <span className="leading-tight">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div style={{ transform: "translateZ(20px)" }} className="mt-8 lg:mt-auto">
            {/* Tech Badges */}
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t, idx) => (
                <span
                  key={idx}
                  className="text-[9px] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-slate-900/90 text-slate-400 border border-slate-800/80"
                >
                  {t}
                </span>
              ))}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 border-t border-slate-850 pt-5">
              {project.webLink && (
                <a
                  href={project.webLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-xs px-4.5 py-2 rounded-xl transition-all duration-200 shadow-md shadow-blue-500/10 clickable"
                >
                  <span>Web App Portal</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.projectLink && (
                <a
                  href={project.projectLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs px-4.5 py-2 rounded-xl transition-all duration-200 clickable"
                >
                  <span>Streamlit Analytics</span>
                  <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 text-slate-350 hover:text-white text-xs font-semibold py-2 px-1 hover:underline transition-all clickable"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Source Code</span>
                </a>
              )}
              {!project.projectLink && !project.webLink && !project.githubLink && (
                <span className="text-[10px] text-slate-500 italic font-semibold">Academic Engineering Project</span>
              )}
            </div>

            {/* Team Credits */}
            {project.team && project.team.length > 0 && (
              <div className="mt-5 pt-4 border-t border-slate-800/60">
                <div className="flex items-center gap-2 mb-2.5">
                  <Users2 className="w-3.5 h-3.5 text-slate-500" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Team</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.team.map((member, i) => (
                    <span
                      key={i}
                      className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-900/80 border border-slate-800/80 text-slate-400"
                    >
                      <span
                        className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] font-extrabold text-white shrink-0"
                        style={{
                          background: project.accent === "green" ? "#059669" :
                                      project.accent === "cyan" ? "#0891b2" :
                                      project.accent === "purple" ? "#7c3aed" : "#2563eb"
                        }}
                      >
                        {member.charAt(0)}
                      </span>
                      {member}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
