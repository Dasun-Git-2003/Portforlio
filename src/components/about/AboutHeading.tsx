"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_CONTENT } from "@/data/about";

export default function AboutHeading() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="mb-5">
      {/* Purple Double-Slash Label */}
      <motion.div
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="inline-flex items-center gap-2.5 mb-2.5"
      >
        <span
          className="font-mono text-base font-black tracking-tighter bg-gradient-to-r from-[#C026D3] via-[#A855F7] to-[#9333EA] bg-clip-text text-transparent"
          style={{ filter: "drop-shadow(0 0 8px rgba(147, 51, 234, 0.65))" }}
          aria-hidden="true"
        >
          {"//"}
        </span>
        <span className="text-[13px] font-mono font-semibold uppercase tracking-[0.22em] text-[#94A3B8]">
          {ABOUT_CONTENT.label}
        </span>
      </motion.div>

      {/* Main Heading: Bottom-to-Top Reveal, Single Line on Wide Desktop */}
      <div className="overflow-hidden mb-3.5">
        <motion.h2
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 34 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="font-[family-name:var(--font-outfit)] font-extrabold tracking-[-0.025em] leading-[1.05] xl:whitespace-nowrap"
          style={{ fontSize: "clamp(2.75rem, 5.1vw, 4.75rem)" }}
        >
          <span className="text-[#F8FAFC]">{ABOUT_CONTENT.headingPrefix}</span>
          <span
            className="bg-gradient-to-r from-[#C026D3] via-[#A855F7] to-[#9333EA] bg-clip-text text-transparent"
            style={{ filter: "drop-shadow(0 0 20px rgba(147, 51, 234, 0.48))" }}
          >
            {ABOUT_CONTENT.headingAccent}
          </span>
        </motion.h2>
      </div>

      {/* Introductory Subtitle */}
      <motion.p
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.55, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
        className="font-[family-name:var(--font-outfit)] text-base sm:text-[17.5px] text-[#CBD5E1] leading-[1.65] max-w-[560px]"
      >
        {ABOUT_CONTENT.subtitle}
      </motion.p>
    </div>
  );
}
