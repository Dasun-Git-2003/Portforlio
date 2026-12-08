"use client";

import { motion, useReducedMotion } from "framer-motion";

const BAR_HEIGHTS = [
  24, 38, 66, 32, 84, 50, 96, 42, 72, 28, 60, 88, 44, 78, 34, 58, 90, 46, 68, 36, 52, 30,
];

export default function FloatingTechPanel() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.9, y: 12 }
      }
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.65, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="pointer-events-none select-none"
      style={{ perspective: 700 }}
      aria-hidden="true"
    >
      <motion.div
        animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut" }}
        className="rounded-xl p-[1.25px] will-change-transform"
        style={{
          transform: "rotateY(-10deg) rotateX(4deg)",
          background:
            "linear-gradient(135deg, rgba(168, 85, 247, 0.72) 0%, rgba(139, 92, 246, 0.25) 50%, rgba(56, 189, 248, 0.78) 100%)",
          boxShadow:
            "0 10px 32px rgba(5, 8, 22, 0.7), 0 0 24px rgba(147, 51, 234, 0.28)",
        }}
      >
        <div
          className="rounded-[11px] px-3.5 py-2.5 sm:px-4 sm:py-3 backdrop-blur-md w-[162px] sm:w-[190px]"
          style={{
            background:
              "linear-gradient(145deg, rgba(15, 23, 42, 0.68) 0%, rgba(11, 16, 36, 0.76) 100%)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
          }}
        >
          {/* AI · ML · GenAI Label */}
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="text-[10.5px] sm:text-[11.5px] font-semibold tracking-wider text-[#F8FAFC] flex items-center gap-1.5">
              <span>AI</span>
              <span className="w-1 h-1 rounded-full bg-[#38BDF8]" />
              <span>ML</span>
              <span className="w-1 h-1 rounded-full bg-[#A855F7]" />
              <span className="text-[#CBD5E1]">GenAI</span>
            </div>
            <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] shadow-[0_0_8px_#38BDF8]" />
          </div>

          {/* Animated Decorative Spectrum Bars */}
          <div className="h-7 flex items-end justify-between gap-[2.5px]">
            {BAR_HEIGHTS.map((height, idx) => {
              const isBlue = idx % 3 === 0;
              return (
                <motion.span
                  key={idx}
                  className="w-[2.5px] rounded-full origin-bottom will-change-transform"
                  style={{
                    height: `${height}%`,
                    background: isBlue
                      ? "linear-gradient(to top, #2563EB, #38BDF8)"
                      : "linear-gradient(to top, #9333EA, #C084FC)",
                    boxShadow: isBlue
                      ? "0 0 6px rgba(56, 189, 248, 0.55)"
                      : "0 0 6px rgba(147, 51, 234, 0.55)",
                  }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { scaleY: [0.5, 1, 0.4, 0.88, 0.5] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 2.2 + (idx % 5) * 0.32,
                          delay: idx * 0.06,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }
                  }
                />
              );
            })}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
