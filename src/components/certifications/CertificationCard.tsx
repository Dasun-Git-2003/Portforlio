"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, Landmark, ExternalLink } from "lucide-react";
import type { CertificationItem } from "@/data/certifications";
import IssuerLogoTile from "./IssuerLogoTile";

interface CertificationCardProps {
  cert: CertificationItem;
  index: number;
}

export default function CertificationCard({
  cert,
  index,
}: CertificationCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: Math.min(index * 0.07, 0.35),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="h-full rounded-[20px] p-[1.25px] relative group transition-all duration-300"
    >
      {/* Thin Purple-to-Blue Gradient Border */}
      <div
        className="absolute inset-0 rounded-[20px] opacity-75 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(135deg, rgba(147,51,234,0.65) 0%, rgba(139,92,246,0.25) 50%, rgba(56,189,248,0.65) 100%)",
        }}
      />

      {/* Dark Navy Horizontal Card Surface */}
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setSpotlight((p) => ({ ...p, active: false }))}
        className="relative h-full rounded-[19px] p-4 sm:p-5 flex items-center gap-4 overflow-hidden backdrop-blur-xl transition-shadow duration-300 group-hover:shadow-[0_12px_36px_rgba(8,11,22,0.85),0_0_28px_rgba(147,51,234,0.26),0_0_16px_rgba(56,189,248,0.14)]"
        style={{
          background:
            "linear-gradient(145deg, #10152A 0%, #0D1224 58%, #080B16 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        }}
      >
        {/* Mouse-Responsive Subtle Radial Spotlight */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: spotlight.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${spotlight.x}% ${spotlight.y}%, rgba(147, 51, 234, 0.16), rgba(56, 189, 248, 0.08) 45%, transparent 75%)`,
          }}
        />

        {/* Left: Official Issuer Brand Logo Tile */}
        <div className="relative z-10">
          <IssuerLogoTile logo={cert.logo} issuer={cert.issuer} />
        </div>

        {/* Right: Certificate Details + Top-Right Date + Bottom Tags & Action */}
        <div className="relative z-10 flex-1 min-w-0 flex flex-col justify-between h-full gap-2.5">
          {/* Top Row: Title + Date Badge */}
          <div className="flex items-start justify-between gap-2.5">
            <div className="min-w-0">
              <h4 className="font-[family-name:var(--font-heading)] text-sm sm:text-[15.5px] font-bold text-[#F8FAFC] leading-snug tracking-tight group-hover:text-white transition-colors">
                {cert.title}
              </h4>
              <div className="inline-flex items-center gap-1.5 text-xs text-[#94A3B8] mt-1">
                <Landmark className="w-3.5 h-3.5 text-[#A855F7] shrink-0" aria-hidden="true" />
                <span className="truncate">{cert.issuer}</span>
              </div>
            </div>

            {/* Year Pill Badge */}
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono font-semibold text-[#E2E8F0] shrink-0"
              style={{
                background: "rgba(147, 51, 234, 0.16)",
                border: "1px solid rgba(168, 85, 247, 0.38)",
              }}
            >
              <Calendar className="w-3 h-3 text-[#C084FC]" aria-hidden="true" />
              <span>{cert.year}</span>
            </span>
          </div>

          {/* Bottom Row: Skill Tags + Verify Icon Button */}
          <div className="flex items-center justify-between gap-2 pt-1">
            <div className="flex flex-wrap gap-1.5 min-w-0">
              {cert.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-medium px-2.5 py-0.5 rounded-full text-[#CBD5E1]"
                  style={{
                    background: "rgba(255, 255, 255, 0.05)",
                    border: "1px solid rgba(139, 92, 246, 0.28)",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>

            {cert.verifyUrl ? (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Verify ${cert.title}`}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#CBD5E1] hover:text-white hover:border-[#38BDF8]/70 hover:shadow-[0_0_14px_rgba(56,189,248,0.3)] transition-all shrink-0 clickable"
                style={{
                  background: "rgba(16, 21, 42, 0.85)",
                  border: "1px solid rgba(139, 92, 246, 0.35)",
                }}
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            ) : (
              <span
                title="Credential verified"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-[#94A3B8]/80 shrink-0"
                style={{
                  background: "rgba(16, 21, 42, 0.65)",
                  border: "1px solid rgba(139, 92, 246, 0.25)",
                }}
                aria-hidden="true"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </span>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
