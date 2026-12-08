"use client";

import {
  motion,
  MotionValue,
  useReducedMotion,
  useTransform,
} from "framer-motion";
import WorkspaceBackground from "./WorkspaceBackground";
import AcademicStatusCard from "./AcademicStatusCard";

interface DeveloperPortraitProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

/**
 * Composes Layer 1 (WorkspaceBackground) behind Layer 3 (Transparent Developer
 * Portrait with laptop, plant, books, chair, and desk) with the elevated
 * AcademicStatusCard positioned higher above the portrait.
 */
export default function DeveloperPortrait({
  mouseX,
  mouseY,
}: DeveloperPortraitProps) {
  const prefersReducedMotion = useReducedMotion();

  // Gentle mouse-responsive parallax depth
  const portraitX = useTransform(mouseX, [-0.5, 0.5], [-8, 8]);
  const portraitY = useTransform(mouseY, [-0.5, 0.5], [-5, 5]);

  return (
    <motion.div
      initial={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }
      }
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full h-full max-w-[780px] mx-auto lg:ml-auto lg:mr-0 flex flex-col items-center justify-between"
    >
      {/* Layer 1: Subtle Blurred Futuristic Developer Workspace Behind Portrait */}
      <WorkspaceBackground mouseX={mouseX} mouseY={mouseY} />

      {/* Elevated Current Status HUD Card — Positioned Higher Above Portrait */}
      <div className="relative z-20 w-full flex justify-center lg:justify-center pt-0 lg:-mt-4 mb-8 sm:mb-10 lg:mb-12">
        <AcademicStatusCard />
      </div>

      {/* Layer 3: Single Foreground Developer Portrait Asset (Preserving All Elements) */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { x: portraitX, y: portraitY }
        }
        className="relative z-[3] w-full will-change-transform mt-auto"
      >
        <div
          className="relative w-full"
          style={{
            WebkitMaskImage:
              "linear-gradient(to right, transparent 0%, black 4.5%, black 98.5%, transparent 100%)",
            maskImage:
              "linear-gradient(to right, transparent 0%, black 4.5%, black 98.5%, transparent 100%)",
          }}
        >
          <picture className="block w-full">
            <source srcSet="/dasun-portrait-desk.webp" type="image/webp" />
            <img
              src="/dasun-portrait-desk.png"
              alt="Dasun Dilshan sitting at his developer desk in a black hoodie with smartwatch, ergonomic chair, gaming laptop, desk plant, and Machine Learning, Computer Vision, and Generative AI books"
              width={1024}
              height={682}
              loading="lazy"
              decoding="async"
              className="w-full h-auto block object-contain select-none"
              style={{
                filter:
                  "drop-shadow(0 18px 34px rgba(5, 8, 22, 0.78)) drop-shadow(0 0 26px rgba(147, 51, 234, 0.2))",
              }}
            />
          </picture>

          {/* Subtle Bottom Desk Surface Blend into Section Floor */}
          <div
            className="absolute inset-x-0 bottom-0 h-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, #050816 0%, rgba(5, 8, 22, 0.55) 45%, transparent 100%)",
            }}
            aria-hidden="true"
          />

          {/* Subtle Left Desk Edge Blend into Dark Navy Column */}
          <div
            className="absolute inset-y-0 left-0 w-10 pointer-events-none"
            style={{
              background:
                "linear-gradient(to right, rgba(5, 8, 22, 0.65) 0%, transparent 100%)",
            }}
            aria-hidden="true"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
