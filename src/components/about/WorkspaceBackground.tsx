"use client";

import { motion, MotionValue, useReducedMotion, useTransform } from "framer-motion";

interface WorkspaceBackgroundProps {
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

const LEFT_MONITOR_CODE = [
  { w: "42%", color: "#A855F7", indent: 0 },
  { w: "68%", color: "#38BDF8", indent: 12 },
  { w: "54%", color: "#94A3B8", indent: 12 },
  { w: "74%", color: "#60A5FA", indent: 22 },
  { w: "48%", color: "#C084FC", indent: 22 },
  { w: "62%", color: "#38BDF8", indent: 12 },
  { w: "36%", color: "#A855F7", indent: 0 },
  { w: "70%", color: "#38BDF8", indent: 12 },
  { w: "58%", color: "#CBD5E1", indent: 22 },
  { w: "44%", color: "#C084FC", indent: 12 },
];

const RIGHT_MONITOR_CODE = [
  { w: "56%", color: "#38BDF8", indent: 0 },
  { w: "72%", color: "#C084FC", indent: 10 },
  { w: "48%", color: "#94A3B8", indent: 10 },
  { w: "66%", color: "#38BDF8", indent: 18 },
  { w: "40%", color: "#A855F7", indent: 10 },
  { w: "62%", color: "#60A5FA", indent: 0 },
  { w: "52%", color: "#C084FC", indent: 10 },
];

/**
 * Layer 1: Subtle blurred futuristic developer workstation studio backdrop
 * positioned strictly behind the transparent DeveloperPortrait cutout.
 * Contains blurred code monitors, LED ambient strips, orbital glow, and
 * subtle architectural depth — zero duplicated foreground objects.
 */
export default function WorkspaceBackground({
  mouseX,
  mouseY,
}: WorkspaceBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();

  const bgShiftX = useTransform(mouseX, [-0.5, 0.5], [10, -10]);
  const bgShiftY = useTransform(mouseY, [-0.5, 0.5], [6, -6]);

  return (
    <motion.div
      style={prefersReducedMotion ? undefined : { x: bgShiftX, y: bgShiftY }}
      className="absolute inset-0 z-[1] pointer-events-none select-none overflow-hidden will-change-transform"
      aria-hidden="true"
    >
      {/* Subtle Futuristic Tech Grid Behind Studio Workspace */}
      <div
        className="absolute inset-x-0 top-[8%] bottom-[12%] opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(139, 92, 246, 0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(56, 189, 248, 0.14) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "radial-gradient(ellipse 72% 68% at 56% 54%, black 15%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 68% at 56% 54%, black 15%, transparent 78%)",
        }}
      />

