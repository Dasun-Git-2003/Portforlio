"use client";

import type { ProjectFeatureItem } from "@/data/projects";
import ProjectFeatureCard from "./ProjectFeatureCard";

interface ProjectFeaturesProps {
  features: ProjectFeatureItem[];
}

export default function ProjectFeatures({ features }: ProjectFeaturesProps) {
  if (!features || features.length === 0) return null;

  return (
    <section id="modal-sec-features" className="scroll-mt-6">
      <div className="flex items-center gap-2.5 mb-4">
        <span className="w-1 h-5 rounded-full bg-gradient-to-b from-[#C084FC] to-[#38BDF8]" />
        <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC]">
          Key Features
        </h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {features.map((feature) => (
          <ProjectFeatureCard key={feature.title} feature={feature} />
        ))}
      </div>
    </section>
  );
}
