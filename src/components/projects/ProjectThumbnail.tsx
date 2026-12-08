"use client";

import type { ProjectVisualVariant } from "@/data/projects";

interface ProjectThumbnailProps {
  variant: ProjectVisualVariant;
  thumbnail?: string;
  title: string;
  large?: boolean;
}

/**
 * Compact cinematic 3D-perspective visuals matching the Featured Projects reference
 * for card side-by-side panels and gallery slides.
 */
export default function ProjectThumbnail({
  variant,
  thumbnail,
  title,
  large = false,
}: ProjectThumbnailProps) {
  if (variant === "image" && thumbnail) {
    return (
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={thumbnail}
          alt={title}
          loading="lazy"
          decoding="async"
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${
            large ? "rounded-2xl max-h-[380px] object-contain" : ""
          }`}
          style={
            large
              ? undefined
              : {
                  transform: "perspective(760px) rotateY(-8deg) rotateX(3deg)",
                  maskImage:
                    "linear-gradient(to right, transparent 0%, black 22%, black 95%, transparent 100%)",
                  WebkitMaskImage:
                    "linear-gradient(to right, transparent 0%, black 22%, black 95%, transparent 100%)",
                }
          }
        />
      </div>
    );
  }

  const scaleWrap = large ? "p-5 sm:p-8 min-h-[280px] sm:min-h-[340px]" : "p-2";

  switch (variant) {
    case "civilanka":
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scaleWrap}`}>
          {/* 3D Tilted Laptop Showing Municipal Dashboard + GIS Map */}
          <div
            className="relative w-full max-w-[320px] transition-transform duration-500 group-hover:scale-[1.04]"
            style={{
              transform: large
                ? "perspective(900px) rotateY(-6deg) rotateX(3deg)"
                : "perspective(720px) rotateY(-12deg) rotateX(5deg)",
            }}
          >
            {/* Laptop Screen */}
            <div
              className="rounded-t-xl border border-[#8B5CF6]/45 p-2 bg-[#090F22] shadow-[0_12px_36px_rgba(147,51,234,0.35)]"
            >
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[8px] font-mono font-bold text-[#F8FAFC]">
                  CiviLanka-AI
                </span>
                <span className="text-[7px] font-mono px-1.5 py-0.5 rounded bg-[#10B981]/20 text-[#34D399]">
                  GIS LIVE
                </span>
              </div>
              <div className="grid grid-cols-12 gap-1.5">
                {/* Left KPI sidebar */}
                <div className="col-span-4 space-y-1">
                  <div className="rounded bg-[#111936] p-1.5 border border-[#8B5CF6]/20">
                    <div className="text-[6.5px] text-[#94A3B8]">Triage</div>
                    <div className="text-[8px] font-bold text-[#38BDF8]">Multi-Agent</div>
                  </div>
                  <div className="rounded bg-[#111936] p-1.5 border border-[#8B5CF6]/20">
                    <div className="text-[6.5px] text-[#94A3B8]">BOQ &amp; SOP</div>
                    <div className="h-1 w-full rounded bg-[#1E293B] mt-1 overflow-hidden">
                      <div className="h-full w-4/5 bg-gradient-to-r from-[#9333EA] to-[#38BDF8]" />
                    </div>
                  </div>
                  <div className="rounded bg-[#111936] p-1.5 border border-[#8B5CF6]/20">
                    <div className="text-[6.5px] text-[#94A3B8]">Dispatch</div>
                    <div className="text-[7.5px] font-semibold text-[#C084FC]">Work Orders</div>
                  </div>
                </div>
                {/* Right GIS Map */}
                <div className="col-span-8 rounded bg-[#0E172E] border border-[#38BDF8]/25 relative overflow-hidden min-h-[82px]">
                  <svg viewBox="0 0 140 90" className="w-full h-full" aria-hidden="true">
                    <rect width="140" height="90" fill="#0B152A" />
                    <path d="M0 30 H140 M0 60 H140 M45 0 V90 M95 0 V90" stroke="#1E3A5F" strokeWidth="1.2" />
                    <path d="M22 72 L45 60 L95 60 L108 26" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 3" fill="none" />
                    <circle cx="22" cy="72" r="4" fill="#38BDF8" />
                    <circle cx="70" cy="48" r="6" fill="#F59E0B" fillOpacity="0.28" />
                    <circle cx="70" cy="48" r="3" fill="#F59E0B" />
                    <circle cx="108" cy="26" r="8" fill="#EF4444" fillOpacity="0.28" />
                    <circle cx="108" cy="26" r="3.5" fill="#EF4444" />
                  </svg>
                </div>
              </div>
            </div>
            {/* Laptop Base */}
            <div
              className="h-2.5 mx-[-6%] rounded-b-xl border-t border-[#38BDF8]/40"
              style={{
                background:
                  "linear-gradient(90deg, #1E1B4B 0%, #312E81 50%, #1E293B 100%)",
              }}
            />
          </div>
        </div>
      );

    case "rice":
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scaleWrap}`}>
          <div className="relative w-full max-w-[300px] flex items-center justify-center transition-transform duration-500 group-hover:scale-[1.04]">
            {/* Stylized Golden Rice Stalk & Grains SVG + AI Classifier Cards */}
            <svg viewBox="0 0 220 150" className="w-full h-auto" aria-hidden="true">
              <defs>
                <linearGradient id="grainGold" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FDE047" />
                  <stop offset="100%" stopColor="#CA8A04" />
                </linearGradient>
                <linearGradient id="stalkGreen" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#166534" stopOpacity="0.2" />
                </linearGradient>
              </defs>
              {/* Soft grain stalk silhouette */}
              <path d="M40 135 Q60 65 135 20" stroke="url(#stalkGreen)" strokeWidth="2.5" fill="none" />
              {[
                [76, 62, -32], [92, 49, -28], [108, 37, -24], [124, 27, -20],
                [66, 78, -36], [86, 68, 18], [102, 54, 20], [118, 42, 22],
              ].map(([cx, cy, rot], idx) => (
                <ellipse
                  key={idx}
                  cx={cx}
                  cy={cy}
                  rx="11"
                  ry="4.5"
                  fill="url(#grainGold)"
                  opacity="0.88"
                  transform={`rotate(${rot} ${cx} ${cy})`}
                />
              ))}
              {/* Grain cluster bottom */}
              {[
                [72, 118, 12], [86, 122, -18], [98, 115, 25], [82, 110, 4], [112, 120, -10],
              ].map(([cx, cy, rot], idx) => (
                <ellipse
                  key={idx}
                  cx={cx}
                  cy={cy}
                  rx="9"
                  ry="4"
                  fill="#FEF9C3"
                  opacity="0.9"
                  transform={`rotate(${rot} ${cx} ${cy})`}
                />
              ))}
            </svg>

            {/* Floating AI Classification Overlay */}
            <div className="absolute right-1 top-1/2 -translate-y-1/2 space-y-1.5 w-[112px]">
              <div className="rounded-lg bg-[#0A1024]/90 border border-[#22C55E]/45 px-2 py-1.5 backdrop-blur-md shadow-lg">
                <div className="flex items-center justify-between text-[8px] font-bold text-[#F8FAFC]">
                  <span>Morphology</span>
                  <span className="w-2 h-2 rounded-full bg-[#22C55E]" />
                </div>
                <div className="text-[7px] font-mono text-[#38BDF8] mt-0.5">
                  Tuned Classifier
                </div>
              </div>
              <div className="rounded-lg bg-[#0A1024]/90 border border-[#8B5CF6]/40 px-2 py-1.5 backdrop-blur-md shadow-lg">
                <div className="text-[7.5px] font-semibold text-[#E2E8F0]">
                  CV Evaluation
                </div>
                <div className="h-1 w-full rounded bg-[#1E293B] mt-1 overflow-hidden">
                  <div className="h-full w-5/6 bg-gradient-to-r from-[#9333EA] to-[#38BDF8]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    case "haircut":
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scaleWrap}`}>
          <div className="relative flex items-center gap-2 transition-transform duration-500 group-hover:scale-[1.04]">
            {/* Facial Landmark Mesh Viewfinder */}
            <div className="w-[106px] h-[112px] rounded-xl bg-[#090E22]/90 border border-[#38BDF8]/45 p-1.5 relative shadow-[0_0_24px_rgba(56,189,248,0.22)]">
              <svg viewBox="0 0 110 115" className="w-full h-full" aria-hidden="true">
                <path d="M12 20 V10 H22 M98 20 V10 H88 M12 95 V105 H22 M98 95 V105 H88" stroke="#38BDF8" strokeWidth="1.8" fill="none" />
                <path
                  d="M55 18 C74 18, 84 34, 82 58 C80 80, 69 96, 55 100 C41 96, 30 80, 28 58 C26 34, 36 18, 55 18 Z"
                  fill="rgba(147,51,234,0.12)"
                  stroke="#C084FC"
                  strokeWidth="1.4"
                  strokeDasharray="3 2"
                />
                <line x1="55" y1="18" x2="55" y2="100" stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.6" />
                <line x1="30" y1="50" x2="80" y2="50" stroke="#38BDF8" strokeWidth="0.8" strokeOpacity="0.6" />
                <polygon points="42,48 68,48 55,66" fill="none" stroke="#38BDF8" strokeWidth="0.9" />
                {[
                  [55, 18], [42, 48], [68, 48], [55, 66], [42, 82], [68, 82], [55, 100],
                ].map(([cx, cy], idx) => (
                  <circle key={idx} cx={cx} cy={cy} r="2.2" fill={idx % 2 === 0 ? "#38BDF8" : "#C084FC"} />
                ))}
              </svg>
            </div>
            {/* 3 Hairstyle Suggestion Tiles */}
            <div className="flex flex-col gap-1.5">
              {["Textured", "Tapered", "Layered"].map((style, i) => (
                <div
                  key={style}
                  className="px-2 py-1.5 rounded-lg bg-[#0D132B]/90 border border-[#8B5CF6]/40 text-center"
                >
                  <div className="text-[7.5px] font-bold text-[#F8FAFC]">{style}</div>
                  <div className="text-[6.5px] font-mono text-[#38BDF8]">
                    Match #{i + 1}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "heart":
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scaleWrap}`}>
          <div className="relative w-full max-w-[260px] flex flex-col items-center transition-transform duration-500 group-hover:scale-[1.04]">
            {/* Glowing Holographic Heart & ECG Wave */}
            <svg viewBox="0 0 220 120" className="w-full h-auto" aria-hidden="true">
              <defs>
                <linearGradient id="heartHolo" x1="70" y1="15" x2="150" y2="100" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#38BDF8" />
                  <stop offset="55%" stopColor="#9333EA" />
                  <stop offset="100%" stopColor="#F43F5E" />
                </linearGradient>
              </defs>
              {/* ECG Pulse Line */}
              <path
                d="M8 62 H64 L76 42 L86 84 L98 28 L108 74 L118 62 H212"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="1.8"
                strokeOpacity="0.85"
              />
              {/* Holographic Heart Emblem */}
              <path
                d="M110 96 C110 96 72 72 72 44 C72 28 84 18 96 18 C104 18 108 24 110 28 C112 24 116 18 124 18 C136 18 148 28 148 44 C148 72 110 96 110 96 Z"
                fill="url(#heartHolo)"
                fillOpacity="0.28"
                stroke="url(#heartHolo)"
                strokeWidth="2.2"
                style={{ filter: "drop-shadow(0 0 12px rgba(147,51,234,0.8))" }}
              />
            </svg>
            {/* Verified Model Pill */}
            <div className="rounded-lg bg-[#0A1024]/92 border border-[#F43F5E]/40 px-2.5 py-1.5 -mt-3 flex items-center gap-2 shadow-lg">
              <span className="w-2 h-2 rounded-full bg-[#38BDF8]" />
              <div className="text-[8px] font-mono text-[#F8FAFC]">
                RBF-SVM · <span className="text-[#38BDF8] font-bold">87%+ CV</span>
              </div>
            </div>
          </div>
        </div>
      );

    case "chronos":
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scaleWrap}`}>
          {/* 3D Tilted Laptop Showing Chronos-AI Schedule & Calendar */}
          <div
            className="relative w-full max-w-[310px] transition-transform duration-500 group-hover:scale-[1.04]"
            style={{
              transform: large
                ? "perspective(900px) rotateY(-6deg) rotateX(3deg)"
                : "perspective(720px) rotateY(-12deg) rotateX(5deg)",
            }}
          >
            <div className="rounded-t-xl border border-[#8B5CF6]/45 p-2 bg-[#090D22] shadow-[0_12px_34px_rgba(99,102,241,0.35)]">
              <div className="flex items-center justify-between mb-1.5 px-1">
                <span className="text-[8px] font-mono font-bold text-[#F8FAFC]">
                  Chronos-AI
                </span>
                <span className="text-[7px] font-mono text-[#818CF8]">
                  AGENT SYNCED
                </span>
              </div>
              <div className="grid grid-cols-12 gap-1.5">
                <div className="col-span-5 rounded bg-[#101633] p-1.5 border border-[#6366F1]/25">
                  <div className="grid grid-cols-5 gap-0.5">
                    {Array.from({ length: 15 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-2.5 rounded-[2px] ${
                          i === 6
                            ? "bg-[#38BDF8]"
                            : i === 9 || i === 12
                            ? "bg-[#9333EA]"
                            : "bg-[#1E293B]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
                <div className="col-span-7 space-y-1">
                  <div className="rounded bg-gradient-to-r from-[#6366F1]/30 to-[#38BDF8]/20 border border-[#818CF8]/35 px-1.5 py-1 text-[7px] font-semibold text-[#F8FAFC]">
                    09:00 · Deep Work Block
                  </div>
                  <div className="rounded bg-gradient-to-r from-[#9333EA]/30 to-[#7C3AED]/20 border border-[#C084FC]/35 px-1.5 py-1 text-[7px] font-semibold text-[#F8FAFC]">
                    14:00 · Auto-Reminder
                  </div>
                  <div className="rounded bg-[#101633] border border-[#38BDF8]/25 px-1.5 py-1 text-[7px] text-[#38BDF8]">
                    Email Draft Queued
                  </div>
                </div>
              </div>
            </div>
            <div
              className="h-2.5 mx-[-6%] rounded-b-xl border-t border-[#818CF8]/40"
              style={{
                background:
                  "linear-gradient(90deg, #1E1B4B 0%, #4338CA 50%, #1E293B 100%)",
              }}
            />
          </div>
        </div>
      );

    case "intellidoc":
      return (
        <div className={`relative w-full h-full flex items-center justify-center ${scaleWrap}`}>
          {/* Floating 3D PDF/DOCX Cards + Neural RAG Chat Bubble */}
          <div className="relative w-[170px] h-[126px] transition-transform duration-500 group-hover:scale-[1.05]">
            <div
              className="absolute left-2 top-3 w-16 h-20 rounded-lg bg-[#111834] border border-[#38BDF8]/45 p-1.5 shadow-[0_8px_24px_rgba(56,189,248,0.22)]"
              style={{ transform: "rotate(-10deg)" }}
            >
              <span className="text-[7px] font-mono font-bold px-1 py-0.5 rounded bg-[#9333EA]/30 text-[#E9D5FF]">
                PDF
              </span>
              <div className="mt-2 space-y-1">
                <div className="h-1 w-full rounded bg-[#38BDF8]/45" />
                <div className="h-1 w-4/5 rounded bg-[#94A3B8]/40" />
                <div className="h-1 w-3/4 rounded bg-[#C084FC]/45" />
              </div>
            </div>

            <div
              className="absolute right-1 top-1 w-16 h-20 rounded-lg bg-[#13183A] border border-[#C084FC]/45 p-1.5 shadow-[0_8px_24px_rgba(147,51,234,0.28)]"
              style={{ transform: "rotate(9deg)" }}
            >
              <span className="text-[7px] font-mono font-bold px-1 py-0.5 rounded bg-[#38BDF8]/25 text-[#BAE6FD]">
                DOC
              </span>
              <div className="mt-2 space-y-1">
                <div className="h-1 w-full rounded bg-[#C084FC]/50" />
                <div className="h-1 w-3/4 rounded bg-[#38BDF8]/45" />
                <div className="h-1 w-5/6 rounded bg-[#94A3B8]/40" />
              </div>
            </div>

            {/* Grounded RAG Citation Bubble */}
            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-[140px] rounded-xl bg-[#0B1024]/95 border border-[#8B5CF6]/55 px-2.5 py-2 shadow-[0_0_24px_rgba(147,51,234,0.4)]">
              <div className="flex items-center justify-between text-[7.5px] font-bold text-[#F8FAFC]">
                <span>RAG Answer</span>
                <span className="text-[6.5px] font-mono text-[#38BDF8]">[p.12]</span>
              </div>
              <div className="mt-1 h-1 w-full rounded bg-gradient-to-r from-[#38BDF8] to-[#9333EA]" />
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}