      {/* Architectural Dark Studio Wall Vertical LED Accent Bars */}
      <div
        className="hidden sm:block absolute top-[12%] right-[3%] w-[3px] h-[54%] rounded-full opacity-55 blur-[1.5px]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, #9333EA 28%, #38BDF8 72%, transparent 100%)",
          boxShadow: "0 0 22px 4px rgba(147, 51, 234, 0.45)",
        }}
      />
      <div
        className="hidden sm:block absolute top-[18%] left-[12%] w-[2px] h-[46%] rounded-full opacity-35 blur-[2px]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, #2563EB 35%, #A855F7 75%, transparent 100%)",
        }}
      />

      {/* Glowing Purple & Electric Blue Orbital Aura Ring Behind Head/Shoulders */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { scale: [1, 1.03, 1], opacity: [0.42, 0.58, 0.42] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 8.5, repeat: Infinity, ease: "easeInOut" }
        }
        className="absolute top-[16%] left-[22%] w-[290px] h-[290px] sm:w-[370px] sm:h-[370px] rounded-full will-change-transform"
        style={{
          border: "1.5px solid rgba(168, 85, 247, 0.34)",
          boxShadow:
            "0 0 42px rgba(147, 51, 234, 0.32), inset 0 0 36px rgba(56, 189, 248, 0.16)",
          maskImage:
            "radial-gradient(circle, black 55%, transparent 100%)",
        }}
      />

      {/* Rich Purple Studio Backlight Behind Portrait */}
      <div
        className="absolute top-[14%] left-[18%] right-[10%] bottom-[16%] rounded-full blur-[90px] opacity-55"
        style={{
          background:
            "radial-gradient(circle at 52% 48%, rgba(147, 51, 234, 0.54) 0%, rgba(37, 99, 235, 0.3) 48%, transparent 76%)",
        }}
      />

      {/* Blurred Left Wide Developer Code Monitor (Depth-of-Field Bokeh) */}
      <div
        className="hidden sm:block absolute top-[30%] left-[2%] w-[48%] max-w-[285px] aspect-[16/10] rounded-xl overflow-hidden blur-[2.5px] opacity-65"
        style={{
          transform: "perspective(700px) rotateY(10deg)",
          background:
            "linear-gradient(155deg, rgba(15, 23, 42, 0.92) 0%, rgba(8, 13, 30, 0.96) 100%)",
          border: "1.5px solid rgba(56, 189, 248, 0.32)",
          boxShadow:
            "0 0 40px rgba(37, 99, 235, 0.34), inset 0 0 24px rgba(56, 189, 248, 0.14)",
        }}
      >
        {/* Top Editor Chrome */}
        <div className="flex items-center gap-1.5 px-3 py-2 border-b border-white/[0.06] bg-white/[0.02]">
          <span className="w-2 h-2 rounded-full bg-[#A855F7]/70" />
          <span className="w-2 h-2 rounded-full bg-[#38BDF8]/70" />
          <span className="w-2 h-2 rounded-full bg-[#2563EB]/70" />
          <span className="ml-2 h-1.5 w-16 rounded-full bg-[#94A3B8]/30" />
        </div>
        {/* Glowing Code Lines */}
        <div className="p-3.5 space-y-2">
          {LEFT_MONITOR_CODE.map((line, idx) => (
            <div
              key={idx}
              className="h-1.5 rounded-full"
              style={{
                width: line.w,
                marginLeft: `${line.indent}px`,
                backgroundColor: line.color,
                opacity: 0.72,
                boxShadow: `0 0 8px ${line.color}`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Blurred Right Secondary Code/Terminal Monitor */}
      <div
        className="hidden md:block absolute top-[36%] right-[1%] w-[36%] max-w-[220px] aspect-[16/10] rounded-xl overflow-hidden blur-[3.2px] opacity-55"
        style={{
          transform: "perspective(700px) rotateY(-12deg)",
          background:
            "linear-gradient(155deg, rgba(15, 23, 42, 0.9) 0%, rgba(11, 16, 36, 0.95) 100%)",
          border: "1.5px solid rgba(168, 85, 247, 0.3)",
          boxShadow:
            "0 0 36px rgba(147, 51, 234, 0.3), inset 0 0 22px rgba(147, 51, 234, 0.14)",
        }}
      >
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 border-b border-white/[0.06]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C084FC]/70" />
          <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8]/70" />
          <span className="ml-1.5 h-1.5 w-12 rounded-full bg-[#94A3B8]/25" />
        </div>
        <div className="p-3 space-y-2">
          {RIGHT_MONITOR_CODE.map((line, idx) => (
            <div
              key={idx}
              className="h-1.5 rounded-full"
              style={{
                width: line.w,
                marginLeft: `${line.indent}px`,
                backgroundColor: line.color,
                opacity: 0.68,
                boxShadow: `0 0 8px ${line.color}`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Electric Blue & Purple Ambient Desk Wash Near Bottom Surface */}
      <div
        className="absolute bottom-[-6%] inset-x-4 h-28 rounded-full blur-[54px] opacity-55"
        style={{
          background:
            "radial-gradient(ellipse, rgba(56, 189, 248, 0.45) 0%, rgba(147, 51, 234, 0.35) 52%, transparent 78%)",
        }}
      />
    </motion.div>
  );
}
