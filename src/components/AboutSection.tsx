"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { Target } from "lucide-react";
import {
  ABOUT_CONTENT,
  IDENTITY_CARDS,
  MOTIVATION_CARDS,
} from "@/data/about";
import AnimatedBackground from "./about/AnimatedBackground";
import AboutHeading from "./about/AboutHeading";
import BiographyCard from "./about/BiographyCard";
import ProfessionalIdentityCard from "./about/ProfessionalIdentityCard";
import MotivationCard from "./about/MotivationCard";
import DeveloperPortrait from "./about/DeveloperPortrait";

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const mouseX = useSpring(rawMouseX, { stiffness: 110, damping: 24, mass: 0.5 });
  const mouseY = useSpring(rawMouseY, { stiffness: 110, damping: 24, mass: 0.5 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (
      prefersReducedMotion ||
      !sectionRef.current ||
      window.innerWidth < 1024
    ) {
      return;
    }
    const rect = sectionRef.current.getBoundingClientRect();
    rawMouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    rawMouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    rawMouseX.set(0);
    rawMouseY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Me"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-[90vh] w-full overflow-hidden bg-[#050816] pt-20 pb-12 lg:pt-24 lg:pb-0 px-5 sm:px-8 flex items-end lg:items-stretch"
    >
      {/* Layer 0 & Layer 2: Deep Navy Base, Ambient Lighting, Orbital Rings & Particles */}
      <AnimatedBackground />

      {/* Seamless 48% Left / 52% Right Composition on Desktop — Ordered Stack on Mobile */}
      <div className="relative z-10 max-w-[1340px] mx-auto w-full grid grid-cols-1 lg:grid-cols-[48fr_52fr] gap-y-7 lg:gap-x-6 xl:gap-x-10 items-start lg:items-end">
        {/* Left Top: Heading & Intro (Layer 4) */}
        <div className="lg:col-start-1 lg:row-start-1 lg:self-end lg:pt-2">
          <AboutHeading />
        </div>

        {/* Right 52%: Layered Workspace + Elevated Status Card + Transparent Developer Portrait */}
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 lg:self-stretch w-full">
          <DeveloperPortrait mouseX={mouseX} mouseY={mouseY} />
        </div>

        {/* Left Bottom: Biography, 4 Identity Cards & What Drives Me (Layer 4) */}
        <div className="lg:col-start-1 lg:row-start-2 lg:pb-14 xl:pb-16">
          {/* Biography Glassmorphism Card */}
          <BiographyCard />

          {/* Four Equal Professional Identity Cards (2×2 on Mobile/Tablet, 4-in-1 Row at 1280px+) */}
          <div
            aria-label="Professional Identity"
            className="grid grid-cols-2 xl:grid-cols-4 gap-3 mb-6"
          >
            {IDENTITY_CARDS.map((item, index) => (
              <ProfessionalIdentityCard
                key={item.id}
                item={item}
                index={index}
              />
            ))}
          </div>

          {/* What Drives Me Subsection */}
          <div>
            <motion.div
              initial={
                prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.45, delay: 0.18 }}
              className="flex items-center gap-2.5 mb-3.5"
            >
              <div
                className="w-7 h-7 rounded-full flex items-center justify-center shrink-0"
                style={{
                  background: "rgba(147, 51, 234, 0.2)",
                  border: "1px solid rgba(168, 85, 247, 0.52)",
                  boxShadow: "0 0 14px rgba(147, 51, 234, 0.48)",
                }}
              >
                <Target
                  className="w-4 h-4 text-[#C084FC]"
                  aria-hidden="true"
                />
              </div>
              <h3 className="font-[family-name:var(--font-outfit)] text-base sm:text-lg font-bold text-[#F8FAFC] tracking-tight">
                {ABOUT_CONTENT.motivationsHeading}
              </h3>
            </motion.div>

            {/* Three Motivation Cards (Stacked on Mobile, 3-Column Row on Tablet/Desktop) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {MOTIVATION_CARDS.map((item, index) => (
                <MotivationCard key={item.id} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
