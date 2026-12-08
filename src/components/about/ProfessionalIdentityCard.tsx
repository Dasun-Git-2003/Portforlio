"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { GraduationCap, Code2, BrainCircuit, Lightbulb } from "lucide-react";
import type { IdentityCardItem, IdentityIconName } from "@/data/about";

interface ProfessionalIdentityCardProps {
  item: IdentityCardItem;
  index: number;
}

const ICON_MAP: Record<
  IdentityIconName,
  React.ComponentType<{ className?: string }>
> = {
  GraduationCap,
  Code2,
  BrainCircuit,
  Lightbulb,
};

export default function ProfessionalIdentityCard({
  item,
  index,
}: ProfessionalIdentityCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    mouseX.set(nx - 0.5);
    mouseY.set(ny - 0.5);
    setSpot({ x: nx * 100, y: ny * 100, active: true });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSpot((s) => ({ ...s, active: false }));
  };

  const Icon = ICON_MAP[item.icon];

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{
        duration: 0.45,
        delay: 0.14 + index * 0.08,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={prefersReducedMotion ? undefined : { y: -5 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative h-full rounded-[15px] p-[1.25px] group transition-all duration-300 will-change-transform"
      >
        {/* Thin Purple-to-Blue Gradient Border */}
        <div
          className="absolute inset-0 rounded-[15px] opacity-75 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(155deg, rgba(168, 85, 247, 0.68) 0%, rgba(139, 92, 246, 0.28) 52%, rgba(56, 189, 248, 0.68) 100%)",
          }}
        />

        {/* Center-Aligned Glassmorphism Card (14px Radius, 36px Icon) */}
        <div
          className="relative h-full rounded-[14px] px-3 py-4 flex flex-col items-center justify-center text-center gap-2 backdrop-blur-xl overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_0_28px_rgba(147,51,234,0.36),0_0_18px_rgba(56,189,248,0.22)]"
          style={{
            background:
              "linear-gradient(160deg, rgba(15, 23, 42, 0.78) 0%, rgba(11, 16, 36, 0.88) 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.07), inset 0 -10px 22px rgba(147, 51, 234, 0.09)",
          }}
        >
          {/* Mouse-Following Radial Glow */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(140px circle at ${spot.x}% ${spot.y}%, rgba(168, 85, 247, 0.22), rgba(56, 189, 248, 0.1) 50%, transparent 76%)`,
            }}
            aria-hidden="true"
          />

          {/* Large 36px Purple Gradient Icon at Top */}
          <div
            className="relative z-10 mb-0.5 transition-transform duration-300 group-hover:scale-110 group-hover:-translate-y-0.5"
            style={{
              filter:
                "drop-shadow(0 0 11px rgba(168, 85, 247, 0.78)) drop-shadow(0 0 4px rgba(56, 189, 248, 0.34))",
            }}
          >
            <Icon className="w-9 h-9 text-[#C084FC] group-hover:text-[#38BDF8] transition-colors duration-300 stroke-[1.75]" />
          </div>

          {/* Bold White Title */}
          <h3 className="relative z-10 font-[family-name:var(--font-outfit)] text-[14.5px] sm:text-[15.5px] font-bold text-[#F8FAFC] leading-tight tracking-tight">
            {item.title}
          </h3>

          {/* Smaller Muted Subtitle */}
          <p className="relative z-10 font-[family-name:var(--font-outfit)] text-[12px] sm:text-[12.5px] text-[#94A3B8] leading-snug">
            {item.subtitle}
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
}
