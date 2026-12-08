"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Landmark } from "lucide-react";

function GraduationCap3D() {
  return (
    <svg
      viewBox="0 0 88 78"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-[62px] h-[56px] sm:w-[70px] sm:h-[62px] shrink-0 select-none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="capBoardTop" x1="12" y1="12" x2="78" y2="42" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#434768" />
          <stop offset="50%" stopColor="#2B2E4A" />
          <stop offset="100%" stopColor="#1B1D34" />
        </linearGradient>
        <linearGradient id="capCrown" x1="25" y1="34" x2="66" y2="62" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2C2E4A" />
          <stop offset="55%" stopColor="#1A1B31" />
          <stop offset="100%" stopColor="#0E1022" />
        </linearGradient>
        <linearGradient id="tasselGlow" x1="44" y1="24" x2="21" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E879F9" />
          <stop offset="50%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#9333EA" />
        </linearGradient>
        <filter id="tasselNeon" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.2" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft Shadow Under Cap */}
      <ellipse cx="46" cy="64" rx="22" ry="6" fill="#050816" fillOpacity="0.65" />

      {/* Skull Cap Crown */}
      <path
        d="M 27 35 L 25 53 C 25 58 35 63 46 63 C 57 63 66 58 66 53 L 64 35 Z"
        fill="url(#capCrown)"
        stroke="#4C4F75"
        strokeOpacity="0.35"
        strokeWidth="0.9"
      />
      {/* Subtle Rim Highlight on Crown */}
      <path
        d="M 27 51 C 32 56 41 59 50 58"
        stroke="#A855F7"
        strokeOpacity="0.24"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Mortarboard Beveled Edge */}
      <polygon
        points="10,27 46,45 81,27 81,29.8 46,47.8 10,29.8"
        fill="#16182C"
      />

      {/* Mortarboard Top Diamond */}
      <polygon
        points="46,10 81,27 46,45 10,27"
        fill="url(#capBoardTop)"
        stroke="#7C83B3"
        strokeOpacity="0.45"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Center Button */}
      <ellipse cx="46" cy="26.5" rx="3.4" ry="2.1" fill="#1E2038" stroke="#C084FC" strokeOpacity="0.7" strokeWidth="0.8" />

      {/* Glowing Purple Tassel Cord Draped Left */}
      <path
        d="M 45.5 26.5 C 37 29.5 29 33 25 36.5 C 22.8 38.6 22.5 44 22.2 52.5"
        stroke="url(#tasselGlow)"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
        filter="url(#tasselNeon)"
      />

      {/* Tassel Knot */}
      <circle cx="22.1" cy="53" r="2.6" fill="#D8B4FE" filter="url(#tasselNeon)" />

      {/* Tassel Fringe */}
      <path
        d="M 20 55 L 18 67.5 C 18 69 20 69.8 22.1 69.8 C 24.2 69.8 26.2 69 26.2 67.5 L 24.2 55 Z"
        fill="url(#tasselGlow)"
        filter="url(#tasselNeon)"
      />
      <line x1="21.2" y1="56.5" x2="20.4" y2="68.2" stroke="#F5D0FE" strokeOpacity="0.55" strokeWidth="0.8" />
      <line x1="23.2" y1="56.5" x2="23.8" y2="68.2" stroke="#F5D0FE" strokeOpacity="0.4" strokeWidth="0.8" />
    </svg>
  );
}

