"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  Download,
  GraduationCap,
  Cpu,
  Box,
  Brain,
  BarChart3,
} from "lucide-react";
import AnimatedBackground from "./hero/AnimatedBackground";
import HeroTypography from "./hero/HeroTypography";
import HeroPortrait from "./hero/HeroPortrait";
import ExpertiseCard from "./hero/ExpertiseCard";
import MagneticButton from "./hero/MagneticButton";
import ScrollIndicator from "./hero/ScrollIndicator";

const EXPERTISE_CARDS = [
  {
    title: "Machine Learning",
    subtitle: "Predict · Train · Deploy",
    icon: Cpu,
  },
  {
    title: "Computer Vision",
    subtitle: "Detect · Classify · Analyze",
    icon: Box,
  },
  {
    title: "Generative AI",
    subtitle: "LLMs · RAG · Agents",
    icon: Brain,
  },
  {
    title: "Data Analytics",
    subtitle: "Explore · Visualize · Discover",
    icon: BarChart3,
  },
] as const;

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  // Normalized mouse coordinates [-0.5, 0.5] for 3D depth parallax
  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 120, damping: 24, mass: 0.5 });
  const mouseY = useSpring(rawMouseY, { stiffness: 120, damping: 24, mass: 0.5 });

  // Percentage cursor coordinates [0, 100] for subtle cursor-following ambient glow
  const rawCursorX = useMotionValue(50);
  const rawCursorY = useMotionValue(50);
  const cursorX = useSpring(rawCursorX, { stiffness: 90, damping: 26 });
  const cursorY = useSpring(rawCursorY, { stiffness: 90, damping: 26 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width;
    const normY = (e.clientY - rect.top) / rect.height;
    rawMouseX.set(normX - 0.5);
    rawMouseY.set(normY - 0.5);
    rawCursorX.set(normX * 100);
    rawCursorY.set(normY * 100);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
    rawCursorX.set(50);
    rawCursorY.set(50);
  };

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById("projects");
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen w-full overflow-hidden bg-[#080B16] pt-24 pb-10 lg:pb-0 flex flex-col justify-between"
    >
      {/* Cinematic Animated Dark Navy / Purple / Neon Blue Background */}
      <AnimatedBackground cursorX={cursorX} cursorY={cursorY} />

      {/* Main Content Frame */}
      <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 flex-1 flex flex-col justify-between">
        {/* Top Information Labels */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="flex flex-wrap items-center justify-between gap-3 pt-1 pb-3 sm:pb-4"
        >
          {/* Top-Left Animated Purple Status Badge */}
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
              {!prefersReducedMotion && (
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#9333EA] opacity-75" />
              )}
              <span
                className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#A855F7]"
                style={{ boxShadow: "0 0 12px rgba(147, 51, 234, 0.95)" }}
              />
            </span>
            <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#F8FAFC]">
              AI/ML Engineer (Intern)
            </span>
          </div>

          {/* Top-Right Degree Label */}
          <div className="inline-flex items-center gap-2 text-[11px] sm:text-xs font-medium text-[#CBD5E1]">
            <GraduationCap
              className="w-4 h-4 text-[#A855F7] shrink-0"
              aria-hidden="true"
            />
            <span>BSc (Hons) IT – Artificial Intelligence</span>
          </div>
        </motion.div>

        {/* Three-Column Layered 3D Hero Stage */}
        <div className="relative flex-1 flex flex-col justify-end lg:min-h-[600px]">
          {/* Layer 1 (Back): Oversized DASUN / DILSHAN Typography */}
          <HeroTypography mouseX={mouseX} mouseY={mouseY} />

          {/* Layer 2 (Center Foreground): Orbital Ring + 3D Portrait Cutout */}
          <HeroPortrait mouseX={mouseX} mouseY={mouseY} />

          {/* Layer 3 (Left & Right Interactive Columns) */}
          <div className="relative z-30 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-4 items-end pb-6 sm:pb-10 lg:pb-12 pt-5 lg:pt-0">
            {/* Left-Side Introduction & Magnetic CTA Buttons */}
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, x: -24, y: 12 }
              }
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.25,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-4 flex flex-col items-center lg:items-start text-center lg:text-left"
            >
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight leading-[1.14] mb-3.5">
                <span className="bg-gradient-to-r from-[#C084FC] via-[#9333EA] to-[#38BDF8] bg-clip-text text-transparent">
                  AI &amp; Machine Learning
                </span>
                <span className="block text-[#F8FAFC] mt-0.5">
                  Undergraduate
                </span>
              </h2>

              <p className="text-[#94A3B8] text-sm sm:text-[15px] leading-relaxed max-w-[330px] mb-6">
                I build intelligent, data-driven solutions using Artificial
                Intelligence, Machine Learning, and modern software
                technologies.
              </p>

              {/* Magnetic CTA Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 w-full sm:w-auto">
                <MagneticButton
                  href="#projects"
                  variant="primary"
                  onClick={handleScrollToProjects}
                  ariaLabel="View Projects"
                >
                  <span>View Projects</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  href="/Dasun_Dilshan.pdf"
                  download="Dasun_Dilshan.pdf"
                  variant="secondary"
                  ariaLabel="Download CV as PDF"
                >
                  <Download
                    className="w-4 h-4 text-[#C084FC]"
                    aria-hidden="true"
                  />
                  <span>Download CV</span>
                </MagneticButton>
              </div>
            </motion.div>

            {/* Center Column Reserved for Portrait + Bottom Scroll Indicator */}
            <div className="hidden lg:flex lg:col-span-4 justify-center items-end pb-1">
              <ScrollIndicator />
            </div>

            {/* Right-Side Floating Glassmorphism Expertise Cards */}
            <aside
              aria-label="Core Technical Expertise"
              className="lg:col-span-4 grid grid-cols-2 lg:grid-cols-1 gap-2.5 sm:gap-3 w-full lg:max-w-[295px] lg:ml-auto"
            >
              {EXPERTISE_CARDS.map((card, index) => (
                <ExpertiseCard
                  key={card.title}
                  title={card.title}
                  subtitle={card.subtitle}
                  icon={card.icon}
                  index={index}
                />
              ))}
            </aside>
          </div>
        </div>
      </div>

      {/* Smooth Bottom Vignette Blending Into Next Section */}
      <div
        className="absolute bottom-0 inset-x-0 h-16 pointer-events-none z-20"
        style={{
          background:
            "linear-gradient(to top, #05020c 0%, rgba(5, 2, 12, 0.55) 45%, transparent 100%)",
        }}
      />
    </section>
  );
}
