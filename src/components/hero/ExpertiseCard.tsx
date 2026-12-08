"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import type { LucideIcon } from "lucide-react";

interface ExpertiseCardProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  index: number;
}

export default function ExpertiseCard({
  title,
  subtitle,
  icon: Icon,
  index,
}: ExpertiseCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 22 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 22 });

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={
        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24, y: 12 }
      }
      animate={{ opacity: 1, x: 0, y: 0 }}
      transition={{
        duration: 0.55,
        delay: 0.35 + index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ perspective: 900 }}
    >
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -5, 0] }
        }
        transition={{
          duration: 4.2 + index * 0.45,
          delay: index * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="will-change-transform"
      >
        <motion.div
          ref={cardRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            prefersReducedMotion
              ? undefined
              : { rotateX, rotateY, transformStyle: "preserve-3d" }
          }
          className="relative rounded-2xl p-[1px] group transition-all duration-300"
        >
          {/* Animated Gradient Border Layer */}
          <div
            className="absolute inset-0 rounded-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background:
                "linear-gradient(135deg, rgba(147, 51, 234, 0.5) 0%, rgba(139, 92, 246, 0.18) 50%, rgba(56, 189, 248, 0.45) 100%)",
            }}
          />

          {/* Glassmorphism Card Surface */}
          <div
            className="relative rounded-[15px] px-3.5 py-2.5 sm:px-4 sm:py-3 flex items-center gap-3 backdrop-blur-xl transition-all duration-300 group-hover:shadow-[0_0_28px_rgba(147,51,234,0.28)]"
            style={{
              background:
                "linear-gradient(135deg, rgba(16, 21, 42, 0.84) 0%, rgba(8, 11, 22, 0.9) 100%)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
            }}
          >
            {/* Neon Purple Icon Badge */}
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-all duration-300 group-hover:scale-105"
              style={{
                background:
                  "linear-gradient(135deg, rgba(147, 51, 234, 0.22) 0%, rgba(56, 189, 248, 0.12) 100%)",
                border: "1px solid rgba(139, 92, 246, 0.4)",
                boxShadow: "0 0 18px rgba(147, 51, 234, 0.25)",
              }}
            >
              <Icon className="w-4 h-4 text-[#C084FC] group-hover:text-[#38BDF8] transition-colors duration-300" />
            </div>

            {/* Card Copy */}
            <div className="min-w-0">
              <h3 className="text-xs sm:text-[13px] font-bold text-[#F8FAFC] leading-tight tracking-tight">
                {title}
              </h3>
              <p className="text-[10.5px] sm:text-[11px] text-[#94A3B8] mt-0.5 truncate">
                {subtitle}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
