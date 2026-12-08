"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  Download,
  ExternalLink,
  FlaskConical,
  Mail,
  MapPin,
  Send,
  Users,
} from "lucide-react";
import {
  CONTACT_INFO,
  collaborationPillars,
  contactChannels,
} from "@/data/contact";
import ContactHologramVisual from "./ContactHologramVisual";
import SriLankaFlag from "./SriLankaFlag";
import SriLankaSkyline from "./SriLankaSkyline";

const PILLAR_ICONS = {
  Briefcase,
  Users,
  FlaskConical,
} as const;

function GitHubMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.53 2.865 8.374 6.839 9.73.5.095.683-.222.683-.492 0-.243-.009-.887-.014-1.74-2.782.619-3.369-1.375-3.369-1.375-.454-1.182-1.11-1.497-1.11-1.497-.908-.637.069-.624.069-.624 1.004.072 1.532 1.057 1.532 1.057.892 1.568 2.341 1.115 2.91.853.092-.663.35-1.115.636-1.371-2.221-.259-4.555-1.139-4.555-5.068 0-1.12.39-2.035 1.029-2.752-.103-.26-.446-1.303.098-2.716 0 0 .84-.276 2.75 1.051A9.35 9.35 0 0 1 12 6.844c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.051 2.748-1.051.546 1.413.203 2.456.1 2.716.64.717 1.028 1.632 1.028 2.752 0 3.939-2.338 4.806-4.566 5.059.359.318.679.946.679 1.906 0 1.376-.012 2.486-.012 2.824 0 .273.18.592.688.491C19.138 20.623 22 16.78 22 12.253 22 6.59 17.523 2 12 2Z" />
    </svg>
  );
}

function LinkedInMark({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
    </svg>
  );
}

