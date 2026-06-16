"use client";

import { motion } from "framer-motion";
import { GraduationCap, Award, BookOpen, BrainCircuit, Rocket } from "lucide-react";

interface TimelineItem {
  year: string;
  title: string;
  subtitle: string;
  description: string;
  icon: "edu" | "cert" | "learn" | "research" | "project";
  bullets?: string[];
}

const items: TimelineItem[] = [
  {
    year: "2023 - Present",
    title: "Bachelor of Science in IT (Spec. Data Science)",
    subtitle: "Sri Lanka Institute of Information Technology (SLIIT)",
    description: "Pursuing specialized academic track in Data Science & Intelligent Systems. Gaining deep foundation in statistical modeling and algorithmic architectures.",
    icon: "edu",
    bullets: [
      "Machine Learning & Deep Learning architectures",
      "Predictive Data Analytics & Feature Engineering",
      "Software Engineering & Scalable Database Systems",
      "Advanced Statistics & Probability Theory",
    ],
  },
  {
    year: "2024",
    title: "IBM Data Science Professional Certificate",
    subtitle: "IBM / Coursera",
    description: "Completed comprehensive 10-course professional specialization covering data analysis, data visualization, machine learning models, and practical data challenges.",
    icon: "cert",
  },
  {
    year: "2024 - 2025",
    title: "Academic & Research Projects",
    subtitle: "SLIIT & Personal Research",
    description: "Spearheaded research and implementation of CardioShield, an AI-powered heart disease prediction model, and explored IoT sensor systems.",
    icon: "research",
    bullets: [
      "Developed custom heart disease prediction classifier using Scikit-Learn",
      "Designed and prototyped ESP32-based Smart Home IoT node networks",
      "Engineered file-based sorting/allocation algorithm structures in Java",
    ],
  },
  {
    year: "2025",
    title: "Technical Learning & Certifications Journey",
    subtitle: "Continuous Expansion",
    description: "Acquiring advanced mastery in deep learning frameworks (TensorFlow, Keras), vector databases, API architectures, and Next.js full-stack development.",
    icon: "learn",
  },
];

export default function Timeline() {
  const getIcon = (type: string) => {
    switch (type) {
      case "edu":
        return <GraduationCap className="w-5 h-5 text-cyan-400" />;
      case "cert":
        return <Award className="w-5 h-5 text-purple-400" />;
      case "research":
        return <BrainCircuit className="w-5 h-5 text-blue-400" />;
      case "learn":
        return <BookOpen className="w-5 h-5 text-indigo-400" />;
      default:
        return <Rocket className="w-5 h-5 text-slate-400" />;
    }
  };

  const getBorderColor = (type: string) => {
    switch (type) {
      case "edu":
        return "border-cyan-500/50 shadow-cyan-500/10";
      case "cert":
        return "border-purple-500/50 shadow-purple-500/10";
      case "research":
        return "border-blue-500/50 shadow-blue-500/10";
      case "learn":
        return "border-indigo-500/50 shadow-indigo-500/10";
      default:
        return "border-slate-500/50 shadow-slate-500/10";
    }
  };

  return (
    <div className="relative border-l-2 border-slate-800 max-w-4xl mx-auto pl-6 md:pl-10 space-y-12 py-4">
      {items.map((item, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: idx * 0.15 }}
          className="relative"
        >
          {/* Node Dot Icon */}
          <div
            className={`absolute -left-[45px] md:-left-[61px] top-1.5 w-10 h-10 rounded-full bg-slate-950 border-2 flex items-center justify-center shadow-lg ${getBorderColor(
              item.icon
            )}`}
          >
            {getIcon(item.icon)}
          </div>

          {/* Timeline Card */}
          <div className="glass-panel rounded-2xl p-6 md:p-8 border border-slate-800/60 hover:border-slate-800 transition-colors duration-300">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold tracking-tight text-white mt-1">
                  {item.title}
                </h3>
                <p className="text-slate-400 text-sm font-medium">
                  {item.subtitle}
                </p>
              </div>
            </div>

            <p className="text-slate-300 text-sm md:text-base leading-relaxed mb-4">
              {item.description}
            </p>

            {item.bullets && item.bullets.length > 0 && (
              <div className="border-t border-slate-800/60 pt-4 mt-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2">
                  Key Learnings & Focus Areas
                </h4>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs md:text-sm text-slate-300">
                  {item.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
