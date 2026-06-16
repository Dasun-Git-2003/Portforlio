"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AvatarAI() {
  return (
    <div className="relative w-80 h-80 md:w-[420px] md:h-[420px] mx-auto flex items-center justify-center select-none">

      {/* Outer slow-spinning dashed ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute w-full h-full rounded-full"
        style={{ border: "2px dashed rgba(139,92,246,0.25)" }}
      />

      {/* Counter-rotating orbit with glowing dots */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
        className="absolute w-[88%] h-[88%] rounded-full"
        style={{ border: "1px solid rgba(6,182,212,0.18)" }}
      >
        {/* Cyan dot — top */}
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full"
          style={{
            background: "#22d3ee",
            boxShadow: "0 0 10px 3px rgba(34,211,238,0.6)",
          }}
        />
        {/* Purple dot — bottom */}
        <div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-2.5 h-2.5 rounded-full"
          style={{
            background: "#a78bfa",
            boxShadow: "0 0 10px 3px rgba(167,139,250,0.6)",
          }}
        />
      </motion.div>

      {/* Second orbit (slower, opposite) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute w-[76%] h-[76%] rounded-full"
        style={{ border: "1px solid rgba(59,130,246,0.15)" }}
      >
        {/* Blue dot — right */}
        <div
          className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-2 h-2 rounded-full"
          style={{
            background: "#3b82f6",
            boxShadow: "0 0 8px 2px rgba(59,130,246,0.6)",
          }}
        />
      </motion.div>

      {/* Animated glow aura behind the photo */}
      <motion.div
        animate={{
          scale: [1, 1.08, 1],
          opacity: [0.55, 0.8, 0.55],
        }}
        transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute w-[62%] h-[62%] rounded-full blur-2xl"
        style={{
          background:
            "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #22d3ee, #3b82f6)",
          opacity: 0.5,
        }}
      />

      {/* Gradient spinning border ring (behind photo) */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
        className="absolute w-[71%] h-[71%] rounded-full p-[3px]"
        style={{
          background:
            "conic-gradient(from 0deg, #3b82f6, #8b5cf6, #22d3ee, #a78bfa, #3b82f6)",
        }}
      >
        <div className="w-full h-full rounded-full bg-slate-950" />
      </motion.div>

      {/* Photo container */}
      <div
        className="absolute w-[68%] h-[68%] rounded-full overflow-hidden z-10"
        style={{
          boxShadow:
            "0 0 0 3px rgba(139,92,246,0.7), 0 12px 48px rgba(59,130,246,0.35), 0 0 80px rgba(139,92,246,0.15)",
        }}
      >
        <Image
          src="/dasun.png"
          alt="Dasun Dilshan Weerarathna"
          fill
          className="object-cover object-top"
          priority
          sizes="(max-width: 768px) 220px, 286px"
        />
      </div>

      {/* Floating tech label badges */}
      {[
        { label: "AI/ML", angle: -45, distance: "52%" },
        { label: "Python", angle: 135, distance: "52%" },
        { label: "Data Science", angle: 225, distance: "52%" },
        { label: "React", angle: 45, distance: "52%" },
      ].map(({ label, angle }) => {
        const rad = (angle * Math.PI) / 180;
        const r = 52; // % from center
        const x = 50 + r * Math.cos(rad);
        const y = 50 + r * Math.sin(rad);
        return (
          <motion.div
            key={label}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="absolute z-20 px-2 py-0.5 rounded-full text-[9px] font-bold tracking-widest uppercase whitespace-nowrap glass-panel"
            style={{
              left: `${x}%`,
              top: `${y}%`,
              transform: "translate(-50%, -50%)",
              background: "rgba(10,6,22,0.75)",
              border: "1px solid rgba(139,92,246,0.4)",
              color: "#a78bfa",
              backdropFilter: "blur(8px)",
            }}
          >
            {label}
          </motion.div>
        );
      })}
    </div>
  );
}
