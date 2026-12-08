"use client";

import { motion, useReducedMotion } from "framer-motion";

export default function ContactHologramVisual() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="relative w-full h-[215px] sm:h-[240px] flex items-center justify-center select-none pointer-events-none overflow-visible"
      aria-hidden="true"
    >
      {/* Ambient Radial Aura Behind Brain & AI Chip */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-44 rounded-full blur-[54px] opacity-65"
        style={{
          background:
            "radial-gradient(ellipse, rgba(147, 51, 234, 0.58) 0%, rgba(56, 189, 248, 0.34) 52%, transparent 76%)",
        }}
      />

      <svg
        viewBox="0 0 460 230"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[440px] h-full overflow-visible"
      >
        <defs>
          <linearGradient id="contactChipTop" x1="160" y1="138" x2="300" y2="196" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#A855F7" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <linearGradient id="contactChipBody" x1="230" y1="140" x2="230" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#261856" />
            <stop offset="55%" stopColor="#141033" />
            <stop offset="100%" stopColor="#090B1C" />
          </linearGradient>
          <linearGradient id="contactBeam" x1="230" y1="166" x2="230" y2="62" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.46" />
            <stop offset="48%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="contactBrainStroke" x1="162" y1="22" x2="298" y2="112" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="48%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <radialGradient id="contactBrainCore" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#C084FC" stopOpacity="0.5" />
            <stop offset="55%" stopColor="#38BDF8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.06" />
          </radialGradient>
          <linearGradient id="floatCardPurple" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.35" />
          </linearGradient>
          <linearGradient id="floatCardCyan" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#A855F7" stopOpacity="0.4" />
          </linearGradient>
          <filter id="neonBlur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.4" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Concentric Orbital Energy Rings Under Chip */}
        <ellipse cx="230" cy="184" rx="112" ry="30" stroke="#38BDF8" strokeOpacity="0.22" strokeWidth="1" />
        <ellipse cx="230" cy="184" rx="92" ry="23" stroke="#A855F7" strokeOpacity="0.35" strokeWidth="1.2" strokeDasharray="8 6" />
        <ellipse cx="230" cy="184" rx="74" ry="18" stroke="#38BDF8" strokeOpacity="0.38" strokeWidth="1" />

        {/* Stationary Isometric AI Microprocessor Chip */}
        <g>
          {/* Side Pins Left-Bottom */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={`pl-${i}`}
              x={168 + i * 9.5}
              y={179 + i * 4.4}
              width="4.5"
              height="9"
              rx="1.2"
              fill={i % 2 === 0 ? "#38BDF8" : "#C084FC"}
              opacity="0.88"
            />
          ))}
          {/* Side Pins Right-Bottom */}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={`pr-${i}`}
              x={287 - i * 9.5}
              y={179 + i * 4.4}
              width="4.5"
              height="9"
              rx="1.2"
              fill={i % 2 === 0 ? "#C084FC" : "#38BDF8"}
              opacity="0.88"
            />
          ))}

          {/* Chip 3D Lower Base Slab */}
          <path
            d="M 156 172 L 230 206 L 304 172 L 304 182 L 230 216 L 156 182 Z"
            fill="#120E2D"
            stroke="#8B5CF6"
            strokeOpacity="0.55"
            strokeWidth="1.1"
          />

          {/* Chip Top Isometric Surface */}
          <polygon
            points="230,136 304,170 230,204 156,170"
            fill="url(#contactChipBody)"
            stroke="url(#contactChipTop)"
            strokeWidth="2.1"
            filter="url(#neonBlur)"
          />

          {/* Inner Luminous Chip Die */}
          <polygon
            points="230,145 286,170 230,195 174,170"
            fill="#1A1244"
            fillOpacity="0.92"
            stroke="#C084FC"
            strokeOpacity="0.85"
            strokeWidth="1.4"
          />

          {/* Illuminated Isometric "AI" Mark */}
          <g transform="translate(230 171) scale(1 0.56) rotate(-26)">
            <text
              x="0"
              y="8"
              textAnchor="middle"
              fill="#F8FAFC"
              fontSize="26"
              fontWeight="800"
              fontFamily="var(--font-display), sans-serif"
              letterSpacing="2"
              filter="url(#neonBlur)"
            >
              AI
            </text>
          </g>
        </g>

        {/* Volumetric Upward Holographic Projection Beam */}
        <polygon points="184,162 276,162 296,86 164,86" fill="url(#contactBeam)" />
        <line x1="196" y1="158" x2="188" y2="96" stroke="#38BDF8" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="264" y1="158" x2="272" y2="96" stroke="#C084FC" strokeOpacity="0.28" strokeWidth="1" />
        <line x1="230" y1="154" x2="230" y2="94" stroke="#E9D5FF" strokeOpacity="0.22" strokeWidth="1" />

        {/* Gently Floating Holographic Wireframe AI Brain */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, -6, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Outer Brain Silhouette + Core Glow */}
          <path
            d="M 230 34 C 210 24 184 31 174 49 C 162 56 158 75 167 89 C 173 102 189 109 204 106 C 211 114 221 117 230 116 C 239 117 249 114 256 106 C 271 109 287 102 293 89 C 302 75 298 56 286 49 C 276 31 250 24 230 34 Z"
            fill="url(#contactBrainCore)"
            stroke="url(#contactBrainStroke)"
            strokeWidth="2"
            filter="url(#neonBlur)"
          />
          {/* Brain Stem */}
          <path
            d="M 222 115 C 223 124 226 129 230 131 C 234 129 237 124 238 115"
            fill="#A855F7"
            fillOpacity="0.28"
            stroke="#C084FC"
            strokeWidth="1.5"
          />

          {/* Center Hemisphere Split & Geodesic Neural Mesh */}
          <path
            d="M 230 34 L 230 115"
            stroke="#E9D5FF"
            strokeOpacity="0.6"
            strokeWidth="1.15"
          />
          <g stroke="#7DD3FC" strokeOpacity="0.58" strokeWidth="1">
            {/* Left Hemisphere Mesh */}
            <path d="M 230 46 L 204 42 L 182 55 L 172 74 L 185 95 L 208 98 L 230 92" />
            <path d="M 204 42 L 210 66 L 182 55" />
            <path d="M 210 66 L 172 74" />
            <path d="M 210 66 L 194 84 L 185 95" />
            <path d="M 210 66 L 230 68 L 208 98" />
            <path d="M 204 42 L 230 56" />
            <path d="M 194 84 L 208 98" />
            {/* Right Hemisphere Mesh (Symmetric) */}
            <path d="M 230 46 L 256 42 L 278 55 L 288 74 L 275 95 L 252 98 L 230 92" />
            <path d="M 256 42 L 250 66 L 278 55" />
            <path d="M 250 66 L 288 74" />
            <path d="M 250 66 L 266 84 L 275 95" />
            <path d="M 250 66 L 230 68 L 252 98" />
            <path d="M 256 42 L 230 56" />
            <path d="M 266 84 L 252 98" />
          </g>

          {/* Luminous Synaptic Nodes */}
          {[
            [230, 46, "#F0ABFC"],
            [204, 42, "#38BDF8"],
            [256, 42, "#38BDF8"],
            [182, 55, "#7DD3FC"],
            [278, 55, "#C084FC"],
            [210, 66, "#F8FAFC"],
            [250, 66, "#F8FAFC"],
            [230, 68, "#C084FC"],
            [172, 74, "#38BDF8"],
            [288, 74, "#38BDF8"],
            [194, 84, "#C084FC"],
            [266, 84, "#7DD3FC"],
            [208, 98, "#7DD3FC"],
            [252, 98, "#C084FC"],
          ].map(([cx, cy, color], idx) => (
            <circle
              key={idx}
              cx={cx as number}
              cy={cy as number}
              r="2.4"
              fill={color as string}
              filter="url(#neonBlur)"
            />
          ))}
        </motion.g>

        {/* Floating Holographic Mini UI Card 1: Top-Left Code </> */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
          transform="translate(70 42) skewY(12)"
        >
          <rect
            x="0"
            y="0"
            width="62"
            height="44"
            rx="8"
            fill="#121432"
            fillOpacity="0.82"
            stroke="url(#floatCardPurple)"
            strokeWidth="1.25"
          />
          <text
            x="31"
            y="28"
            textAnchor="middle"
            fill="#C084FC"
            fontSize="16"
            fontWeight="700"
            fontFamily="var(--font-mono), monospace"
          >
            &lt;/&gt;
          </text>
        </motion.g>

        {/* Floating Holographic Mini UI Card 2: Bottom-Left Analytics Bars */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.7 }}
          transform="translate(46 106) skewY(12)"
        >
          <rect
            x="0"
            y="0"
            width="60"
            height="42"
            rx="8"
            fill="#101836"
            fillOpacity="0.84"
            stroke="url(#floatCardCyan)"
            strokeWidth="1.25"
          />
          <rect x="12" y="22" width="6" height="12" rx="1.5" fill="#38BDF8" />
          <rect x="22" y="14" width="6" height="20" rx="1.5" fill="#60A5FA" />
          <rect x="32" y="18" width="6" height="16" rx="1.5" fill="#818CF8" />
          <rect x="42" y="10" width="6" height="24" rx="1.5" fill="#38BDF8" />
        </motion.g>

        {/* Floating Holographic Mini UI Card 3: Top-Right Ascending Metrics */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, -5, 0] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          transform="translate(328 52) skewY(-12)"
        >
          <rect
            x="0"
            y="0"
            width="66"
            height="44"
            rx="8"
            fill="#101836"
            fillOpacity="0.84"
            stroke="url(#floatCardCyan)"
            strokeWidth="1.25"
          />
          <rect x="12" y="25" width="6" height="10" rx="1.5" fill="#38BDF8" />
          <rect x="22" y="21" width="6" height="14" rx="1.5" fill="#38BDF8" />
          <rect x="32" y="16" width="6" height="19" rx="1.5" fill="#7DD3FC" />
          <rect x="42" y="12" width="6" height="23" rx="1.5" fill="#38BDF8" />
          <rect x="52" y="9" width="5" height="26" rx="1.5" fill="#C084FC" />
        </motion.g>

        {/* Floating Holographic Mini UI Card 4: Bottom-Right Vision Frame */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: "easeInOut", delay: 1.0 }}
          transform="translate(352 118) skewY(-12)"
        >
          <rect
            x="0"
            y="0"
            width="62"
            height="44"
            rx="8"
            fill="#151236"
            fillOpacity="0.84"
            stroke="url(#floatCardPurple)"
            strokeWidth="1.25"
          />
          <circle cx="20" cy="15" r="3.5" stroke="#C084FC" strokeWidth="1.4" />
          <path
            d="M 10 34 L 22 22 L 32 31 L 42 20 L 52 34 Z"
            stroke="#A855F7"
            strokeWidth="1.5"
            fill="#A855F7"
            fillOpacity="0.2"
            strokeLinejoin="round"
          />
        </motion.g>
      </svg>
    </div>
  );
}
