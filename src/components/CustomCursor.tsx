"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Outer ring — lags behind with a slow spring
  const outerX = useMotionValue(-100);
  const outerY = useMotionValue(-100);
  const outerSpringConfig = { damping: 40, stiffness: 300, mass: 0.5 };
  const outerXSpring = useSpring(outerX, outerSpringConfig);
  const outerYSpring = useSpring(outerY, outerSpringConfig);

  // Inner dot — follows immediately with a tight spring
  const innerX = useMotionValue(-100);
  const innerY = useMotionValue(-100);
  const innerSpringConfig = { damping: 30, stiffness: 800, mass: 0.1 };
  const innerXSpring = useSpring(innerX, innerSpringConfig);
  const innerYSpring = useSpring(innerY, innerSpringConfig);

  useEffect(() => {
    setMounted(true);
    document.body.classList.add("custom-cursor-active");

    const moveCursor = (e: MouseEvent) => {
      // Outer ring centered on cursor (32px wide, offset by 16)
      outerX.set(e.clientX - 16);
      outerY.set(e.clientY - 16);
      // Inner dot centered on cursor (8px wide, offset by 4)
      innerX.set(e.clientX - 4);
      innerY.set(e.clientY - 4);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isClickable =
        target.tagName === "A" ||
        target.tagName === "BUTTON" ||
        !!target.closest("a") ||
        !!target.closest("button") ||
        target.classList.contains("clickable") ||
        !!target.closest(".clickable");
      setHovered(isClickable);
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener("mousemove", moveCursor);
    window.addEventListener("mouseover", handleMouseOver);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      document.body.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      window.removeEventListener("mouseover", handleMouseOver);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [outerX, outerY, innerX, innerY]);

  if (!mounted) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-50 hidden lg:block">
      {/* Outer Lagging Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border mix-blend-screen pointer-events-none transition-[background-color,box-shadow] duration-150"
        style={{
          x: outerXSpring,
          y: outerYSpring,
          scale: hovered ? 1.6 : clicked ? 0.8 : 1,
          borderColor: clicked ? "#22d3ee" : hovered ? "#a78bfa" : "#8b5cf6",
          backgroundColor: hovered
            ? "rgba(139, 92, 246, 0.12)"
            : "rgba(139, 92, 246, 0)",
          boxShadow: hovered ? "0 0 18px rgba(139, 92, 246, 0.35)" : "none",
        }}
      />

      {/* Inner Dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full mix-blend-screen pointer-events-none"
        style={{
          x: innerXSpring,
          y: innerYSpring,
          scale: clicked ? 0.6 : hovered ? 1.4 : 1,
          backgroundColor: clicked ? "#a78bfa" : "#22d3ee",
          boxShadow: "0 0 6px rgba(34, 211, 238, 0.7)",
        }}
      />
    </div>
  );
}
