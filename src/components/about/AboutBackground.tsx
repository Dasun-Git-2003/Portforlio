"use client";

import { motion, useReducedMotion } from "framer-motion";

const ABOUT_PARTICLES = [
  { x: "5%", y: "22%", size: 2.2, color: "#9333EA", delay: 0.2, duration: 5.8 },
  { x: "18%", y: "78%", size: 2, color: "#38BDF8", delay: 1.1, duration: 6.4 },
  { x: "44%", y: "14%", size: 2.4, color: "#A855F7", delay: 0.6, duration: 5.2 },
  { x: "50%", y: "86%", size: 2, color: "#38BDF8", delay: 1.9, duration: 6.1 },
  { x: "88%", y: "16%", size: 2.2, color: "#A855F7", delay: 0.5, duration: 5.5 },
  { x: "94%", y: "66%", size: 2, color: "#2563EB", delay: 1.4, duration: 6.0 },
];

export default function AboutBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="absolute inset-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Primary Deep Navy Background (#050816 -> #0B1024) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 72% 75% at 70% 50%, #0B1024 0%, #050816 64%, #040611 100%)",
        }}
      />

      {/* Purple & Electric Blue Ambient Radial Lighting */}
      <div
        className="absolute -top-24 left-[36%] w-[460px] h-[460px] rounded-full blur-[110px] opacity-30"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.52) 0%, rgba(168, 85, 247, 0.16) 50%, transparent 74%)",
        }}
      />
      <div
        className="absolute -bottom-28 -left-20 w-[440px] h-[440px] rounded-full blur-[110px] opacity-28"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.5) 0%, rgba(37, 99, 235, 0.24) 52%, transparent 76%)",
        }}
      />
      <div
        className="absolute top-[18%] right-[6%] w-[440px] h-[440px] rounded-full blur-[120px] opacity-26"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(147, 51, 234, 0.28) 52%, transparent 76%)",
        }}
      />

      {/* Upper-Left & Upper-Right Dotted Grid Patterns */}
      <div
        className="absolute top-6 left-4 sm:left-8 w-44 h-40 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(rgba(139, 92, 246, 0.72) 1.25px, transparent 1.25px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-gradient(circle at top left, black 25%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle at top left, black 25%, transparent 78%)",
        }}
      />
      <div
        className="absolute top-6 right-4 sm:right-8 w-36 h-32 opacity-35"
        style={{
          backgroundImage:
            "radial-gradient(rgba(56, 189, 248, 0.65) 1.25px, transparent 1.25px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-gradient(circle at top right, black 25%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle at top right, black 25%, transparent 78%)",
        }}
      />

      {/* Bottom-Left Neon Light Streaks (No breaking circle) */}
      <svg
        viewBox="0 0 1440 820"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-70"
      >
        <defs>
          <linearGradient id="neonStreakBL" x1="0" y1="690" x2="360" y2="820" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.95" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.65" />
            <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Bottom-left diagonal neon light streaks */}
        <path
          d="M -20 688 L 315 836"
          stroke="url(#neonStreakBL)"
          strokeWidth="2.4"
        />
        <path
          d="M -20 714 L 260 840"
          stroke="url(#neonStreakBL)"
          strokeWidth="1.1"
          opacity="0.45"
        />
      </svg>

      {/* Soft Floating Particles */}
      {ABOUT_PARTICLES.map((p, idx) => (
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
              ? { opacity: 0.4 }
              : { y: [0, -12, 0], opacity: [0.22, 0.8, 0.22] }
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

      {/* Dark Edge Vignette & Smooth Section Transitions */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 88% at 50% 50%, transparent 55%, rgba(5, 8, 22, 0.72) 100%)",
        }}
      />
      <div
        className="absolute top-0 inset-x-0 h-16"
        style={{
          background:
            "linear-gradient(to bottom, #05020c 0%, rgba(5, 8, 22, 0) 100%)",
        }}
      />
      <div
        className="absolute bottom-0 inset-x-0 h-16"
        style={{
          background:
            "linear-gradient(to top, #080B16 0%, rgba(5, 8, 22, 0) 100%)",
        }}
      />
    </div>
  );
}