function WhatsAppMark({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12.031 2C6.506 2 2.01 6.494 2.01 12.02c0 1.766.462 3.49 1.339 5.01L2 22l5.106-1.338A9.97 9.97 0 0 0 12.031 22c5.524 0 10.02-4.494 10.02-10.02 0-2.677-1.043-5.193-2.936-7.086A9.956 9.956 0 0 0 12.031 2Zm5.875 14.23c-.248.698-1.445 1.334-1.995 1.416-.508.076-1.15.108-1.855-.117-.428-.136-.978-.318-1.685-.623-2.966-1.281-4.902-4.277-5.05-4.474-.148-.198-1.206-1.604-1.206-3.06 0-1.456.763-2.172 1.033-2.468.271-.296.591-.37.788-.37.197 0 .394.002.567.01.182.009.426-.069.666.508.248.593.84 2.049.914 2.197.074.148.123.321.025.518-.099.197-.148.32-.296.493-.148.173-.311.386-.444.518-.148.148-.302.309-.13.605.173.296.767 1.265 1.647 2.049 1.132 1.01 2.086 1.323 2.382 1.471.296.148.469.123.642-.074.173-.197.74-.863.937-1.159.197-.296.394-.247.666-.148.271.099 1.726.814 2.022.962.296.148.493.222.567.345.074.124.074.716-.174 1.414Z" />
    </svg>
  );
}

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API fallback if permissions restrict clipboard writes
      const input = document.createElement("input");
      input.value = CONTACT_INFO.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand("copy");
      document.body.removeChild(input);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    }
  };

  return (
    <section
      id="contact"
      aria-label="Get In Touch"
      className="relative py-24 px-5 sm:px-8 bg-[#080B16] overflow-hidden"
    >
      {/* Atmospheric Background Matching Reference & Portfolio Design System */}
      <div
        className="absolute inset-0 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 62% 45%, #11162E 0%, #080B16 68%, #060913 100%)",
          }}
        />
        <div
          className="absolute -top-20 -left-16 w-[380px] h-[380px] rounded-full blur-[110px] opacity-30"
          style={{
            background:
              "radial-gradient(circle, rgba(168,85,247,0.6) 0%, transparent 74%)",
          }}
        />
        <div
          className="absolute -bottom-24 -right-12 w-[420px] h-[420px] rounded-full blur-[115px] opacity-28"
          style={{
            background:
              "radial-gradient(circle, rgba(56,189,248,0.48) 0%, rgba(147,51,234,0.34) 52%, transparent 76%)",
          }}
        />

        {/* Upper-Right & Lower-Left Subtle Dot Matrix */}
        <div
          className="absolute top-10 right-6 w-40 h-24 opacity-45"
          style={{
            backgroundImage:
              "radial-gradient(rgba(139, 92, 246, 0.72) 1.25px, transparent 1.25px)",
            backgroundSize: "16px 16px",
            maskImage:
              "radial-gradient(circle at top right, black 25%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(circle at top right, black 25%, transparent 78%)",
          }}
        />
        <div
          className="absolute bottom-8 left-6 w-40 h-20 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(139, 92, 246, 0.68) 1.25px, transparent 1.25px)",
            backgroundSize: "16px 16px",
            maskImage:
              "radial-gradient(circle at bottom left, black 20%, transparent 76%)",
            WebkitMaskImage:
              "radial-gradient(circle at bottom left, black 20%, transparent 76%)",
          }}
        />

        {/* Sweeping Top-Left & Bottom-Right Orbital Light Curves */}
        <svg
          viewBox="0 0 1440 760"
          fill="none"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full opacity-58"
        >
          <defs>
            <linearGradient
              id="contactCurveTL"
              x1="0"
              y1="0"
              x2="240"
              y2="190"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#A855F7" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </linearGradient>
            <linearGradient
              id="contactCurveBR"
              x1="1120"
              y1="620"
              x2="1440"
              y2="760"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M -20 175 Q 95 95 185 -10"
            stroke="url(#contactCurveTL)"
            strokeWidth="2"
          />
          <path
            d="M 1160 770 Q 1310 675 1460 590"
            stroke="url(#contactCurveBR)"
            strokeWidth="2"
          />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[46fr_54fr] gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Heading, 4 Contact Cards, and Glowing Sri Lanka Skyline */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            {/* Eyebrow Badge */}
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.22em] text-[#A855F7] mb-3.5">
              <Send className="w-4 h-4 text-[#C084FC]" aria-hidden="true" />
              <span>{CONTACT_INFO.badge}</span>
            </div>

            {/* Bold Two-Line Heading */}
            <h2
              className="font-[family-name:var(--font-heading)] font-extrabold tracking-tight leading-[1.1] mb-4"
              style={{ fontSize: "clamp(2.15rem, 4.2vw, 3.25rem)" }}
            >
              <span className="block text-[#F8FAFC]">
                {CONTACT_INFO.headingLine1}
              </span>
              <span className="text-[#F8FAFC]">
                {CONTACT_INFO.headingLine2Prefix}{" "}
              </span>
              <span
                className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#9333EA] bg-clip-text text-transparent"
                style={{
                  filter: "drop-shadow(0 0 18px rgba(147, 51, 234, 0.45))",
                }}
              >
                {CONTACT_INFO.headingLine2Accent}
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-[15.5px] text-[#CBD5E1]/85 max-w-lg leading-relaxed mb-7">
              {CONTACT_INFO.subtitle}
            </p>

            {/* 4 Stacked Contact Cards */}
            <div className="space-y-3.5">
              {contactChannels.map((channel) => {
                const isBlue = channel.accent === "blue";

                const cardInner = (
                  <div
                    className="rounded-[17px] px-4 py-3 sm:px-4.5 sm:py-3.5 flex items-center justify-between gap-3.5 transition-all duration-300 relative overflow-hidden"
                    style={{
                      background: isBlue
                        ? "linear-gradient(125deg, #101A36 0%, #0D142B 58%, #0C1327 100%)"
                        : "linear-gradient(125deg, #141230 0%, #0F1228 58%, #0C1023 100%)",
                      boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    {/* Hover Ambient Highlight */}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        background: isBlue
                          ? "radial-gradient(ellipse 60% 80% at 15% 50%, rgba(56,189,248,0.16) 0%, transparent 72%)"
                          : "radial-gradient(ellipse 60% 80% at 15% 50%, rgba(168,85,247,0.16) 0%, transparent 72%)",
                      }}
                      aria-hidden="true"
                    />

                    {/* Left Icon Circle + Text */}
                    <div className="relative z-10 flex items-center gap-3.5 min-w-0">
                      <div
                        className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                        style={
                          isBlue
                            ? {
                                background:
                                  "radial-gradient(circle at 35% 30%, #0EA5E9 0%, #0369A1 72%, #0C4A6E 100%)",
                                border: "1.25px solid rgba(125, 211, 252, 0.65)",
                                boxShadow:
                                  "0 0 18px rgba(14, 165, 233, 0.45)",
                              }
                            : {
                                background:
                                  "radial-gradient(circle at 35% 30%, rgba(168,85,247,0.34) 0%, rgba(88,28,135,0.28) 72%, rgba(30,27,75,0.6) 100%)",
                                border: "1.25px solid rgba(192, 132, 252, 0.55)",
                                boxShadow:
                                  "0 0 18px rgba(147, 51, 234, 0.35)",
                              }
                        }
                      >
                        {channel.id === "email" && (
                          <Mail className="w-5 h-5 text-[#E9D5FF]" aria-hidden="true" />
                        )}
                        {channel.id === "linkedin" && (
                          <LinkedInMark className="w-5 h-5 text-[#FFFFFF]" />
                        )}
                        {channel.id === "github" && (
                          <GitHubMark className="w-5 h-5 text-[#F3E8FF]" />
                        )}
                        {channel.id === "location" && (
                          <MapPin className="w-5 h-5 text-[#E9D5FF]" aria-hidden="true" />
                        )}
                      </div>

                      <div className="min-w-0">
                        <span className="block font-[family-name:var(--font-heading)] text-[14.5px] font-bold text-[#F8FAFC] leading-tight">
                          {channel.label}
                        </span>
                        <span className="block text-xs sm:text-[13.5px] text-[#CBD5E1]/85 truncate mt-0.5">
                          {channel.value}
                        </span>
                      </div>
                    </div>

                    {/* Right Action Affordance */}
                    <div className="relative z-10 shrink-0 flex items-center">
                      {channel.copyable && (
                        <button
                          type="button"
                          onClick={handleCopyEmail}
                          aria-label={
                            copiedEmail
                              ? "Email copied to clipboard"
                              : "Copy email address"
                          }
                          title={copiedEmail ? "Copied!" : "Copy email"}
                          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 clickable"
                          style={{
                            background: copiedEmail
                              ? "rgba(16, 185, 129, 0.18)"
                              : "rgba(139, 92, 246, 0.14)",
                            border: copiedEmail
                              ? "1px solid rgba(52, 211, 153, 0.55)"
                              : "1px solid rgba(168, 85, 247, 0.36)",
                          }}
                        >
                          {copiedEmail ? (
                            <Check className="w-4 h-4 text-[#34D399]" />
                          ) : (
                            <Copy className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#F8FAFC]" />
                          )}
                        </button>
                      )}

                      {channel.external && (
                        <span
                          className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200"
                          style={{
                            background: "rgba(139, 92, 246, 0.12)",
                            border: "1px solid rgba(168, 85, 247, 0.32)",
                          }}
                          aria-hidden="true"
                        >
                          <ExternalLink className="w-4 h-4 text-[#CBD5E1] group-hover:text-[#F8FAFC] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </span>
                      )}

                      {channel.id === "location" && (
                        <SriLankaFlag className="w-9 h-[22px]" />
                      )}
                    </div>
                  </div>
                );

                const borderStyle = {
                  background: isBlue
                    ? "linear-gradient(115deg, rgba(56,189,248,0.68) 0%, rgba(139,92,246,0.34) 55%, rgba(168,85,247,0.52) 100%)"
                    : "linear-gradient(115deg, rgba(168,85,247,0.65) 0%, rgba(139,92,246,0.28) 55%, rgba(56,189,248,0.42) 100%)",
                  boxShadow: "0 10px 26px rgba(8, 11, 22, 0.65)",
                };

                if (channel.href) {
                  return (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={channel.external ? "_blank" : undefined}
                      rel={channel.external ? "noopener noreferrer" : undefined}
                      className="group block rounded-[18px] p-[1.25px] transition-transform duration-300 hover:-translate-y-0.5 clickable"
                      style={borderStyle}
                    >
                      {cardInner}
                    </a>
                  );
                }

                return (
                  <div
                    key={channel.id}
                    className="group rounded-[18px] p-[1.25px]"
                    style={borderStyle}
                  >
                    {cardInner}
                  </div>
                );
              })}
            </div>

            {/* Glowing Sri Lanka Skyline Silhouette (Colombo + Lotus Tower + Sigiriya) */}
            <div className="mt-5">
              <SriLankaSkyline />
            </div>
          </motion.div>

          {/* RIGHT COLUMN: Large Glowing Holographic Showcase & Collaboration Card */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-[28px] p-[1.5px] relative"
            style={{
              background:
                "linear-gradient(140deg, rgba(192,132,252,0.88) 0%, rgba(147,51,234,0.45) 38%, rgba(56,189,248,0.72) 72%, rgba(168,85,247,0.85) 100%)",
              boxShadow:
                "0 22px 58px rgba(8, 11, 22, 0.85), 0 0 42px rgba(147, 51, 234, 0.24)",
            }}
          >
            <div
              className="rounded-[26.5px] p-5 sm:p-7 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(175deg, #10142C 0%, #0B0F22 52%, #0D1127 100%)",
                boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)",
              }}
            >
              {/* Top-Left Subtle Purple Inner Corner Glow */}
              <div
                className="absolute -top-12 -left-12 w-56 h-56 rounded-full blur-[70px] opacity-35 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(circle, rgba(168,85,247,0.7) 0%, transparent 72%)",
                }}
                aria-hidden="true"
              />

              {/* Animated 3D Holographic AI Brain + AI Chip Centerpiece */}
              <div className="relative z-10 mb-3">
                <ContactHologramVisual />
              </div>

              {/* 3 Horizontal Collaboration Focus Rows */}
              <div className="relative z-10 space-y-3 mb-5">
                {collaborationPillars.map((pillar) => {
                  const Icon = PILLAR_ICONS[pillar.icon];
                  return (
                    <div
                      key={pillar.id}
                      className="rounded-[16px] px-4 py-3.5 flex items-center gap-4 transition-all duration-300 hover:border-[#C084FC]/50"
                      style={{
                        background:
                          "linear-gradient(125deg, rgba(22, 22, 52, 0.86) 0%, rgba(13, 18, 40, 0.84) 100%)",
                        border: "1px solid rgba(139, 92, 246, 0.34)",
                        boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                      }}
                    >
                      {/* Icon Box */}
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(147,51,234,0.24) 0%, rgba(56,189,248,0.12) 100%)",
                          border: "1px solid rgba(168, 85, 247, 0.44)",
                          boxShadow: "0 0 14px rgba(147, 51, 234, 0.24)",
                        }}
                      >
                        <Icon
                          className="w-4.5 h-4.5 text-[#C084FC]"
                          aria-hidden="true"
                        />
                      </div>

                      {/* Vertical Hairline Divider */}
                      <div
                        className="w-px h-9 shrink-0 bg-gradient-to-b from-transparent via-[#A855F7]/50 to-transparent"
                        aria-hidden="true"
                      />

                      {/* Pillar Text */}
                      <div className="min-w-0">
                        <h3 className="font-[family-name:var(--font-heading)] text-[15px] sm:text-base font-bold text-[#F8FAFC] leading-snug">
                          {pillar.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] text-[#94A3B8] leading-snug mt-0.5">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bottom Dual CTA Buttons */}
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Download My CV */}
                <a
                  href={CONTACT_INFO.cvHref}
                  download={CONTACT_INFO.cvFilename}
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-[14px] font-[family-name:var(--font-heading)] text-sm font-bold text-[#FFFFFF] transition-all duration-300 hover:-translate-y-0.5 clickable"
                  style={{
                    background:
                      "linear-gradient(95deg, #A855F7 0%, #7C3AED 45%, #38BDF8 100%)",
                    boxShadow:
                      "0 8px 26px rgba(147, 51, 234, 0.45), 0 0 20px rgba(56, 189, 248, 0.28)",
                  }}
                >
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>Download My CV</span>
                </a>

                {/* Connect on WhatsApp */}
                <a
                  href={CONTACT_INFO.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-[14px] font-[family-name:var(--font-heading)] text-sm font-bold text-[#F8FAFC] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#34D399]/75 clickable"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(16, 23, 52, 0.92) 0%, rgba(12, 17, 38, 0.95) 100%)",
                    border: "1.25px solid rgba(168, 85, 247, 0.58)",
                    boxShadow:
                      "0 8px 22px rgba(8, 11, 22, 0.6), inset 0 1px 0 rgba(255,255,255,0.08)",
                  }}
                >
                  <WhatsAppMark className="w-4 h-4 text-[#25D366] shrink-0" />
                  <span>Connect on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 text-[#C084FC] shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
