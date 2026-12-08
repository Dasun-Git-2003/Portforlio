"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
  const prefersReducedMotion = useReducedMotion();

  const handleScrollDown = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById("about");
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <motion.a
      href="#about"
      onClick={handleScrollDown}
      aria-label="Scroll to About section"
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="hidden sm:inline-flex flex-col items-center gap-1.5 group clickable"
    >
      <span className="text-[9px] font-mono uppercase tracking-[0.24em] text-[#94A3B8] group-hover:text-[#38BDF8] transition-colors">
        Scroll
      </span>
      <div
        className="w-5 h-8 rounded-full flex items-start justify-center p-1"
        style={{
          border: "1px solid rgba(139, 92, 246, 0.45)",
          background: "rgba(8, 11, 22, 0.55)",
        }}
      >
        <motion.span
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [0, 12, 0], opacity: [1, 0.35, 1] }
          }
          transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-2 rounded-full bg-gradient-to-b from-[#38BDF8] to-[#9333EA]"
        />
      </div>
      <motion.span
        animate={prefersReducedMotion ? undefined : { y: [0, 3, 0] }}
        transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown className="w-3.5 h-3.5 text-[#94A3B8] group-hover:text-[#38BDF8] transition-colors" />
      </motion.span>
    </motion.a>
  );
}
