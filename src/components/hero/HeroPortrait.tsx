"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";
import OrbitalRing from "./OrbitalRing";

interface HeroPortraitProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

export default function HeroPortrait({ mouseX, mouseY }: HeroPortraitProps) {
  const prefersReducedMotion = useReducedMotion();

  // Foreground 3D parallax (moves slightly with cursor + subtle 3D tilt)
  const shiftX = useTransform(mouseX, [-0.5, 0.5], [-14, 14]);
  const shiftY = useTransform(mouseY, [-0.5, 0.5], [-8, 8]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-4.5, 4.5]);
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [3, -3]);

  return (
    <div
      className="relative lg:absolute lg:inset-x-0 lg:bottom-0 z-20 flex justify-center items-end pointer-events-none select-none -mt-12 sm:-mt-20 lg:mt-0"
      style={{ perspective: 1200 }}
    >
      {/* Glowing Orbital Ring Behind Torso */}
      <OrbitalRing mouseX={mouseX} mouseY={mouseY} />

      {/* Central Foreground 3D Portrait Cutout */}
      <motion.div
        initial={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 0, y: 36, scale: 0.94 }
        }
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        style={
          prefersReducedMotion
            ? undefined
            : {
                x: shiftX,
                y: shiftY,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className="relative z-10 w-[300px] sm:w-[390px] md:w-[440px] lg:w-[480px] xl:w-[530px] flex justify-center items-end will-change-transform"
      >
        <picture className="w-full flex justify-center items-end">
          <source srcSet="/dasun-hero.webp" type="image/webp" />
          <img
            src="/dasun-hero.png"
            alt="Dasun Dilshan — AI and Machine Learning Engineer"
            width={833}
            height={1024}
            fetchPriority="high"
            decoding="async"
            className="w-full h-auto max-h-[440px] sm:max-h-[540px] lg:max-h-[78vh] xl:max-h-[82vh] object-contain object-bottom"
            style={{
              filter:
                "drop-shadow(-8px 0 24px rgba(56, 189, 248, 0.28)) drop-shadow(8px 0 26px rgba(147, 51, 234, 0.34)) drop-shadow(0 18px 36px rgba(0, 0, 0, 0.72))",
              maskImage:
                "linear-gradient(to bottom, black 89%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, black 89%, transparent 100%)",
            }}
          />
        </picture>
      </motion.div>
    </div>
  );
}
