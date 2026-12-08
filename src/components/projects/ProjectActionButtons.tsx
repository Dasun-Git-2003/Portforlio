"use client";

import { ArrowUpRight, Globe } from "lucide-react";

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

interface ProjectActionButtonsProps {
  projectTitle: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  onViewProject: () => void;
}

export default function ProjectActionButtons({
  projectTitle,
  githubUrl,
  liveDemoUrl,
  onViewProject,
}: ProjectActionButtonsProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 w-full">
      {/* Primary: View Project */}
      <button
        type="button"
        onClick={onViewProject}
        aria-label={`View details for ${projectTitle}`}
        className="group/btn inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold text-[#F8FAFC] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(147,51,234,0.6),0_0_14px_rgba(56,189,248,0.3)] clickable"
        style={{
          background:
            "linear-gradient(135deg, #9333EA 0%, #7C3AED 55%, #38BDF8 145%)",
          boxShadow: "0 4px 16px rgba(147, 51, 234, 0.35)",
        }}
      >
        <span>View Project</span>
        <ArrowUpRight
          className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          aria-hidden="true"
        />
      </button>

      {/* Secondary: GitHub (shown only when URL is available) */}
      {githubUrl && (
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open ${projectTitle} GitHub repository`}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#E2E8F0] hover:text-[#FFFFFF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#A855F7]/75 hover:shadow-[0_0_18px_rgba(147,51,234,0.32)] clickable"
          style={{
            background: "rgba(16, 21, 42, 0.78)",
            border: "1px solid rgba(139, 92, 246, 0.38)",
          }}
        >
          <GithubGlyph className="w-3.5 h-3.5 text-[#C084FC]" aria-hidden="true" />
          <span>GitHub</span>
        </a>
      )}

      {/* Tertiary: Live (shown only when deployed URL is available) */}
      {liveDemoUrl && (
        <a
          href={liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open live deployment of ${projectTitle}`}
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[#E0F2FE] hover:text-[#FFFFFF] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38BDF8]/80 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] clickable"
          style={{
            background: "rgba(14, 165, 233, 0.08)",
            border: "1px solid rgba(56, 189, 248, 0.42)",
          }}
        >
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38BDF8] opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-[#38BDF8]" />
          </span>
          <Globe className="w-3.5 h-3.5 text-[#38BDF8]" aria-hidden="true" />
          <span>Live</span>
        </a>
      )}
    </div>
  );
}
