"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Award, Layers, GraduationCap } from "lucide-react";
import { CERTIFICATIONS_SUMMARY } from "@/data/certifications";

const STAT_ICONS = {
  Award,
  Layers,
  GraduationCap,
} as const;

export default function CertificationOverviewCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="h-full rounded-[24px] p-[1.25px] relative overflow-hidden group"
      style={{
        background:
          "linear-gradient(160deg, rgba(147,51,234,0.72) 0%, rgba(139,92,246,0.24) 48%, rgba(56,189,248,0.68) 100%)",
        boxShadow: "0 16px 46px rgba(8, 11, 22, 0.78), 0 0 36px rgba(147, 51, 234, 0.16)",
      }}
    >
      <div
        className="h-full rounded-[23px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #10152A 0%, #0B1022 55%, #0D1126 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        }}
      >
        {/* Soft Ambient Purple/Blue Glow Behind 3D Emblem */}
        <div
          className="absolute top-6 left-1/2 -translate-x-1/2 w-52 h-52 rounded-full blur-[68px] opacity-50 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.6) 0%, rgba(56, 189, 248, 0.28) 55%, transparent 76%)",
          }}
          aria-hidden="true"
        />

        {/* Floating 3D Certificate & Laurel Emblem */}
        <div className="relative z-10 flex items-center justify-center py-2 mb-2">
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
            className="w-48 h-48 sm:w-52 sm:h-52 flex items-center justify-center will-change-transform"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/certifications/cert-badge-3d.webp"
              alt="3D holographic certificate award emblem with golden star seal and neon laurel wreath"
              width={480}
              height={480}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain select-none"
              style={{
                filter:
                  "drop-shadow(0 12px 26px rgba(8, 11, 22, 0.8)) drop-shadow(0 0 22px rgba(147, 51, 234, 0.38))",
              }}
            />
          </motion.div>
        </div>

        {/* Heading & Description */}
        <div className="relative z-10">
          <h3 className="font-[family-name:var(--font-heading)] text-xl sm:text-2xl font-extrabold text-[#F8FAFC] tracking-tight mb-2.5">
            {CERTIFICATIONS_SUMMARY.heading}
          </h3>
          <p className="text-xs sm:text-[13.5px] text-[#94A3B8] leading-relaxed mb-5">
            {CERTIFICATIONS_SUMMARY.description}
          </p>

          {/* Horizontal Divider */}
          <div className="h-px w-full bg-gradient-to-r from-[#8B5CF6]/40 via-[#38BDF8]/25 to-transparent mb-5" />

          {/* Stacked Summary Metric Rows */}
          <div className="space-y-3">
            {CERTIFICATIONS_SUMMARY.stats.map((stat) => {
              const Icon = STAT_ICONS[stat.icon];
              return (
                <div key={stat.label} className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(147,51,234,0.22) 0%, rgba(56,189,248,0.1) 100%)",
                      border: "1px solid rgba(139, 92, 246, 0.38)",
                      boxShadow: "0 0 14px rgba(147, 51, 234, 0.22)",
                    }}
                  >
                    <Icon className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />
                  </div>
                  <div className="flex items-baseline gap-2 min-w-0">
                    <span className="font-[family-name:var(--font-heading)] text-lg font-extrabold text-[#F8FAFC]">
                      {stat.value}
                    </span>
                    <span className="text-xs font-medium text-[#94A3B8] truncate">
                      {stat.label}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
