"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code2 } from "lucide-react";

export default function ProjectsHeading() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="text-center mb-10"
    >
      <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#A855F7] mb-3">
        <Code2 className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />
        <span>MY PROJECTS</span>
      </div>

      <h2
        className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight leading-[1.08] mb-3.5"
        style={{ fontSize: "clamp(2.2rem, 4.8vw, 3.6rem)" }}
      >
        <span className="text-[#F8FAFC]">Featured </span>
        <span
          className="bg-gradient-to-r from-[#F8FAFC] via-[#C084FC] to-[#9333EA] bg-clip-text text-transparent"
          style={{ filter: "drop-shadow(0 0 20px rgba(147, 51, 234, 0.45))" }}
        >
          Projects
        </span>
      </h2>

      <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto leading-relaxed">
        A collection of real-world projects in Artificial Intelligence, Machine
        Learning, and full-stack development.
      </p>
    </motion.div>
  );
}
