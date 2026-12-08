"use client";

import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { Rocket, BookOpen, Lightbulb } from "lucide-react";
import type { MotivationCardItem, MotivationIconName } from "@/data/about";

interface MotivationCardProps {
  item: MotivationCardItem;
  index: number;
}

const MOTIVATION_ICONS: Record<
  MotivationIconName,
  React.ComponentType<{ className?: string }>
> = {
  Rocket,
  BookOpen,
  Lightbulb,
};

export default function MotivationCard({ item, index }: MotivationCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 50, active: false });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 250, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 250, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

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

  const Icon = MOTIVATION_ICONS[item.icon];

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.45,
        delay: 0.22 + index * 0.09,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 900 }}
      className="h-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileHover={prefersReducedMotion ? undefined : { y: -4 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        style={
          prefersReducedMotion
            ? undefined
            : { rotateX, rotateY, transformStyle: "preserve-3d" }
        }
        className="relative h-full rounded-[14px] p-[1.25px] group transition-all duration-300 will-change-transform"
      >
        {/* Subtle Purple-to-Blue Border */}
        <div
          className="absolute inset-0 rounded-[14px] opacity-70 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background:
              "linear-gradient(140deg, rgba(168, 85, 247, 0.62) 0%, rgba(139, 92, 246, 0.26) 55%, rgba(56, 189, 248, 0.58) 100%)",
          }}
        />

        {/* Dark Translucent Surface */}
        <div
          className="relative h-full rounded-[13px] px-3.5 py-3.5 flex items-center gap-3 backdrop-blur-xl overflow-hidden transition-shadow duration-300 group-hover:shadow-[0_0_26px_rgba(147,51,234,0.3),0_0_16px_rgba(56,189,248,0.18)]"
          style={{
            background:
              "linear-gradient(150deg, rgba(15, 23, 42, 0.76) 0%, rgba(11, 16, 36, 0.86) 100%)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
          }}
        >
          {/* Mouse-Following Radial Glow */}
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: spot.active ? 1 : 0,
              background: `radial-gradient(140px circle at ${spot.x}% ${spot.y}%, rgba(168, 85, 247, 0.2), rgba(56, 189, 248, 0.08) 52%, transparent 76%)`,
            }}
            aria-hidden="true"
          />

          {/* Neon Purple Icon on Left */}
          <div
            className="relative z-10 shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3"
            style={{
              filter: "drop-shadow(0 0 10px rgba(168, 85, 247, 0.74))",
            }}
          >
            <Icon className="w-6 h-6 text-[#C084FC] group-hover:text-[#38BDF8] transition-colors duration-300" />
          </div>

          <div className="relative z-10 min-w-0">
            <h4 className="font-[family-name:var(--font-outfit)] text-[15px] sm:text-[16px] font-bold text-[#F8FAFC] leading-tight">
              {item.title}
            </h4>
            <p className="font-[family-name:var(--font-outfit)] text-[12.5px] sm:text-[13px] text-[#94A3B8] leading-snug mt-0.5">
              {item.description}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
