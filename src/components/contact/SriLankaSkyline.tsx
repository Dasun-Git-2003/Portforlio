"use client";

export default function SriLankaSkyline() {
  return (
    <div
      className="relative w-full pt-3 select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Subtle Neon Purple Glow Beneath Lotus Tower */}
      <div
        className="absolute bottom-0 left-[49%] -translate-x-1/2 w-36 h-12 rounded-full blur-[24px] opacity-65"
        style={{
          background:
            "radial-gradient(circle, rgba(168, 85, 247, 0.85) 0%, rgba(56, 189, 248, 0.25) 60%, transparent 100%)",
        }}
      />

      <svg
        viewBox="0 0 460 88"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-h-[82px]"
      >
        <defs>
          <linearGradient id="skylineStroke" x1="0" y1="80" x2="460" y2="80" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#9333EA" stopOpacity="0.1" />
            <stop offset="18%" stopColor="#A855F7" stopOpacity="0.72" />
            <stop offset="50%" stopColor="#E9D5FF" stopOpacity="0.95" />
            <stop offset="82%" stopColor="#A855F7" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#38BDF8" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="skylineFill" x1="230" y1="10" x2="230" y2="82" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A855F7" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#1E1B4B" stopOpacity="0.06" />
          </linearGradient>
          <filter id="skyGlow" x="-10%" y="-20%" width="120%" height="140%">
            <feGaussianBlur stdDeviation="1.4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Glowing Ground Horizon Line */}
        <line
          x1="10"
          y1="80"
          x2="450"
          y2="80"
          stroke="url(#skylineStroke)"
          strokeWidth="1.5"
          filter="url(#skyGlow)"
        />

        {/* Left Trees */}
        <g stroke="url(#skylineStroke)" strokeWidth="1.1" fill="url(#skylineFill)">
          <path d="M 38 80 L 38 73 M 31 73 C 29 68 33 64 38 64 C 43 64 47 68 45 73 Z" />
          <path d="M 55 80 L 55 75 M 49 75 C 48 71 51 68 55 68 C 59 68 62 71 61 75 Z" />
        </g>

        {/* Colombo City Skyline Towers */}
        <g stroke="url(#skylineStroke)" strokeWidth="1.15" fill="url(#skylineFill)">
          {/* Building 1 */}
          <rect x="74" y="54" width="16" height="26" />
          <line x1="78" y1="59" x2="86" y2="59" strokeOpacity="0.45" />
          <line x1="78" y1="64" x2="86" y2="64" strokeOpacity="0.45" />
          <line x1="78" y1="69" x2="86" y2="69" strokeOpacity="0.45" />
          {/* Tall Tower 2 */}
          <rect x="94" y="42" width="18" height="38" />
          <line x1="99" y1="47" x2="99" y2="76" strokeOpacity="0.45" />
          <line x1="104" y1="47" x2="104" y2="76" strokeOpacity="0.45" />
          <line x1="108" y1="47" x2="108" y2="76" strokeOpacity="0.45" />
          {/* Mid Building 3 */}
          <rect x="116" y="58" width="14" height="22" />
          {/* Stepped Tower 4 */}
          <path d="M 134 80 L 134 49 L 139 49 L 139 44 L 147 44 L 147 49 L 152 49 L 152 80 Z" />
          {/* Wide Building 5 */}
          <rect x="157" y="53" width="22" height="27" />
          <line x1="161" y1="58" x2="175" y2="58" strokeOpacity="0.45" />
          <line x1="161" y1="63" x2="175" y2="63" strokeOpacity="0.45" />
          <line x1="161" y1="68" x2="175" y2="68" strokeOpacity="0.45" />
          {/* Low Building 6 */}
          <rect x="183" y="62" width="16" height="18" />
        </g>

        {/* Iconic Colombo Lotus Tower */}
        <g stroke="url(#skylineStroke)" strokeWidth="1.25" fill="url(#skylineFill)" filter="url(#skyGlow)">
          {/* Spire */}
          <line x1="226" y1="8" x2="226" y2="22" stroke="#E9D5FF" strokeWidth="1.3" />
          <circle cx="226" cy="8" r="1.4" fill="#F0ABFC" stroke="none" />
          {/* Lotus Bud Top */}
          <path d="M 226 21 C 231 25 233 32 230 39 L 222 39 C 219 32 221 25 226 21 Z" />
          <path d="M 226 22 C 228.5 27 228.5 33 226 39" strokeOpacity="0.65" />
          {/* Shaft */}
          <path d="M 224 39 L 222.5 74 L 229.5 74 L 228 39 Z" />
          {/* Base Podium */}
          <path d="M 216 80 L 219 74 L 233 74 L 236 80 Z" />
        </g>

        {/* Mid Trees */}
        <g stroke="url(#skylineStroke)" strokeWidth="1.1" fill="url(#skylineFill)">
          <path d="M 256 80 L 256 72 M 248 72 C 246 66 251 62 256 62 C 261 62 266 66 264 72 Z" />
          <path d="M 274 80 L 274 74 M 268 74 C 267 70 270 67 274 67 C 278 67 281 70 280 74 Z" />
        </g>

        {/* Sigiriya Lion Rock Fortress */}
        <g stroke="url(#skylineStroke)" strokeWidth="1.2" fill="url(#skylineFill)">
          {/* Base Foothills */}
          <path d="M 294 80 C 304 71 314 68 324 68 L 392 68 C 402 68 412 73 422 80 Z" />
          {/* Iconic Flat-Top Rock Monolith */}
          <path d="M 318 68 L 323 50 C 325 45 329 43 336 42 L 368 41 C 378 41 384 44 387 50 L 394 68 Z" />
          {/* Ancient Terrace Ridges */}
          <path d="M 328 53 C 344 50 364 50 383 53" strokeOpacity="0.5" />
          <path d="M 325 60 C 346 58 366 58 388 60" strokeOpacity="0.45" />
          {/* Summit Palace Ruins Hint */}
          <path d="M 339 42 L 339 39 L 363 39 L 363 41" strokeOpacity="0.7" />
        </g>
      </svg>
    </div>
  );
}
