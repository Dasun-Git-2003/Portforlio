"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";

interface OrbitalRingProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export default function OrbitalRing({ mouseX, mouseY }: OrbitalRingProps) {
  const prefersReducedMotion = useReducedMotion();

  const shiftX = useTransform(mouseX, [-0.5, 0.5], [12, -12]);
  const shiftY = useTransform(mouseY, [-0.5, 0.5], [8, -8]);

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x: shiftX, y: shiftY }}
      className="absolute bottom-4 sm:bottom-8 lg:bottom-10 left-1/2 -translate-x-1/2 pointer-events-none select-none flex items-center justify-center will-change-transform"
      aria-hidden="true"
    >
      {/* Ambient Radial Bloom Behind Portrait */}
      <div
        className="absolute w-[340px] h-[340px] sm:w-[460px] sm:h-[460px] lg:w-[520px] lg:h-[520px] rounded-full blur-[95px] opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.55) 0%, rgba(56, 189, 248, 0.25) 45%, transparent 72%)",
        }}
      />

      {/* Clean Static Glowing Halo Ring Behind Torso */}
      <div
        className="relative w-[290px] h-[290px] sm:w-[390px] sm:h-[390px] lg:w-[450px] lg:h-[450px] rounded-full"
        style={{
          border: "2px solid rgba(139, 92, 246, 0.72)",
          boxShadow:
            "0 0 60px rgba(124, 58, 237, 0.5), 0 0 110px rgba(56, 189, 248, 0.22), inset 0 0 54px rgba(147, 51, 234, 0.24)",
          background:
            "radial-gradient(circle, rgba(124, 58, 237, 0.14) 0%, rgba(16, 21, 42, 0.08) 60%, transparent 74%)",
        }}
      />
    </motion.div>
  );
}
