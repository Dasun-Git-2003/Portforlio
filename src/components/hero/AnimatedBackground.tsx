"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";

interface AnimatedBackgroundProps {
  cursorX: MotionValue<number>;
  cursorY: MotionValue<number>;
}

// Deterministic floating particle positions (SSR-safe)
const PARTICLES = [
  { x: "8%", y: "22%", size: 2.5, color: "#38BDF8", delay: 0.2, duration: 5.2 },
  { x: "18%", y: "68%", size: 2, color: "#9333EA", delay: 1.1, duration: 6.4 },
  { x: "27%", y: "34%", size: 3, color: "#7C3AED", delay: 0.6, duration: 4.8 },
  { x: "36%", y: "18%", size: 2, color: "#38BDF8", delay: 2.0, duration: 5.9 },
  { x: "64%", y: "20%", size: 2.5, color: "#9333EA", delay: 0.8, duration: 5.5 },
  { x: "74%", y: "32%", size: 2, color: "#38BDF8", delay: 1.7, duration: 6.1 },
  { x: "82%", y: "66%", size: 3, color: "#7C3AED", delay: 0.4, duration: 4.9 },
  { x: "91%", y: "26%", size: 2, color: "#38BDF8", delay: 2.3, duration: 5.6 },
  { x: "14%", y: "48%", size: 1.8, color: "#A855F7", delay: 1.4, duration: 6.8 },
  { x: "87%", y: "46%", size: 2.2, color: "#38BDF8", delay: 0.9, duration: 5.3 },
  { x: "45%", y: "86%", size: 2, color: "#9333EA", delay: 1.9, duration: 6.2 },
  { x: "56%", y: "14%", size: 2.2, color: "#38BDF8", delay: 0.3, duration: 5.0 },
];

export default function AnimatedBackground({
  cursorX,
  cursorY,
}: AnimatedBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();

  const glowX = useTransform(cursorX, (v) => `${v}%`);
  const glowY = useTransform(cursorY, (v) => `${v}%`);

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Primary Dark Navy Gradient Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 65% at 50% 42%, #10152A 0%, #080B16 68%, #05070F 100%)",
        }}
      />

      {/* Center Purple & Neon Blue Atmospheric Stage Glow Behind Portrait */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 440px at 50% 56%, rgba(124, 58, 237, 0.3) 0%, rgba(147, 51, 234, 0.14) 38%, transparent 72%)",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle 340px at 36% 58%, rgba(56, 189, 248, 0.14) 0%, transparent 65%), radial-gradient(circle 340px at 66% 54%, rgba(147, 51, 234, 0.2) 0%, transparent 65%)",
        }}
      />

      {/* Cursor-Following Subtle Ambient Glow */}
      {!prefersReducedMotion && (
        <motion.div
          className="absolute -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-[120px] opacity-30 will-change-transform"
          style={{
            left: glowX,
            top: glowY,
            background:
              "radial-gradient(circle, rgba(147, 51, 234, 0.42) 0%, rgba(56, 189, 248, 0.18) 45%, transparent 72%)",
          }}
        />
      )}

      {/* Subtle Futuristic Grid Overlay */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(139, 92, 246, 0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(56, 189, 248, 0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, black 20%, transparent 80%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 45%, black 20%, transparent 80%)",
        }}
      />

      {/* Upper Left & Right Futuristic Dot Matrix Accents */}
      <div
        className="absolute top-24 left-3 sm:left-8 w-40 h-32 opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139, 92, 246, 0.7) 1.3px, transparent 1.3px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-gradient(circle at left center, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle at left center, black 30%, transparent 78%)",
        }}
      />
      <div
        className="absolute top-24 right-3 sm:right-8 w-40 h-32 opacity-55"
        style={{
          backgroundImage:
            "radial-gradient(rgba(56, 189, 248, 0.65) 1.3px, transparent 1.3px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-gradient(circle at right center, black 30%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle at right center, black 30%, transparent 78%)",
        }}
      />

      {/* Small Glowing Floating Particles */}
      {PARTICLES.map((p, idx) => (
        <motion.span
          key={idx}
          className="absolute rounded-full will-change-transform"
          style={{
            left: p.x,
            top: p.y,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 10px 2px ${p.color}`,
          }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.45 }
              : {
                  y: [0, -14, 0],
                  opacity: [0.22, 0.85, 0.22],
                  scale: [0.9, 1.25, 0.9],
                }
          }
          transition={
            prefersReducedMotion
              ? undefined
              : {
                  duration: p.duration,
                  delay: p.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}

      {/* Abstract Diagonal Light Streaks Near Bottom Corners */}
      <div className="absolute bottom-0 right-0 w-[460px] h-[200px] overflow-hidden">
        <div
          className="absolute -bottom-16 -right-14 w-[520px] h-28 -rotate-[19deg]"
          style={{
            background:
              "linear-gradient(90deg, rgba(147,51,234,0) 0%, rgba(124,58,237,0.28) 38%, rgba(56,189,248,0.52) 100%)",
            borderTop: "1.5px solid rgba(56, 189, 248, 0.72)",
            boxShadow:
              "0 -4px 32px rgba(56, 189, 248, 0.35), 0 -2px 24px rgba(147, 51, 234, 0.35)",
          }}
        />
        <div
          className="absolute bottom-10 -right-8 w-[340px] h-[1px] -rotate-[19deg] opacity-60"
          style={{
            background:
              "linear-gradient(90deg, transparent, rgba(147, 51, 234, 0.9), rgba(56, 189, 248, 0.9))",
          }}
        />
      </div>

      <div className="absolute bottom-0 left-0 w-[340px] h-[160px] overflow-hidden opacity-55">
        <div
          className="absolute -bottom-20 -left-16 w-[380px] h-20 rotate-[16deg]"
          style={{
            background:
              "linear-gradient(270deg, rgba(147,51,234,0) 0%, rgba(147,51,234,0.24) 65%, rgba(124,58,237,0.4) 100%)",
            borderTop: "1px solid rgba(147, 51, 234, 0.45)",
          }}
        />
      </div>

      {/* Subtle SVG Film Noise Texture */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.03] mix-blend-overlay"
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id="heroNoise">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.85"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#heroNoise)" />
      </svg>
    </div>
  );
}
