"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ABOUT_CONTENT } from "@/data/about";

export default function AnimatedSignature() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="inline-flex flex-col items-end select-none pointer-events-none -rotate-[8deg]">
      {/* Elegant Great Vibes Neon Purple Handwritten Signature */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { clipPath: "inset(0 100% 0 0)", opacity: 0.7 }
        }
        whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 1.35, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="font-[family-name:var(--font-signature)] text-3xl sm:text-4xl md:text-[42px] font-normal leading-none whitespace-nowrap bg-gradient-to-r from-[#F3E8FF] via-[#C084FC] to-[#9333EA] bg-clip-text text-transparent px-1.5"
        style={{
          filter:
            "drop-shadow(0 0 14px rgba(147, 51, 234, 0.9)) drop-shadow(0 0 4px rgba(56, 189, 248, 0.4))",
        }}
      >
        {ABOUT_CONTENT.signatureName}
      </motion.div>

      {/* Curved SVG Stroke-Drawn Signature Underline */}
      <svg
        viewBox="0 0 215 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-36 sm:w-44 h-5 -mt-1.5"
        aria-hidden="true"
      >
        <defs>
          <linearGradient
            id="sigStrokeGrad"
            x1="4"
            y1="14"
            x2="210"
            y2="8"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.25" />
            <stop offset="50%" stopColor="#C084FC" stopOpacity="1" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.92" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 8 18 C 58 11, 132 5, 206 7"
          stroke="url(#sigStrokeGrad)"
          strokeWidth="2.1"
          strokeLinecap="round"
          initial={prefersReducedMotion ? { pathLength: 1 } : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.9, delay: 1.05, ease: "easeOut" }}
          style={{ filter: "drop-shadow(0 0 8px rgba(147, 51, 234, 0.95))" }}
        />
      </svg>
    </div>
  );
}
