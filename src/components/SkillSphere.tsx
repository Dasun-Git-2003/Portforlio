"use client";

import { useState } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion";
import { Code2, Database, BrainCircuit, Globe, Wrench } from "lucide-react";

interface Skill {
  name: string;
  icon: string;
}

interface SkillCategory {
  id: string;
  label: string;
  description: string;
  icon: React.ReactNode;
  gradient: string;
  glow: string;
  border: string;
  skills: Skill[];
}

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const categories: SkillCategory[] = [
  {
    id: "programming",
    label: "Languages",
    description: "Core programming languages I work with daily",
    icon: <Code2 className="w-4 h-4" />,
    gradient: "from-blue-500 via-indigo-500 to-violet-600",
    glow: "59,130,246",
    border: "rgba(99,102,241,0.6)",
    skills: [
      { name: "Python",      icon: `${DI}/python/python-original.svg` },
      { name: "Java",        icon: `${DI}/java/java-original.svg` },
      { name: "JavaScript",  icon: `${DI}/javascript/javascript-original.svg` },
      { name: "TypeScript",  icon: `${DI}/typescript/typescript-original.svg` },
      { name: "SQL",         icon: `${DI}/mysql/mysql-original.svg` },
      { name: "HTML5",       icon: `${DI}/html5/html5-original.svg` },
      { name: "CSS3",        icon: `${DI}/css3/css3-original.svg` },
      { name: "R",           icon: `${DI}/r/r-original.svg` },
    ],
  },
  {
    id: "ds",
    label: "Data Science",
    description: "Libraries & platforms for data analysis and visualization",
    icon: <Database className="w-4 h-4" />,
    gradient: "from-cyan-400 via-sky-500 to-blue-600",
    glow: "6,182,212",
    border: "rgba(6,182,212,0.6)",
    skills: [
      { name: "Pandas",       icon: `${DI}/pandas/pandas-original.svg` },
      { name: "NumPy",        icon: `${DI}/numpy/numpy-original.svg` },
      { name: "Matplotlib",   icon: `${DI}/matplotlib/matplotlib-original.svg` },
      { name: "Jupyter",      icon: `${DI}/jupyter/jupyter-original.svg` },
      { name: "Google Colab", icon: `${DI}/google/google-original.svg` },
      { name: "Kaggle",       icon: `${DI}/kaggle/kaggle-original.svg` },
      { name: "Plotly",       icon: `${DI}/plotly/plotly-original.svg` },
      { name: "Spark",        icon: `${DI}/apachespark/apachespark-original.svg` },
    ],
  },
  {
    id: "aiml",
    label: "AI & ML",
    description: "Frameworks and tools for machine learning & deep learning",
    icon: <BrainCircuit className="w-4 h-4" />,
    gradient: "from-purple-500 via-violet-500 to-pink-500",
    glow: "139,92,246",
    border: "rgba(139,92,246,0.6)",
    skills: [
      { name: "Scikit-Learn",  icon: `${DI}/scikitlearn/scikitlearn-original.svg` },
      { name: "TensorFlow",    icon: `${DI}/tensorflow/tensorflow-original.svg` },
      { name: "Keras",         icon: `${DI}/keras/keras-original.svg` },
      { name: "PyTorch",       icon: `${DI}/pytorch/pytorch-original.svg` },
      { name: "OpenCV",        icon: `${DI}/opencv/opencv-original.svg` },
      { name: "Hugging Face",  icon: `${DI}/huggingface/huggingface-original.svg` },
    ],
  },
  {
    id: "web",
    label: "Web Dev",
    description: "Full-stack development frameworks and databases",
    icon: <Globe className="w-4 h-4" />,
    gradient: "from-pink-500 via-rose-500 to-orange-500",
    glow: "236,72,153",
    border: "rgba(236,72,153,0.6)",
    skills: [
      { name: "React",        icon: `${DI}/react/react-original.svg` },
      { name: "Next.js",      icon: `${DI}/nextjs/nextjs-original.svg` },
      { name: "Node.js",      icon: `${DI}/nodejs/nodejs-original.svg` },
      { name: "Express",      icon: `${DI}/express/express-original.svg` },
      { name: "MongoDB",      icon: `${DI}/mongodb/mongodb-original.svg` },
      { name: "MySQL",        icon: `${DI}/mysql/mysql-original.svg` },
      { name: "Tailwind",     icon: `${DI}/tailwindcss/tailwindcss-original.svg` },
      { name: "Spring Boot",  icon: `${DI}/spring/spring-original.svg` },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    description: "Development tools, IDEs and DevOps essentials",
    icon: <Wrench className="w-4 h-4" />,
    gradient: "from-emerald-400 via-teal-500 to-cyan-600",
    glow: "20,184,166",
    border: "rgba(20,184,166,0.6)",
    skills: [
      { name: "Git",       icon: `${DI}/git/git-original.svg` },
      { name: "GitHub",    icon: `${DI}/github/github-original.svg` },
      { name: "VS Code",   icon: `${DI}/vscode/vscode-original.svg` },
      { name: "IntelliJ",  icon: `${DI}/intellij/intellij-original.svg` },
      { name: "PyCharm",   icon: `${DI}/pycharm/pycharm-original.svg` },
      { name: "Docker",    icon: `${DI}/docker/docker-original.svg` },
      { name: "Postman",   icon: `${DI}/postman/postman-original.svg` },
      { name: "Linux",     icon: `${DI}/linux/linux-original.svg` },
    ],
  },
];

// Stagger container for children
const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.055, delayChildren: 0.05 },
  },
  exit: {
    transition: { staggerChildren: 0.03, staggerDirection: -1 },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 22, scale: 0.85 },
  show:   { opacity: 1, y: 0,  scale: 1,    transition: { type: "spring", stiffness: 260, damping: 20 } },
  exit:   { opacity: 0, y: -10, scale: 0.9, transition: { duration: 0.15 } },
};

