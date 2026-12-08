"use client";

export default function SriLankaFlag({ className = "w-8 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 38"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} rounded-[4px] shadow-[0_2px_10px_rgba(0,0,0,0.45)] shrink-0`}
      role="img"
      aria-label="Flag of Sri Lanka"
    >
      {/* Gold outer frame */}
      <rect width="64" height="38" rx="4" fill="#FBBF24" />
      {/* Green stripe */}
      <rect x="3" y="3" width="8.5" height="32" rx="1" fill="#046A38" />
      {/* Saffron orange stripe */}
      <rect x="12.5" y="3" width="8.5" height="32" rx="1" fill="#FF671F" />
      {/* Maroon field */}
      <rect x="23" y="3" width="38" height="32" rx="1" fill="#8D153A" />

      {/* Four corner Bo leaves */}
      <path d="M25.5 6.5 L27.5 5.5 L27.2 8.2 Z" fill="#FBBF24" />
      <path d="M58.5 6.5 L56.5 5.5 L56.8 8.2 Z" fill="#FBBF24" />
      <path d="M25.5 31.5 L27.5 32.5 L27.2 29.8 Z" fill="#FBBF24" />
      <path d="M58.5 31.5 L56.5 32.5 L56.8 29.8 Z" fill="#FBBF24" />

      {/* Stylized Golden Lion holding sword */}
      <g fill="#FBBF24">
        {/* Sword */}
        <path d="M31.5 11.5 L33.2 11.5 L32.8 22 L31.2 22 Z" />
        <rect x="30.2" y="19.5" width="4" height="1.5" rx="0.5" />
        {/* Lion silhouette */}
        <path d="M34.5 19 C36 16 39 14.5 42.5 14.5 C46 14.5 48.5 16 50.5 18 C52 16 54 14 55 12 C56 13.5 55.5 16.5 53.5 19.5 C54 22.5 53 26.5 51 28.5 L48.5 28.5 L49.2 24.5 C47 25 44 25 41.5 24.5 L41 28.5 L38.5 28.5 L39 23.5 L35.5 24.5 L34 23 Z" />
        <circle cx="38" cy="14.5" r="2.6" />
      </g>
    </svg>
  );
}
