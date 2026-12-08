"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Download, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/components/ThemeProvider";
import BrandLogo from "@/components/BrandLogo";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M12 2C6.477 2 2 6.59 2 12.253c0 4.53 2.865 8.374 6.839 9.73.5.095.683-.222.683-.492 0-.243-.009-.887-.014-1.74-2.782.619-3.369-1.375-3.369-1.375-.454-1.182-1.11-1.497-1.11-1.497-.908-.637.069-.624.069-.624 1.004.072 1.532 1.057 1.532 1.057.892 1.568 2.341 1.115 2.91.853.092-.663.35-1.115.636-1.371-2.221-.259-4.555-1.139-4.555-5.068 0-1.12.39-2.035 1.029-2.752-.103-.26-.446-1.303.098-2.716 0 0 .84-.276 2.75 1.051A9.35 9.35 0 0 1 12 6.844c.85.004 1.705.118 2.504.346 1.909-1.327 2.748-1.051 2.748-1.051.546 1.413.203 2.456.1 2.716.64.717 1.028 1.632 1.028 2.752 0 3.939-2.338 4.806-4.566 5.059.359.318.679.946.679 1.906 0 1.376-.012 2.486-.012 2.824 0 .273.18.592.688.491C19.138 20.623 22 16.78 22 12.253 22 6.59 17.523 2 12 2Z" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    {...props}
  >
    <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.16 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
  </svg>
);

interface NavLink {
  label: string;
  href: string;
}

const links: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

