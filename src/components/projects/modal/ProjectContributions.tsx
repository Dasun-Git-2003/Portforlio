"use client";

import {
  UserCheck,
  Users2,
  ShieldCheck,
  SlidersHorizontal,
  CheckCircle2,
  Cpu,
  Wrench,
  Award,
} from "lucide-react";
import type { ProjectContributionsData } from "@/data/projects";

interface ProjectContributionsProps {
  contributions: ProjectContributionsData;
  projectType: "Individual Project" | "Group Project";
}

export default function ProjectContributions({
  contributions,
  projectType,
}: ProjectContributionsProps) {
  return (
    <section id="modal-sec-contributions" className="scroll-mt-20 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-[#34D399]" aria-hidden="true" />
          <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
            My Contributions
          </h3>
        </div>

        {contributions.isVerified ? (
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-semibold px-2.5 py-1 rounded-full bg-[#10B981]/15 border border-[#10B981]/35 text-[#34D399]">
            <ShieldCheck className="w-3.5 h-3.5" />
            Verified Contributions
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-semibold px-2.5 py-1 rounded-full bg-[#F59E0B]/15 border border-[#F59E0B]/35 text-[#FBBF24]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Configurable · Pending Verification
          </span>
        )}
      </div>

      {/* Group Project Distinction Banner */}
      {projectType === "Group Project" && contributions.teamScopeSummary && (
        <div
          className="rounded-2xl p-4"
          style={{
            background: "rgba(56, 189, 248, 0.06)",
            border: "1px solid rgba(56, 189, 248, 0.28)",
          }}
        >
          <div className="flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-wider text-[#38BDF8] mb-1.5">
            <Users2 className="w-4 h-4" />
            <span>Overall Team Project Scope</span>
          </div>
          <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
            {contributions.teamScopeSummary}
          </p>
          {contributions.teamMembers && contributions.teamMembers.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-3">
              {contributions.teamMembers.map((member) => (
                <span
                  key={member}
                  className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#080B16] border border-[#38BDF8]/30 text-[#E2E8F0]"
                >
                  {member}
                </span>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Individual Ownership Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="rounded-2xl p-4 sm:p-5"
          style={{
            background: "rgba(16, 21, 42, 0.65)",
            border: "1px solid rgba(16, 185, 129, 0.32)",
          }}
        >
          <div className="text-[10.5px] font-mono uppercase tracking-wider text-[#34D399] mb-1">
            Individual Role
          </div>
          <div className="text-sm font-bold text-[#F8FAFC] mb-3">
            {contributions.role}
          </div>

          <div className="text-xs font-semibold text-[#C084FC] mb-2">
            Components Developed
          </div>
          <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
            {contributions.componentsDeveloped.map((comp) => (
              <li key={comp} className="flex items-start gap-2">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399] mt-0.5 shrink-0" />
                <span>{comp}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-2xl p-4 sm:p-5 space-y-3.5"
          style={{
            background: "rgba(16, 21, 42, 0.65)",
            border: "1px solid rgba(139, 92, 246, 0.28)",
          }}
        >
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] mb-1.5">
              <Wrench className="w-3.5 h-3.5" />
              <span>Technical Responsibilities &amp; Problems Solved</span>
            </div>
            <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
              {[...contributions.responsibilities, ...contributions.problemsSolved].map(
                (item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-1.5 shrink-0" />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
          </div>

          {contributions.algorithmsImplemented &&
            contributions.algorithmsImplemented.length > 0 && (
              <div>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#C084FC] mb-1.5">
                  <Cpu className="w-3.5 h-3.5" />
                  <span>Algorithms &amp; Pipelines</span>
                </div>
                <ul className="space-y-1 text-xs text-[#CBD5E1]">
                  {contributions.algorithmsImplemented.map((alg) => (
                    <li key={alg} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9333EA] mt-1.5 shrink-0" />
                      <span>{alg}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          {contributions.achievements && contributions.achievements.length > 0 && (
            <div>
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FDE047] mb-1.5">
                <Award className="w-3.5 h-3.5" />
                <span>Verified Achievements</span>
              </div>
              <ul className="space-y-1 text-xs text-[#CBD5E1]">
                {contributions.achievements.map((ach) => (
                  <li key={ach} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FDE047] mt-1.5 shrink-0" />
                    <span>{ach}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {contributions.teamCollaboration && (
        <p className="text-xs text-[#94A3B8] leading-relaxed">
          <strong className="text-[#CBD5E1]">Collaboration: </strong>
          {contributions.teamCollaboration}
        </p>
      )}

      {!contributions.isVerified && contributions.verificationNote && (
        <p className="text-[11px] text-[#FBBF24]/90 italic flex items-center gap-1.5">
          <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
          <span>{contributions.verificationNote}</span>
        </p>
      )}
    </section>
  );
}
