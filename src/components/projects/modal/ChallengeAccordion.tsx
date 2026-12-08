"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown, ShieldAlert, CheckCircle2, Lightbulb } from "lucide-react";
import type { ProjectChallengeItem } from "@/data/projects";

interface ChallengeAccordionProps {
  challenges: ProjectChallengeItem[];
}

export default function ChallengeAccordion({
  challenges,
}: ChallengeAccordionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  if (!challenges || challenges.length === 0) return null;

  return (
    <section id="modal-sec-challenges" className="scroll-mt-6 space-y-3.5">
      <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
        Challenges &amp; Solutions
      </h3>

      <div className="space-y-2.5">
        {challenges.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={item.challenge}
              className="rounded-2xl overflow-hidden transition-colors"
              style={{
                background: "rgba(16, 21, 42, 0.6)",
                border: isOpen
                  ? "1px solid rgba(168, 85, 247, 0.5)"
                  : "1px solid rgba(139, 92, 246, 0.24)",
              }}
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left clickable"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <ShieldAlert className="w-4 h-4 text-[#F472B6] shrink-0" />
                  <span className="text-xs sm:text-sm font-semibold text-[#F8FAFC]">
                    {item.challenge}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                    isOpen ? "rotate-180 text-[#38BDF8]" : ""
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { height: 0, opacity: 0 }
                    }
                    animate={{ height: "auto", opacity: 1 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { height: 0, opacity: 0 }
                    }
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-4 pb-4 pt-1 border-t border-[#8B5CF6]/15 space-y-2.5 text-xs sm:text-sm">
                      <p className="text-[#CBD5E1] leading-relaxed">
                        <strong className="text-[#38BDF8]">Solution: </strong>
                        {item.solution}
                      </p>
                      <p className="text-[#CBD5E1] leading-relaxed flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#34D399] mt-0.5 shrink-0" />
                        <span>
                          <strong className="text-[#F8FAFC]">Outcome: </strong>
                          {item.outcome}
                        </span>
                      </p>
                      <p className="text-[#94A3B8] leading-relaxed flex items-start gap-2">
                        <Lightbulb className="w-4 h-4 text-[#C084FC] mt-0.5 shrink-0" />
                        <span>
                          <strong className="text-[#E2E8F0]">
                            Lesson Learned:{" "}
                          </strong>
                          {item.lesson}
                        </span>
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </section>
  );
}
