"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Award,
  BookOpen,
  Calendar,
  ChartNoAxesColumn,
  Check,
  GraduationCap,
  Laptop,
  MapPin,
  Star,
} from "lucide-react";
import type { EducationItem } from "@/data/education";

const TIMELINE_ICONS = {
  GraduationCap,
  Award,
  Laptop,
  BookOpen,
} as const;

const META_ICONS = {
  Calendar,
  ChartNoAxesColumn,
  GraduationCap,
  Star,
  Award,
} as const;

interface EducationCardProps {
  item: EducationItem;
  index: number;
}

export default function EducationCard({ item, index }: EducationCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const TimelineIcon = TIMELINE_ICONS[item.timelineIcon];
  const isCurrent = item.status === "Current";

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.48,
        delay: index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group relative flex items-center gap-4 sm:gap-5"
    >
      {/* Glowing Timeline Circle Node */}
      <div
        className="hidden sm:flex relative z-10 w-11 h-11 rounded-full shrink-0 items-center justify-center transition-all duration-300 group-hover:scale-105"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, #2B175E 0%, #140D2F 75%, #0D0B22 100%)",
          border: "1.5px solid rgba(192, 132, 252, 0.85)",
          boxShadow:
            "0 0 18px rgba(168, 85, 247, 0.55), inset 0 0 10px rgba(192, 132, 252, 0.28)",
        }}
        aria-hidden="true"
      >
        <TimelineIcon className="w-[18px] h-[18px] text-[#E9D5FF]" />
      </div>

      {/* Education Qualification Glassmorphism Card */}
      <article
        className="flex-1 min-w-0 rounded-[20px] p-[1.25px] transition-all duration-300 group-hover:-translate-y-0.5"
        style={{
          background:
            "linear-gradient(125deg, rgba(168,85,247,0.72) 0%, rgba(139,92,246,0.28) 48%, rgba(56,189,248,0.68) 100%)",
          boxShadow:
            "0 12px 32px rgba(8, 11, 22, 0.7), 0 0 22px rgba(147, 51, 234, 0.12)",
        }}
      >
        <div
          className="rounded-[19px] px-5 py-4 sm:px-6 sm:py-5 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-5 relative overflow-hidden transition-colors duration-300"
          style={{
            background:
              "linear-gradient(135deg, #11152D 0%, #0D1125 56%, #0B1226 100%)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          }}
        >
          {/* Hover Subtle Ambient Sheen */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 65% 80% at 85% 20%, rgba(147,51,234,0.14) 0%, rgba(56,189,248,0.08) 45%, transparent 75%)",
            }}
            aria-hidden="true"
          />

          {/* Official Institution Logo */}
          <div className="relative z-10 w-[108px] sm:w-[116px] shrink-0 flex items-center justify-start sm:justify-center">
            {item.logoStyle === "rect" ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.logoSrc}
                alt={item.logoAlt}
                width={260}
                height={160}
                loading="lazy"
                decoding="async"
                className="w-[108px] sm:w-[114px] h-auto object-contain rounded-[13px] shadow-[0_6px_18px_rgba(0,0,0,0.45)] select-none"
              />
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={item.logoSrc}
                alt={item.logoAlt}
                width={220}
                height={220}
                loading="lazy"
                decoding="async"
                className="w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] object-contain drop-shadow-[0_6px_16px_rgba(0,0,0,0.55)] select-none"
              />
            )}
          </div>

          {/* Qualification Details */}
          <div className="relative z-10 flex-1 min-w-0">
            {/* Title & Status Badge Row */}
            <div className="flex flex-wrap items-start justify-between gap-2.5">
              <div className="min-w-0 flex-1">
                <h3 className="font-[family-name:var(--font-heading)] text-[17px] sm:text-[19px] font-extrabold text-[#F8FAFC] leading-snug tracking-tight">
                  {item.title}
                </h3>
                {item.subtitle && (
                  <p className="text-xs sm:text-[13.5px] font-medium text-[#CBD5E1] mt-0.5">
                    {item.subtitle}
                  </p>
                )}
              </div>

              {/* Status Badge */}
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold shrink-0"
                style={{
                  background: isCurrent
                    ? "linear-gradient(135deg, rgba(16,185,129,0.2) 0%, rgba(14,116,144,0.22) 100%)"
                    : "linear-gradient(135deg, rgba(16,185,129,0.16) 0%, rgba(30,41,59,0.65) 100%)",
                  border: "1px solid rgba(52, 211, 153, 0.42)",
                  color: "#E2E8F0",
                  boxShadow: "0 0 12px rgba(16, 185, 129, 0.14)",
                }}
              >
                {isCurrent ? (
                  <span
                    className="w-2 h-2 rounded-full bg-[#34D399] shadow-[0_0_8px_#34D399] animate-pulse"
                    aria-hidden="true"
                  />
                ) : (
                  <Check
                    className="w-3.5 h-3.5 text-[#34D399] stroke-[2.6]"
                    aria-hidden="true"
                  />
                )}
                <span>{item.status}</span>
              </span>
            </div>

            {/* Institution & Location */}
            <div className="flex items-center gap-1.5 mt-1.5 text-xs sm:text-[13px] text-[#94A3B8]">
              <MapPin
                className="w-3.5 h-3.5 text-[#A855F7] shrink-0"
                aria-hidden="true"
              />
              <span className="text-[#CBD5E1]/90 leading-snug">
                {item.institution}
              </span>
            </div>

            {/* Metadata Pill Badges */}
            <div className="flex flex-wrap items-center gap-2 mt-3">
              {item.meta.map((badge) => {
                const MetaIcon = META_ICONS[badge.icon];
                return (
                  <span
                    key={badge.label}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11.5px] sm:text-xs font-medium text-[#E2E8F0]"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(139,92,246,0.18) 0%, rgba(30,27,75,0.72) 100%)",
                      border: "1px solid rgba(168, 85, 247, 0.36)",
                    }}
                  >
                    <MetaIcon
                      className="w-3.5 h-3.5 text-[#C084FC] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{badge.label}</span>
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  );
}
