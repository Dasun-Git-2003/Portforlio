"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const LINKEDIN_URL = "https://www.linkedin.com/in/dasun-dilshan-31a5b7277/";

const LinkedinEmblem = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path d="M19 3A2 2 0 0 1 21 5V19A2 2 0 0 1 19 21H5A2 2 0 0 1 3 19V5A2 2 0 0 1 5 3H19M18.5 18.5V13.2A3.26 3.26 0 0 0 15.24 9.94C14.39 9.94 13.4 10.46 12.92 11.24V10.13H10.13V18.5H12.92V13.57C12.92 12.8 13.54 12.17 14.31 12.17A1.4 1.4 0 0 1 15.71 13.57V18.5H18.5M6.88 8.56A1.68 1.68 0 0 0 8.56 6.88C8.56 5.95 7.81 5.19 6.88 5.19A1.69 1.69 0 0 0 5.19 6.88C5.19 7.81 5.95 8.56 6.88 8.56M8.27 18.5V10.13H5.5V18.5H8.27Z" />
  </svg>
);

export default function ProjectsLinkedInCTA() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="mt-14 relative rounded-[20px] p-[1.25px] group"
    >
      {/* Thin Purple-to-Blue Gradient Border */}
      <div
        className="absolute inset-0 rounded-[20px] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(135deg, rgba(147, 51, 234, 0.65) 0%, rgba(139, 92, 246, 0.25) 48%, rgba(56, 189, 248, 0.72) 100%)",
        }}
      />

      {/* Full-Width Glassmorphism Container */}
      <div
        className="relative rounded-[19px] px-6 py-7 sm:px-9 sm:py-8 overflow-hidden backdrop-blur-xl transition-shadow duration-300 group-hover:shadow-[0_14px_42px_rgba(8,11,22,0.85),0_0_32px_rgba(56,189,248,0.18),0_0_28px_rgba(147,51,234,0.2)]"
        style={{
          background:
            "linear-gradient(135deg, #10152A 0%, #0D1224 55%, #080B16 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        }}
      >
        {/* Subtle Background Grid Pattern */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(56, 189, 248, 0.55) 1px, transparent 1px), linear-gradient(to bottom, rgba(147, 51, 234, 0.45) 1px, transparent 1px)",
            backgroundSize: "34px 34px",
          }}
          aria-hidden="true"
        />

        {/* Purple & Blue Ambient Lighting */}
        <div
          className="absolute -left-16 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[80px] opacity-35 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(56, 189, 248, 0.6) 0%, rgba(14, 165, 233, 0.15) 60%, transparent 78%)",
          }}
          aria-hidden="true"
        />
        <div
          className="absolute -right-16 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full blur-[80px] opacity-30 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.6) 0%, transparent 74%)",
          }}
          aria-hidden="true"
        />

        {/* Content Row (Horizontal on Desktop, Stacked & Centered on Mobile) */}
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-5 max-w-2xl">
            {/* Large Glowing LinkedIn Emblem */}
            <div
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, rgba(14, 165, 233, 0.22) 0%, rgba(147, 51, 234, 0.22) 100%)",
                border: "1px solid rgba(56, 189, 248, 0.45)",
                boxShadow:
                  "0 0 28px rgba(56, 189, 248, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
              }}
              aria-hidden="true"
            >
              <LinkedinEmblem className="w-8 h-8 sm:w-9 sm:h-9 text-[#38BDF8]" />
            </div>

            <div>
              <div className="text-[10.5px] font-mono font-bold uppercase tracking-[0.22em] text-[#38BDF8] mb-1.5">
                BEYOND THE PORTFOLIO
              </div>
              <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-extrabold text-[#F8FAFC] tracking-tight mb-1.5">
                Explore More of My Work
              </h3>
              <p className="text-xs sm:text-sm text-[#94A3B8] leading-relaxed">
                Discover more about my projects, technical achievements,
                development journey, and latest updates on LinkedIn.
              </p>
            </div>
          </div>

          {/* Right LinkedIn CTA Button */}
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group/cta inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold text-[#F8FAFC] whitespace-nowrap shrink-0 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(56,189,248,0.45),0_0_22px_rgba(147,51,234,0.45)] clickable"
            style={{
              background:
                "linear-gradient(135deg, #2563EB 0%, #7C3AED 55%, #9333EA 100%)",
              boxShadow: "0 6px 22px rgba(37, 99, 235, 0.35)",
            }}
          >
            <LinkedinEmblem className="w-4 h-4 text-[#E0F2FE]" aria-hidden="true" />
            <span>Explore Projects on LinkedIn</span>
            <ArrowUpRight
              className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </div>
    </motion.div>
  );
}
