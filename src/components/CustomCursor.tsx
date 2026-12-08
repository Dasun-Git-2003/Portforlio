"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Instant tip position for zero-lag precision pointer
  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  // Soft trailing aura behind pointer tip
  const glowX = useSpring(pointerX, { damping: 32, stiffness: 260, mass: 0.35 });
  const glowY = useSpring(pointerY, { damping: 32, stiffness: 260, mass: 0.35 });

  useEffect(() => {
    // Respect touch / coarse pointers and reduced motion
    if (window.matchMedia("(pointer: coarse)").matches) return;

    document.body.classList.add("custom-cursor-active");

    const moveCursor = (e: MouseEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      setVisible(true);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        !!target.closest("a") ||
        !!target.closest("button") ||
        target.classList.contains("clickable") ||
        !!target.closest(".clickable");
      setHovered(isClickable);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);
    const handleMouseLeave = () => setVisible(false);

    window.addEventListener("mousemove", moveCursor, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [pointerX, pointerY]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[100] hidden lg:block"
      aria-hidden="true"
    >
      {/* Subtle trailing neon glow aura */}
      <motion.div
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none will-change-transform"
        style={{
          x: glowX,
          y: glowY,
          width: hovered ? 38 : 24,
          height: hovered ? 38 : 24,
          background: hovered
            ? "radial-gradient(circle, rgba(56,189,248,0.32) 0%, rgba(147,51,234,0.16) 55%, transparent 75%)"
            : "radial-gradient(circle, rgba(147,51,234,0.22) 0%, transparent 70%)",
          border: hovered
            ? "1px solid rgba(56, 189, 248, 0.5)"
            : "1px solid transparent",
          transition: "width 180ms ease, height 180ms ease, border-color 180ms ease",
        }}
      />

      {/* Precision Futuristic Arrow Pointer (Exact Tip at 0,0) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none will-change-transform"
        style={{
          x: pointerX,
          y: pointerY,
          scale: clicked ? 0.86 : hovered ? 1.12 : 1,
          transition: "transform 120ms ease",
        }}
      >
        <svg
          width="24"
          height="24"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{
            filter: hovered
              ? "drop-shadow(0 0 8px rgba(56, 189, 248, 0.9))"
              : "drop-shadow(0 0 6px rgba(147, 51, 234, 0.8))",
          }}
        >
          <defs>
            <linearGradient id="cursorGrad" x1="2" y1="2" x2="20" y2="20" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="55%" stopColor={hovered ? "#38BDF8" : "#C084FC"} />
              <stop offset="100%" stopColor="#9333EA" />
            </linearGradient>
          </defs>
          {/* Sleek Geometric Pointer Arrow */}
          <path
            d="M3 2.5L19.5 11.2L12.4 13.1L9.6 20.2L3 2.5Z"
            fill="url(#cursorGrad)"
            stroke="#080B16"
            strokeWidth="1.25"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