const GITHUB_URL = "https://github.com/Dasun-Git-2003";
const LINKEDIN_URL = "https://www.linkedin.com/in/dasun-dilshan-31a5b7277/";

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === "dark";

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 clickable"
      style={{
        border: isDark
          ? "1px solid rgba(168, 85, 247, 0.38)"
          : "1px solid rgba(99, 102, 241, 0.35)",
        background: isDark
          ? "rgba(17, 22, 46, 0.78)"
          : "rgba(238, 242, 255, 0.85)",
      }}
      whileTap={{ scale: 0.9 }}
      whileHover={{ scale: 1.07 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            <Sun className="w-4 h-4 text-[#FACC15]" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ rotate: 90, opacity: 0, scale: 0.6 }}
            animate={{ rotate: 0, opacity: 1, scale: 1 }}
            exit={{ rotate: -90, opacity: 0, scale: 0.6 }}
            transition={{ duration: 0.2 }}
            className="absolute"
          >
            <Moon className="w-4 h-4 text-[#6366F1]" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 180) {
        setActiveSection("");
        return;
      }

      let currentSection = "";
      const triggerY = 140;

      for (const link of links) {
        const id = link.href.substring(1);
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= triggerY && rect.bottom >= triggerY) {
            currentSection = `#${id}`;
            break;
          }
        }
      }

      if (currentSection) {
        setActiveSection(currentSection);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileMenuOpen(false);

    if (href === "#") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      setActiveSection("");
      return;
    }

    const target = document.querySelector(href);
    if (target) {
      const offsetTop =
        target.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: offsetTop, behavior: "smooth" });
      setActiveSection(href);
    }
  };

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
          scrolled ? "px-3 sm:px-6 pt-3" : "px-4 sm:px-6 pt-4"
        }`}
        initial={{ y: -90, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <nav
          aria-label="Primary navigation"
          className={`max-w-7xl mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "rounded-2xl px-4 sm:px-5 py-2.5 backdrop-blur-xl"
              : "rounded-2xl px-2 sm:px-3 py-2"
          }`}
          style={
            scrolled
              ? {
                  background:
                    "linear-gradient(125deg, rgba(13, 17, 38, 0.86) 0%, rgba(9, 13, 28, 0.84) 100%)",
                  border: "1px solid rgba(168, 85, 247, 0.28)",
                  boxShadow:
                    "0 14px 40px rgba(4, 7, 18, 0.72), 0 0 26px rgba(147, 51, 234, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.07)",
                }
              : undefined
          }
        >
          {/* Brand Logo */}
          <a
            href="#"
            onClick={(e) => scrollToSection(e, "#")}
            className="flex items-center gap-2.5 group clickable shrink-0"
          >
            <BrandLogo size="md" />
            <span className="font-[family-name:var(--font-display)] font-extrabold tracking-[-0.025em] text-[15px] sm:text-[17px] text-[#F8FAFC] transition-all duration-300">
              Dasun
              <span className="bg-gradient-to-r from-[#C084FC] via-[#A855F7] to-[#38BDF8] bg-clip-text text-transparent ml-1.5">
                Dilshan
              </span>
            </span>
          </a>

          {/* Center Floating Pill Nav Dock (Desktop) */}
          <div
            className="hidden lg:flex items-center gap-0.5 rounded-full p-1"
            style={{
              background: "rgba(15, 20, 42, 0.72)",
              border: "1px solid rgba(168, 85, 247, 0.22)",
              boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.05)",
            }}
          >
            {links.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => scrollToSection(e, link.href)}
                  className={`relative px-3.5 py-1.5 rounded-full font-[family-name:var(--font-heading)] text-[13.5px] font-semibold tracking-[0.015em] transition-colors duration-200 clickable ${
                    isActive
                      ? "text-[#FFFFFF]"
                      : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="navActivePill"
                      className="absolute inset-0 rounded-full -z-10"
                      style={{
                        background:
                          "linear-gradient(100deg, rgba(147,51,234,0.42) 0%, rgba(124,58,237,0.32) 55%, rgba(56,189,248,0.32) 100%)",
                        border: "1px solid rgba(192, 132, 252, 0.48)",
                        boxShadow: "0 0 16px rgba(147, 51, 234, 0.34)",
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                    />
                  )}
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Right Socials, Theme Toggle & CTA */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 clickable"
              style={{
                background: "rgba(17, 22, 46, 0.72)",
                border: "1px solid rgba(148, 163, 184, 0.2)",
              }}
            >
              <GithubIcon className="w-[17px] h-[17px]" />
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="w-9 h-9 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-[#38BDF8] transition-all duration-200 hover:-translate-y-0.5 clickable"
              style={{
                background: "rgba(17, 22, 46, 0.72)",
                border: "1px solid rgba(148, 163, 184, 0.2)",
              }}
            >
              <LinkedinIcon className="w-[17px] h-[17px]" />
            </a>

            <ThemeToggle />

            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, "#contact")}
              className="ml-1 inline-flex items-center gap-1.5 px-4 py-2 rounded-full font-[family-name:var(--font-heading)] text-[13px] font-bold tracking-[0.015em] text-[#FFFFFF] transition-all duration-200 hover:-translate-y-0.5 clickable"
              style={{
                background:
                  "linear-gradient(95deg, #A855F7 0%, #7C3AED 48%, #38BDF8 100%)",
                boxShadow:
                  "0 6px 20px rgba(147, 51, 234, 0.38), 0 0 14px rgba(56, 189, 248, 0.22)",
              }}
            >
              <span>Let&rsquo;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="w-9 h-9 rounded-xl flex items-center justify-center text-[#E2E8F0] hover:text-[#FFFFFF] transition-colors clickable"
              style={{
                background: "rgba(17, 22, 46, 0.8)",
                border: "1px solid rgba(168, 85, 247, 0.35)",
              }}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-30 pt-24 px-6 pb-8 lg:hidden flex flex-col justify-between backdrop-blur-2xl"
            style={{
              background:
                "linear-gradient(180deg, rgba(8, 11, 22, 0.97) 0%, rgba(12, 16, 36, 0.98) 100%)",
            }}
          >
            <div className="flex flex-col gap-2">
              {links.map((link) => {
                const isActive = activeSection === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => scrollToSection(e, link.href)}
                    className={`font-[family-name:var(--font-heading)] text-lg font-semibold tracking-[0.015em] px-4 py-3 rounded-xl transition-all ${
                      isActive
                        ? "text-[#FFFFFF]"
                        : "text-[#94A3B8] hover:text-[#F8FAFC]"
                    }`}
                    style={
                      isActive
                        ? {
                            background:
                              "linear-gradient(95deg, rgba(147,51,234,0.28) 0%, rgba(56,189,248,0.16) 100%)",
                            border: "1px solid rgba(192, 132, 252, 0.4)",
                          }
                        : undefined
                    }
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="flex flex-col gap-3">
              <div className="grid grid-cols-2 gap-3">
                <a
                  href="/Dasun_Dilshan.pdf"
                  download="Dasun_Dilshan.pdf"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-[family-name:var(--font-heading)] text-sm font-bold text-[#F8FAFC]"
                  style={{
                    background: "rgba(17, 22, 46, 0.85)",
                    border: "1px solid rgba(168, 85, 247, 0.42)",
                  }}
                >
                  <Download className="w-4 h-4 text-[#C084FC]" />
                  <span>CV</span>
                </a>
                <a
                  href="#contact"
                  onClick={(e) => scrollToSection(e, "#contact")}
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-xl font-[family-name:var(--font-heading)] text-sm font-bold text-[#FFFFFF]"
                  style={{
                    background:
                      "linear-gradient(95deg, #A855F7 0%, #7C3AED 50%, #38BDF8 100%)",
                    boxShadow: "0 8px 24px rgba(147, 51, 234, 0.35)",
                  }}
                >
                  <span>Let&rsquo;s Talk</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>

              <div className="flex justify-center items-center gap-4 pt-2">
                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#CBD5E1] hover:text-[#FFFFFF]"
                  style={{
                    background: "rgba(17, 22, 46, 0.8)",
                    border: "1px solid rgba(168, 85, 247, 0.3)",
                  }}
                >
                  <GithubIcon className="w-5 h-5" />
                </a>
                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="w-10 h-10 rounded-full flex items-center justify-center text-[#CBD5E1] hover:text-[#38BDF8]"
                  style={{
                    background: "rgba(17, 22, 46, 0.8)",
                    border: "1px solid rgba(56, 189, 248, 0.3)",
                  }}
                >
                  <LinkedinIcon className="w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
