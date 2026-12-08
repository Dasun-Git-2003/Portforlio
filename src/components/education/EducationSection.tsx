"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import { educationItems } from "@/data/education";
import AcademicFoundationCard from "./AcademicFoundationCard";
import EducationCard from "./EducationCard";

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      aria-label="Educational Journey"
      className="relative py-24 px-5 sm:px-8 bg-[#080B16] overflow-hidden"
    >
      {/* Atmospheric Background Matching Reference & Portfolio Design System */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 35%, #10152A 0%, #080B16 68%, #060913 100%)",
          }}
        />
        <div
          className="absolute -top-20 -left-16 w-[380px] h-[380px] rounded-full blur-[110px] opacity-28"
          style={{
            background:
              "radial-gradient(circle, rgba(147,51,234,0.58) 0%, transparent 74%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-12 w-[420px] h-[420px] rounded-full blur-[115px] opacity-26"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(147,51,234,0.3) 50%, transparent 76%)",
          }}
        />

        {/* Upper-Right & Lower-Left Subtle Dot Matrix */}
        <div
          className="absolute top-10 right-6 w-40 h-24 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(rgba(139, 92, 246, 0.72) 1.25px, transparent 1.25px)",
            backgroundSize: "16px 16px",
            maskImage:
              "radial-gradient(circle at top right, black 25%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(circle at top right, black 25%, transparent 78%)",
          }}
        />
        <div
          className="absolute bottom-8 left-6 w-40 h-20 opacity-35"
          style={{
            backgroundImage:
              "radial-gradient(rgba(139, 92, 246, 0.65) 1.25px, transparent 1.25px)",
            backgroundSize: "16px 16px",
            maskImage:
              "radial-gradient(circle at bottom left, black 20%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(circle at bottom left, black 20%, transparent 76%)",
          }}
        />

        {/* Sweeping Top-Left & Bottom-Right Orbital Light Curves */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-55"
        >
          <defs>
            <linearGradient
              id="eduCurveTL"
              x1="0"
              y1="0"
              x2="220"
              y2="180"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="eduCurveBR"
              x1="1140"
              y1="620"
              x2="1440"
              y2="760"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path
            d="M -20 170 Q 95 95 180 -10"
            stroke="url(#eduCurveTL)"
            strokeWidth="1.8"
          />
          <path
            d="M 1180 770 Q 1320 680 1460 600"
            stroke="url(#eduCurveBR)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Centered Section Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#A855F7] mb-3">
            <GraduationCap
              className="w-4 h-4 text-[#C084FC]"
              aria-hidden="true"
            />
            <span>EDUCATIONAL JOURNEY</span>
          </div>

          <h2
            className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight leading-[1.08] mb-3.5"
            style={{ fontSize: "clamp(2.2rem, 4.8vw, 3.6rem)" }}
          >
            <span className="text-[#F8FAFC]">My Educational </span>
            <span
              className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#9333EA] bg-clip-text text-transparent"
              style={{
                filter: "drop-shadow(0 0 20px rgba(147, 51, 234, 0.45))",
              }}
            >
              Journey
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
            A journey of continuous learning, academic growth, and skill
            development in IT and Artificial Intelligence.
          </p>
        </motion.div>

        {/* Two-Column Layout: 28% Academic Foundation Card + 72% Educational Timeline */}
        <div className="grid grid-cols-1 lg:grid-cols-[28fr_72fr] gap-6 items-stretch">
          <AcademicFoundationCard />

          {/* Glowing Vertical Timeline Column */}
          <div className="relative flex flex-col justify-between gap-4">
            {/* Glowing Vertical Spine Line Centered Behind the 44px Nodes */}
            <div
              className="hidden sm:block absolute left-[21px] top-4 bottom-4 w-[2px] pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, rgba(168,85,247,0.05) 0%, rgba(192,132,252,0.88) 12%, rgba(168,85,247,0.92) 50%, rgba(192,132,252,0.88) 88%, rgba(168,85,247,0.05) 100%)",
                boxShadow: "0 0 12px rgba(168, 85, 247, 0.7)",
              }}
              aria-hidden="true"
            />
            <div
              className="hidden sm:block absolute left-[18px] top-6 bottom-6 w-[8px] blur-[5px] opacity-45 pointer-events-none"
              style={{
                background:
                  "linear-gradient(180deg, transparent 0%, #A855F7 18%, #C084FC 50%, #A855F7 82%, transparent 100%)",
              }}
              aria-hidden="true"
            />

            {educationItems.map((item, idx) => (
              <EducationCard key={item.id} item={item} index={idx} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
