"use client";

import type { ProjectData, TechCategoryKey } from "@/data/projects";
import TechnologyBadge from "../TechnologyBadge";

const CATEGORY_ORDER: TechCategoryKey[] = [
  "Programming Languages",
  "Generative AI",
  "Machine Learning",
  "Deep Learning",
  "Frontend",
  "Backend",
  "Databases",
  "APIs & Integrations",
  "DevOps & Deployment",
  "Development Tools",
];

interface TechnologyStackProps {
  technologies: ProjectData["technologies"];
}

export default function TechnologyStack({
  technologies,
}: TechnologyStackProps) {
  const activeCategories = CATEGORY_ORDER.filter(
    (cat) => technologies[cat] && technologies[cat]!.length > 0
  );

  if (activeCategories.length === 0) return null;

  return (
    <section id="modal-sec-technologies" className="scroll-mt-20">
      <h3 className="font-[family-name:var(--font-heading)] text-lg sm:text-xl font-bold text-[#F8FAFC] mb-4">
        Technology Stack
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {activeCategories.map((category) => (
          <div
            key={category}
            className="rounded-2xl p-4"
            style={{
              background: "rgba(16, 21, 42, 0.55)",
              border: "1px solid rgba(139, 92, 246, 0.24)",
            }}
          >
            <h4 className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#C084FC] mb-3">
              {category}
            </h4>
            <div className="flex flex-wrap gap-2">
              {technologies[category]!.map((tech) => (
                <TechnologyBadge key={tech} name={tech} variant="pill" />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
