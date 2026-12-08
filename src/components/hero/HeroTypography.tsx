"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";

interface HeroTypographyProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export default function HeroTypography({
  mouseX,
  mouseY,
}: HeroTypographyProps) {
  const prefersReducedMotion = useReducedMotion();

  // Deep background parallax layer (moves opposite to foreground portrait for 3D depth)
  const shiftX = useTransform(mouseX, [-0.5, 0.5], [18, -18]);
  const shiftY = useTransform(mouseY, [-0.5, 0.5], [10, -10]);

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x: shiftX, y: shiftY }}
      className="relative lg:absolute lg:inset-x-0 lg:top-1 xl:top-2 z-10 flex flex-col items-center pointer-events-none select-none will-change-transform"
    >
      <div className="w-[94vw] max-w-[1240px] mx-auto px-1">
        {/* Introductory label aligned above the first letter */}
        <motion.p
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="text-sm sm:text-xl md:text-2xl font-medium text-[#CBD5E1] tracking-wide mb-1 sm:mb-1.5 pl-2 sm:pl-6 md:pl-10"
        >
          Hello, I&rsquo;m
        </motion.p>

        {/* Line 1: Solid metallic white-silver DASUN */}
        <motion.h1
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 28, letterSpacing: "0.14em" }
          }
          animate={{ opacity: 1, y: 0, letterSpacing: "0.03em" }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="font-[family-name:var(--font-display)] text-center font-black uppercase leading-[0.88] bg-gradient-to-b from-[#FFFFFF] via-[#F8FAFC] to-[#DDD6FE] bg-clip-text text-transparent whitespace-nowrap"
          style={{
            fontSize: "clamp(3.3rem, 12.6vw, 10.6rem)",
            filter:
              "drop-shadow(0 8px 32px rgba(124, 58, 237, 0.38)) drop-shadow(0 0 18px rgba(56, 189, 248, 0.16))",
          }}
        >
          DASUN
        </motion.h1>

        {/* Line 2: Glowing purple-outlined transparent DILSHAN */}
        <motion.div
          aria-hidden="true"
          initial={
            prefersReducedMotion
              ? { opacity: 1 }
              : { opacity: 0, y: 34, letterSpacing: "0.16em" }
          }
          animate={{ opacity: 1, y: 0, letterSpacing: "0.04em" }}
          transition={{ duration: 0.95, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="font-[family-name:var(--font-display)] text-center font-black uppercase leading-[0.94] mt-1 sm:mt-2 whitespace-nowrap"
          style={{
            fontSize: "clamp(2.55rem, 9.75vw, 8.2rem)",
            color: "transparent",
            WebkitTextStroke: "2px rgba(147, 51, 234, 0.85)",
            filter:
              "drop-shadow(0 0 22px rgba(147, 51, 234, 0.55)) drop-shadow(0 0 8px rgba(56, 189, 248, 0.22))",
          }}
        >
          DILSHAN
        </motion.div>
      </div>
    </motion.div>
  );
}
