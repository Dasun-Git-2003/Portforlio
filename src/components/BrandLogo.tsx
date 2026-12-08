"use client";

interface BrandLogoProps {
  size?: "sm" | "md";
}

export default function BrandLogo({ size = "md" }: BrandLogoProps) {
  const dim = size === "sm" ? "w-8 h-8" : "w-9 h-9";

  return (
    <div
      className={`${dim} rounded-xl relative flex items-center justify-center shrink-0 overflow-hidden transition-transform duration-300 group-hover:scale-105`}
      style={{
        background:
          "linear-gradient(135deg, #9333EA 0%, #7C3AED 52%, #38BDF8 100%)",
        boxShadow:
          "0 4px 18px rgba(147, 51, 234, 0.38), inset 0 1px 0 rgba(255, 255, 255, 0.35)",
      }}
    >
      {/* Inner dark precision bezel */}
      <div className="w-[calc(100%-3px)] h-[calc(100%-3px)] rounded-[10px] bg-[#090D1C]/90 flex items-center justify-center relative">
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5"
          aria-hidden="true"
        >
          <defs>
            <linearGradient
              id="ddLogoGrad"
              x1="4"
              y1="6"
              x2="32"
              y2="30"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="50%" stopColor="#C084FC" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
          </defs>
          {/* Futuristic interlocked DD Monogram */}
          <path
            d="M6 9.5H13.5C17.4 9.5 20 12.1 20 16V20C20 23.9 17.4 26.5 13.5 26.5H6V9.5Z"
            stroke="url(#ddLogoGrad)"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M16.5 9.5H23.5C27.4 9.5 30 12.1 30 16V20C30 23.9 27.4 26.5 23.5 26.5H16.5"
            stroke="url(#ddLogoGrad)"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Subtle AI spark node */}
          <circle cx="11.5" cy="18" r="1.8" fill="#38BDF8" />
        </svg>
      </div>
    </div>
  );
}