export default function AcademicStatusCard() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
      className="relative z-20 w-full max-w-[420px] sm:max-w-[445px]"
    >
      {/* Subtle Outer Ambient Neon Glow */}
      <div
        className="absolute -inset-2 rounded-[22px] blur-[22px] opacity-40 pointer-events-none"
        style={{
          background:
            "linear-gradient(95deg, rgba(192,38,211,0.55) 0%, rgba(147,51,234,0.28) 50%, rgba(56,189,248,0.52) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Outer Luminous Border Shell */}
      <div
        className="relative rounded-[18px] p-[1.25px] overflow-hidden"
        style={{
          background:
            "linear-gradient(95deg, rgba(217,70,239,0.78) 0%, rgba(139,92,246,0.34) 48%, rgba(56,189,248,0.82) 100%)",
          boxShadow:
            "0 14px 36px rgba(5, 8, 22, 0.8), 0 0 24px rgba(147, 51, 234, 0.24)",
        }}
      >
        {/* Inner Dark Glassmorphism HUD Surface */}
        <div
          className="relative rounded-[17px] px-4 py-3.5 sm:px-6 sm:py-4 flex items-center gap-4 sm:gap-5 backdrop-blur-xl overflow-hidden"
          style={{
            background:
              "linear-gradient(105deg, rgba(22, 14, 48, 0.92) 0%, rgba(12, 16, 36, 0.94) 55%, rgba(10, 20, 52, 0.92) 100%)",
            boxShadow:
              "inset 0 1px 0 rgba(255, 255, 255, 0.08), inset 0 0 28px rgba(147, 51, 234, 0.14)",
          }}
        >
          {/* Corner Luminous Accent Brackets (Magenta-Left, Cyan-Right) */}
          <span
            className="pointer-events-none absolute top-0 left-0 w-7 h-7 rounded-tl-[17px] border-t-[2px] border-l-[2px] border-[#E879F9]"
            style={{ filter: "drop-shadow(0 0 6px rgba(232,121,249,0.9))" }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 left-0 w-7 h-7 rounded-bl-[17px] border-b-[2px] border-l-[2px] border-[#C026D3]"
            style={{ filter: "drop-shadow(0 0 6px rgba(192,38,211,0.85))" }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute top-0 right-0 w-7 h-7 rounded-tr-[17px] border-t-[2px] border-r-[2px] border-[#38BDF8]"
            style={{ filter: "drop-shadow(0 0 6px rgba(56,189,248,0.9))" }}
            aria-hidden="true"
          />
          <span
            className="pointer-events-none absolute bottom-0 right-0 w-7 h-7 rounded-br-[17px] border-b-[2px] border-r-[2px] border-[#38BDF8]"
            style={{ filter: "drop-shadow(0 0 6px rgba(56,189,248,0.85))" }}
            aria-hidden="true"
          />

          {/* Left: Gently Floating 3D Graduation Cap */}
          <motion.div
            animate={prefersReducedMotion ? undefined : { y: [0, -3, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 shrink-0 will-change-transform"
          >
            <GraduationCap3D />
          </motion.div>

          {/* Center: Glowing Purple-to-Cyan Vertical Divider */}
          <div
            className="w-[1.5px] h-14 shrink-0 rounded-full"
            style={{
              background:
                "linear-gradient(180deg, #E879F9 0%, #A855F7 50%, #38BDF8 100%)",
              boxShadow: "0 0 10px rgba(168, 85, 247, 0.65)",
            }}
            aria-hidden="true"
          />

          {/* Right: Status Content */}
          <div className="relative z-10 min-w-0 flex-1">
            <span className="block font-[family-name:var(--font-outfit)] text-[10.5px] sm:text-[11.5px] font-semibold uppercase tracking-[0.16em] text-[#C084FC] mb-0.5">
              CURRENT STATUS
            </span>

            <div className="font-[family-name:var(--font-outfit)] text-[18px] sm:text-[22px] font-extrabold tracking-tight leading-tight whitespace-nowrap">
              <span className="text-[#F8FAFC]">3rd Year </span>
              <span
                className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#9333EA] bg-clip-text text-transparent"
                style={{
                  filter: "drop-shadow(0 0 12px rgba(168, 85, 247, 0.55))",
                }}
              >
                2nd Semester
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-1.5 text-xs sm:text-[13.5px] text-[#CBD5E1] font-[family-name:var(--font-outfit)] font-medium">
              <Landmark
                className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#C084FC] shrink-0"
                aria-hidden="true"
              />
              <span className="truncate">Undergraduate Student at SLIIT</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
