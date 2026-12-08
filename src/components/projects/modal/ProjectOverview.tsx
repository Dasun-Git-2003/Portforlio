"use client";

import { Target, Lightbulb, Users, Globe, Sparkles } from "lucide-react";
import type { ProjectData } from "@/data/projects";

interface ProjectOverviewProps {
  project: ProjectData;
}

export default function ProjectOverview({ project }: ProjectOverviewProps) {
  return (
    <section id="modal-sec-overview" className="scroll-mt-6 space-y-5">
      <div>
        <div className="flex items-center gap-2.5 mb-2.5">
          <span className="w-1 h-5 rounded-full bg-gradient-to-b from-[#C084FC] to-[#38BDF8]" />
          <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
            Project Overview
          </h3>
        </div>
        <p className="text-xs sm:text-sm text-[#CBD5E1] leading-relaxed">
          {project.fullDescription}
        </p>
      </div>

      {/* Two Highlighted Glassmorphism Cards: The Problem & The Solution */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div
          className="rounded-2xl p-4 sm:p-5"
          style={{
            background:
              "linear-gradient(145deg, rgba(16, 21, 42, 0.72) 0%, rgba(13, 18, 36, 0.88) 100%)",
            border: "1px solid rgba(168, 85, 247, 0.32)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.05)",
          }}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#9333EA]/18 border border-[#A855F7]/40 flex items-center justify-center shrink-0">
              <Target className="w-4 h-4 text-[#C084FC]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#F8FAFC] mb-1">
                The Problem
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {project.problemStatement}
              </p>
            </div>
          </div>
        </div>

        <div
          className="rounded-2xl p-4 sm:p-5"
          style={{
            background:
              "linear-gradient(145deg, rgba(16, 21, 42, 0.72) 0%, rgba(13, 18, 36, 0.88) 100%)",
            border: "1px solid rgba(56, 189, 248, 0.32)",
            boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.05)",
          }}
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-[#38BDF8]/14 border border-[#38BDF8]/38 flex items-center justify-center shrink-0">
              <Lightbulb className="w-4 h-4 text-[#38BDF8]" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#F8FAFC] mb-1">
                The Solution
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                {project.proposedSolution}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Objectives, Target Users & Real-World Applications */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
        <div
          className="rounded-2xl p-4"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(139, 92, 246, 0.22)",
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[#C084FC] mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Objectives</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
            {project.objectives.map((obj) => (
              <li key={obj} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#9333EA] mt-1.5 shrink-0" />
                <span>{obj}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-2xl p-4"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(139, 92, 246, 0.22)",
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[#38BDF8] mb-2">
            <Users className="w-3.5 h-3.5" />
            <span>Target Users</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
            {project.targetUsers.map((user) => (
              <li key={user} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38BDF8] mt-1.5 shrink-0" />
                <span>{user}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="rounded-2xl p-4"
          style={{
            background: "rgba(255, 255, 255, 0.03)",
            border: "1px solid rgba(139, 92, 246, 0.22)",
          }}
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[#A855F7] mb-2">
            <Globe className="w-3.5 h-3.5" />
            <span>Real-World Applications</span>
          </div>
          <ul className="space-y-1.5 text-xs text-[#CBD5E1]">
            {project.realWorldApplications.map((app) => (
              <li key={app} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#C084FC] mt-1.5 shrink-0" />
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
