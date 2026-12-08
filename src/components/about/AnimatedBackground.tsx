"use client";

import { motion, useReducedMotion } from "framer-motion";

const AMBIENT_PARTICLES = [
  { x: "6%", y: "20%", size: 2.2, color: "#A855F7", delay: 0.2, duration: 5.8 },
  { x: "18%", y: "79%", size: 2.0, color: "#38BDF8", delay: 1.0, duration: 6.4 },
  { x: "43%", y: "14%", size: 2.4, color: "#C026D3", delay: 0.5, duration: 5.4 },
  { x: "49%", y: "88%", size: 2.0, color: "#38BDF8", delay: 1.7, duration: 6.0 },
  { x: "78%", y: "15%", size: 2.2, color: "#A855F7", delay: 0.4, duration: 5.6 },
  { x: "93%", y: "62%", size: 2.0, color: "#2563EB", delay: 1.3, duration: 6.2 },
];

export default function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="absolute inset-0 z-0 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      {/* Layer 0: Deep Dark Navy Base (#050816 -> #0B1024) */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 76% 78% at 72% 48%, #0B1024 0%, #050816 64%, #040611 100%)",
        }}
      />

      {/* Slowly Shifting Ambient Purple & Electric Blue Radial Gradients */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 18, -10, 0], y: [0, -14, 10, 0], opacity: [0.28, 0.36, 0.28] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 14, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute -top-24 left-[34%] w-[480px] h-[480px] rounded-full blur-[115px] opacity-30 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.55) 0%, rgba(192, 38, 211, 0.16) 50%, transparent 74%)",
        }}
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -14, 12, 0], y: [0, 12, -10, 0], opacity: [0.24, 0.34, 0.24] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 16, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute -bottom-28 -left-20 w-[460px] h-[460px] rounded-full blur-[115px] opacity-28 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(147, 51, 234, 0.52) 0%, rgba(37, 99, 235, 0.26) 52%, transparent 76%)",
        }}
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 12, -12, 0], opacity: [0.26, 0.36, 0.26] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 13, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute bottom-[-8%] right-[6%] w-[520px] h-[360px] rounded-full blur-[120px] opacity-30 will-change-transform"
        style={{
          background:
            "radial-gradient(ellipse, rgba(56, 189, 248, 0.34) 0%, rgba(37, 99, 235, 0.24) 48%, transparent 76%)",
        }}
      />

      {/* Top-Left Dotted Matrix Pattern */}
      <div
        className="absolute top-6 left-4 sm:left-8 w-44 h-40 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(rgba(168, 85, 247, 0.72) 1.25px, transparent 1.25px)",
          backgroundSize: "16px 16px",
          maskImage:
            "radial-gradient(circle at top left, black 25%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(circle at top left, black 25%, transparent 78%)",
        }}
      />

      {/* Subtle Partially Visible Moving Orbital Rings & Curved Bottom-Left Light Streaks */}
      <svg
        viewBox="0 0 1440 840"
        fill="none"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full opacity-75"
      >
        <defs>
          <linearGradient id="aboutOrbitalTop" x1="420" y1="0" x2="860" y2="300" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0" />
            <stop offset="52%" stopColor="#A855F7" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="aboutNeonStreakBL" x1="0" y1="690" x2="380" y2="840" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C026D3" stopOpacity="0.92" />
            <stop offset="48%" stopColor="#A855F7" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Subtle Top-Center Atmospheric Orbital Arc */}
        <motion.path
          d="M 430 -40 A 260 260 0 0 0 850 115"
          stroke="url(#aboutOrbitalTop)"
          strokeWidth="1.4"
          animate={prefersReducedMotion ? undefined : { opacity: [0.45, 0.75, 0.45] }}
          transition={
            prefersReducedMotion
              ? undefined
              : { duration: 9, repeat: Infinity, ease: "easeInOut" }
          }
        />

        {/* Curved Neon Light Streaks in Bottom-Left Corner */}
        <path
          d="M -24 686 Q 130 755 320 852"
          stroke="url(#aboutNeonStreakBL)"
          strokeWidth="2.4"
        />
        <path
          d="M -24 714 Q 105 772 256 854"
          stroke="url(#aboutNeonStreakBL)"
          strokeWidth="1.15"
          opacity="0.48"
        />
      </svg>

      {/* Subtle Floating Particles (Hidden on Small Mobile for Clean Performance) */}
      <div className="hidden sm:block">
        {AMBIENT_PARTICLES.map((p, idx) => (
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
                : { y: [0, -12, 0], opacity: [0.22, 0.82, 0.22] }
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
      </div>

      {/* Dark Vignette & Seamless Section Transitions */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 92% 88% at 50% 50%, transparent 56%, rgba(5, 8, 22, 0.74) 100%)",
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
