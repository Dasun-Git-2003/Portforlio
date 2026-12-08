"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

interface MagneticButtonProps {
  href: string;
  download?: string;
  variant: "primary" | "secondary";
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  ariaLabel?: string;
}

export default function MagneticButton({
  href,
  download,
  variant,
  children,
  onClick,
  ariaLabel,
}: MagneticButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 260, damping: 18, mass: 0.35 });
  const y = useSpring(rawY, { stiffness: 260, damping: 18, mass: 0.35 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    rawX.set(dx * 0.22);
    rawY.set(dy * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const isPrimary = variant === "primary";

  return (
    <motion.a
      ref={ref}
      href={href}
      download={download}
      onClick={onClick}
      aria-label={ariaLabel}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
      style={
        prefersReducedMotion
          ? isPrimary
            ? {
                background:
                  "linear-gradient(135deg, #9333EA 0%, #7C3AED 55%, #38BDF8 125%)",
                boxShadow: "0 0 28px rgba(147, 51, 234, 0.45)",
              }
            : {
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(139, 92, 246, 0.45)",
              }
          : {
              x,
              y,
              ...(isPrimary
                ? {
                    background:
                      "linear-gradient(135deg, #9333EA 0%, #7C3AED 55%, #38BDF8 125%)",
                    boxShadow: "0 0 28px rgba(147, 51, 234, 0.45)",
                  }
                : {
                    background: "rgba(255, 255, 255, 0.04)",
                    border: "1px solid rgba(139, 92, 246, 0.45)",
                  }),
            }
      }
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 min-h-[44px] text-xs sm:text-sm font-semibold tracking-wide transition-shadow duration-300 clickable will-change-transform ${
        isPrimary
          ? "text-[#F8FAFC] hover:shadow-[0_0_38px_rgba(147,51,234,0.7),0_0_18px_rgba(56,189,248,0.35)]"
          : "text-[#F8FAFC] backdrop-blur-md hover:border-[#38BDF8]/70 hover:shadow-[0_0_24px_rgba(139,92,246,0.38)]"
      }`}
    >
      {children}
    </motion.a>
  );
}
