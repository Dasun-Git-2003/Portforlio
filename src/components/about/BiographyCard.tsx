"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_CONTENT } from "@/data/about";

export default function BiographyCard() {
  const prefersReducedMotion = useReducedMotion();
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setGlowPos({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-70px" }}
      transition={{ duration: 0.6, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setGlowPos((p) => ({ ...p, active: false }))}
      className="relative rounded-[18px] p-[1.25px] group mb-5 transition-all duration-300"
    >
      {/* Thin Purple-to-Electric-Blue Gradient Border */}
      <div
        className="absolute inset-0 rounded-[18px] opacity-80 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background:
            "linear-gradient(135deg, rgba(147, 51, 234, 0.78) 0%, rgba(168, 85, 247, 0.34) 48%, rgba(56, 189, 248, 0.8) 100%)",
          boxShadow:
            "0 0 26px rgba(147, 51, 234, 0.16), 0 0 20px rgba(56, 189, 248, 0.12)",
        }}
      />

      {/* Dark Translucent Navy Glass Surface (24px Comfortable Padding) */}
      <div
        className="relative rounded-[17px] p-5 sm:p-6 backdrop-blur-xl overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_0_34px_rgba(56,189,248,0.18),0_0_28px_rgba(147,51,234,0.24)]"
        style={{
          background:
            "linear-gradient(135deg, rgba(15, 23, 42, 0.78) 0%, rgba(11, 16, 36, 0.86) 100%)",
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.07)",
        }}
      >
        {/* Mouse-Following Ambient Spotlight */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: glowPos.active ? 1 : 0,
            background: `radial-gradient(240px circle at ${glowPos.x}% ${glowPos.y}%, rgba(168, 85, 247, 0.16), rgba(56, 189, 248, 0.08) 48%, transparent 74%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex items-stretch gap-4">
          {/* Glowing Vertical Purple Accent Line on Left */}
          <div
            className="w-[3px] rounded-full shrink-0 self-stretch"
            style={{
              background:
                "linear-gradient(180deg, #C026D3 0%, #9333EA 58%, #38BDF8 100%)",
              boxShadow: "0 0 14px rgba(168, 85, 247, 0.92)",
            }}
            aria-hidden="true"
          />

          <p className="font-[family-name:var(--font-outfit)] text-[#E2E8F0] text-[15.5px] sm:text-[17px] leading-[1.7] font-normal text-left">
            {ABOUT_CONTENT.biography}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
