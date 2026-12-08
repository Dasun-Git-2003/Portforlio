"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Brain, Code2, ChartNoAxesColumn } from "lucide-react";
import { ACADEMIC_FOUNDATION } from "@/data/education";

const HIGHLIGHT_ICONS = {
  Cpu,
  Brain,
  Code2,
  ChartNoAxesColumn,
} as const;

export default function AcademicFoundationCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="h-full rounded-[24px] p-[1.25px] relative overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, rgba(168,85,247,0.78) 0%, rgba(139,92,246,0.28) 46%, rgba(56,189,248,0.72) 100%)",
        boxShadow:
          "0 18px 48px rgba(8, 11, 22, 0.8), 0 0 38px rgba(147, 51, 234, 0.16)",
      }}
    >
      <div
        className="h-full rounded-[23px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #10152B 0%, #0B1023 55%, #0D1126 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        }}
      >
        {/* Ambient Radial Glow Behind 3D Graduation Emblem */}
        <div
          className="absolute top-6 left-1/2 -translate-x-1/2 w-56 h-56 rounded-full blur-[70px] opacity-55 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.65) 0%, rgba(56, 189, 248, 0.32) 55%, transparent 76%)",
          }}
          aria-hidden="true"
        />

        {/* Floating 3D Academic Emblem */}
        <div className="relative z-10 flex items-center justify-center pt-1 pb-3">
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={ACADEMIC_FOUNDATION.emblemSrc}
              alt={ACADEMIC_FOUNDATION.emblemAlt}
              width={520}
              height={520}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain select-none"
              style={{
                filter:
                  "drop-shadow(0 12px 26px rgba(8, 11, 22, 0.8)) drop-shadow(0 0 22px rgba(147, 51, 234, 0.42))",
              }}
            />
          </motion.div>
        </div>

        {/* Heading, Narrative & Highlight Pillars */}
        <div className="relative z-10">
          <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-extrabold text-[#F8FAFC] tracking-tight mb-2.5">
            {ACADEMIC_FOUNDATION.heading}
          </h3>
          <p className="text-xs sm:text-[13.5px] text-[#94A3B8] leading-relaxed mb-5">
            {ACADEMIC_FOUNDATION.description}
          </p>

          {/* Horizontal Divider */}
          <div className="h-px w-full bg-gradient-to-r from-[#8B5CF6]/45 via-[#38BDF8]/25 to-transparent mb-5" />

          {/* 4 Academic Pillar Rows */}
          <ul className="space-y-3" aria-label="Academic focus areas">
            {ACADEMIC_FOUNDATION.highlights.map((item) => {
              const Icon = HIGHLIGHT_ICONS[item.icon];
              return (
                <li key={item.label} className="flex items-center gap-3.5">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(147,51,234,0.24) 0%, rgba(56,189,248,0.1) 100%)",
                      border: "1px solid rgba(168, 85, 247, 0.42)",
                      boxShadow: "0 0 14px rgba(147, 51, 234, 0.24)",
                    }}
                  >
                    <Icon
                      className="w-4 h-4 text-[#C084FC]"
                      aria-hidden="true"
                    />
                  </div>
                  <span className="text-[13.5px] font-medium text-[#E2E8F0] tracking-tight">
                    {item.label}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