export default function SkillSphere() {
  const [activeTab, setActiveTab] = useState("programming");
  const cat = categories.find((c) => c.id === activeTab)!;

  return (
    <div className="max-w-5xl mx-auto px-4">

      {/* ── Tab Bar ──────────────────────────────────── */}
      <div className="relative flex flex-wrap justify-center gap-2 mb-12">
        {categories.map((c) => {
          const isActive = c.id === activeTab;
          return (
            <button
              key={c.id}
              id={`skill-tab-${c.id}`}
              onClick={() => setActiveTab(c.id)}
              className="relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-200 clickable overflow-hidden"
              style={{
                color: isActive ? "#fff" : "#94a3b8",
                border: isActive ? "1px solid transparent" : "1px solid rgba(255,255,255,0.07)",
                background: isActive ? "transparent" : "rgba(255,255,255,0.03)",
              }}
            >
              {/* animated gradient bg for active */}
              {isActive && (
                <motion.span
                  layoutId="activeTabBg"
                  className={`absolute inset-0 bg-gradient-to-r ${c.gradient} rounded-full`}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                {c.icon}
                {c.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Main Panel ───────────────────────────────── */}
      <div
        className="relative rounded-3xl overflow-hidden"
        style={{
          background: "rgba(10,6,22,0.55)",
          border: "1px solid rgba(255,255,255,0.06)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
        }}
      >
        {/* Animated corner glows */}
        <motion.div
          key={`glow-tr-${activeTab}`}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-[90px] pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(${cat.glow},0.25) 0%, transparent 70%)` }}
        />
        <motion.div
          key={`glow-bl-${activeTab}`}
          animate={{ opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-[90px] pointer-events-none"
          style={{ background: `radial-gradient(circle, rgba(${cat.glow},0.18) 0%, transparent 70%)` }}
        />

        {/* Header strip */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`header-${activeTab}`}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 12 }}
            transition={{ duration: 0.25 }}
            className="relative flex items-center gap-4 px-8 pt-8 pb-6"
          >
            <div
              className={`p-3 rounded-2xl bg-gradient-to-br ${cat.gradient} shadow-lg`}
              style={{ boxShadow: `0 4px 20px rgba(${cat.glow},0.4)` }}
            >
              <span className="text-white [&>svg]:w-5 [&>svg]:h-5">{cat.icon}</span>
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">{cat.label}</h3>
              <p className="text-slate-400 text-sm">{cat.description}</p>
            </div>
            {/* skill count badge */}
            <span
              className="ml-auto text-xs font-bold px-3 py-1 rounded-full"
              style={{
                background: `rgba(${cat.glow},0.15)`,
                color: `rgba(${cat.glow},1)`,
                border: `1px solid rgba(${cat.glow},0.3)`,
              }}
            >
              {cat.skills.length} skills
            </span>
          </motion.div>
        </AnimatePresence>

        {/* Divider */}
        <div
          className="mx-8 mb-8 h-px"
          style={{ background: `linear-gradient(to right, rgba(${cat.glow},0.5), transparent)` }}
        />

        {/* Icon grid */}
        <div className="relative px-8 pb-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={containerVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="grid grid-cols-4 md:grid-cols-8 gap-4"
            >
              {cat.skills.map((skill) => (
                <SkillCard key={skill.name} skill={skill} cat={cat} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* ── All-skills marquee strip ─────────────────── */}
      <div className="mt-10 overflow-hidden relative">
        <div className="flex gap-3 animate-[marquee_35s_linear_infinite] w-max">
          {[...categories.flatMap((c) => c.skills), ...categories.flatMap((c) => c.skills)].map((skill, i) => (
            <span
              key={`${skill.name}-${i}`}
              className="flex items-center gap-1.5 text-[11px] font-medium px-3 py-1 rounded-full whitespace-nowrap flex-shrink-0 transition-colors"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                color: "#94a3b8",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={skill.icon} alt="" className="w-3.5 h-3.5 object-contain" aria-hidden />
              {skill.name}
            </span>
          ))}
        </div>
        {/* fade edges */}
        <div className="absolute left-0 top-0 h-full w-16 pointer-events-none"
          style={{ background: "linear-gradient(to right, #05020c, transparent)" }} />
        <div className="absolute right-0 top-0 h-full w-16 pointer-events-none"
          style={{ background: "linear-gradient(to left, #05020c, transparent)" }} />
      </div>
    </div>
  );
}

// ── Individual skill card ───────────────────────────────────────────────────
function SkillCard({ skill, cat }: { skill: Skill; cat: SkillCategory }) {
  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -8, scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="flex flex-col items-center gap-2.5 cursor-default group"
    >
      {/* Card */}
      <motion.div
        className="relative w-[60px] h-[60px] md:w-[68px] md:h-[68px] rounded-2xl flex items-center justify-center"
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.07)",
        }}
        whileHover={{
          background: `rgba(${cat.glow},0.1)`,
          border: `1px solid rgba(${cat.glow},0.5)`,
          boxShadow: `0 0 24px rgba(${cat.glow},0.25), inset 0 0 16px rgba(${cat.glow},0.06)`,
        }}
        transition={{ duration: 0.2 }}
      >
        {/* glow dot behind icon */}
        <div
          className="absolute w-7 h-7 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{ background: `rgba(${cat.glow},0.6)` }}
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={skill.icon}
          alt={skill.name}
          width={36}
          height={36}
          className="relative w-9 h-9 md:w-10 md:h-10 object-contain drop-shadow-sm transition-transform duration-200 group-hover:scale-110"
          onError={(e) => {
            const t = e.currentTarget;
            t.style.display = "none";
            const p = t.parentElement;
            if (p && !p.querySelector(".fb")) {
              const s = document.createElement("span");
              s.className = "fb text-xl font-bold text-slate-300";
              s.textContent = skill.name[0];
              p.appendChild(s);
            }
          }}
        />
      </motion.div>

      {/* Name */}
      <span className="text-[10px] md:text-[11px] font-medium text-slate-500 group-hover:text-slate-200 text-center leading-tight transition-colors duration-200 max-w-[68px]">
        {skill.name}
      </span>
    </motion.div>
  );
}
