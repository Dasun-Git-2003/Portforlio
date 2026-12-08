"use client";

import type { CertificationIssuerLogo } from "@/data/certifications";

interface IssuerLogoTileProps {
  logo: CertificationIssuerLogo;
  issuer: string;
}

export default function IssuerLogoTile({ logo, issuer }: IssuerLogoTileProps) {
  switch (logo) {
    case "ibm":
      return (
        <div
          className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-2xl flex items-center justify-center shrink-0 overflow-hidden shadow-lg transition-transform duration-300 group-hover:scale-105"
          style={{
            background: "linear-gradient(145deg, #0072C6 0%, #00539A 100%)",
            boxShadow: "0 6px 20px rgba(0, 114, 198, 0.32)",
          }}
          aria-label={issuer}
        >
          {/* Classic IBM Striped Wordmark */}
          <svg
            viewBox="0 0 100 42"
            className="w-[62px] h-auto"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <defs>
              <mask id="ibmStripes">
                <rect width="100" height="42" fill="white" />
                {[5, 10, 15, 20, 25, 30, 35].map((y) => (
                  <rect key={y} x="0" y={y} width="100" height="2" fill="black" />
                ))}
              </mask>
            </defs>
            <text
              x="50"
              y="33"
              textAnchor="middle"
              fill="#FFFFFF"
              fontFamily="Georgia, 'Times New Roman', serif"
              fontWeight="900"
              fontSize="36"
              letterSpacing="1.5"
              mask="url(#ibmStripes)"
            >
              IBM
            </text>
          </svg>
        </div>
      );

    case "harvard":
      return (
        <div
          className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-2xl bg-[#FFFFFF] flex flex-col items-center justify-center p-2 shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105"
          aria-label={issuer}
        >
          <span className="text-[9.5px] font-serif font-extrabold tracking-[0.06em] text-[#1E1E1E] leading-none">
            HARVARD
          </span>
          <span className="text-[6.5px] font-serif font-semibold tracking-[0.12em] text-[#475569] leading-none mt-0.5 mb-1.5">
            UNIVERSITY
          </span>
          {/* Crimson Shield Crest */}
          <svg
            viewBox="0 0 36 40"
            className="w-7 h-8"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M3 4 H33 V20 C33 30 18 37 18 37 C18 37 3 30 3 20 Z"
              fill="#A51C30"
              stroke="#7A1322"
              strokeWidth="1.5"
            />
            {/* Three open book emblems */}
            <rect x="8" y="9" width="8" height="7" rx="1" fill="#FFFFFF" />
            <rect x="20" y="9" width="8" height="7" rx="1" fill="#FFFFFF" />
            <rect x="14" y="21" width="8" height="7" rx="1" fill="#FFFFFF" />
            <line x1="12" y1="9" x2="12" y2="16" stroke="#A51C30" strokeWidth="1" />
            <line x1="24" y1="9" x2="24" y2="16" stroke="#A51C30" strokeWidth="1" />
            <line x1="18" y1="21" x2="18" y2="28" stroke="#A51C30" strokeWidth="1" />
          </svg>
        </div>
      );

    case "sliit-code":
      return (
        <div
          className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-2xl bg-[#FFFFFF] flex flex-col items-center justify-center p-2 shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105"
          aria-label={issuer}
        >
          <span className="text-[17px] font-black tracking-tight text-[#0F2C67] leading-none">
            SLIIT
          </span>
          <span className="text-[15px] font-extrabold tracking-wide text-[#0284C7] leading-none mt-1">
            CODE
          </span>
          <span className="w-8 h-[2.5px] rounded-full bg-gradient-to-r from-[#0F2C67] to-[#0284C7] mt-1.5" />
        </div>
      );

    case "kaggle":
      return (
        <div
          className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-2xl bg-[#FFFFFF] flex items-center justify-center p-2.5 shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105"
          aria-label={issuer}
        >
          {/* Official Kaggle Cyan Wordmark */}
          <span
            className="text-[20px] sm:text-[22px] font-bold tracking-tight leading-none"
            style={{ color: "#20BEFF", fontFamily: "var(--font-outfit), sans-serif" }}
          >
            kaggle
          </span>
        </div>
      );

    case "microsoft":
      return (
        <div
          className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-2xl bg-[#FFFFFF] flex flex-col items-center justify-center gap-1.5 p-2 shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105"
          aria-label={issuer}
        >
          {/* Official 4-Square Microsoft Logo */}
          <div className="grid grid-cols-2 gap-[2.5px] w-7 h-7">
            <span className="bg-[#F25022] rounded-[1px]" />
            <span className="bg-[#7FBA00] rounded-[1px]" />
            <span className="bg-[#00A4EF] rounded-[1px]" />
            <span className="bg-[#FFB900] rounded-[1px]" />
          </div>
          <span className="text-[10.5px] font-semibold tracking-tight text-[#5E5E5E] leading-none">
            Microsoft
          </span>
        </div>
      );

    case "umich":
      return (
        <div
          className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-2xl flex flex-col items-center justify-center p-2 shrink-0 shadow-lg transition-transform duration-300 group-hover:scale-105"
          style={{
            background: "linear-gradient(145deg, #00274C 0%, #001B36 100%)",
            border: "1px solid rgba(255, 203, 5, 0.28)",
          }}
          aria-label={issuer}
        >
          {/* Iconic Block M in Maize */}
          <span
            className="text-[30px] font-serif font-black leading-none"
            style={{ color: "#FFCB05" }}
          >
            M
          </span>
          <span className="text-[6.2px] font-bold tracking-[0.06em] text-[#FFFFFF] text-center leading-tight mt-1">
            UNIVERSITY OF
            <br />
            MICHIGAN
          </span>
        </div>
      );
  }
}
