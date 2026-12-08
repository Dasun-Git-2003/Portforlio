"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Brain,
  Camera,
  Cpu,
  BarChart3,
  Code2,
  Sparkles,
  Link2,
  GitBranch,
  Database,
  Bot,
  Layers,
  ScanFace,
  Network,
  Activity,
} from "lucide-react";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

interface TechTile {
  name: string;
  shortLabel?: string;
  logo?: string;
  invertInDark?: boolean;
  customIcon?: "gemini" | "langchain" | "langgraph" | "chromadb" | "llm" | "agents" | "cnn" | "rnn" | "facial" | "seaborn";
}

interface SkillRow {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  tiles: TechTile[];
  tags: string[];
}

const SKILL_ROWS: SkillRow[] = [
  {
    id: "ai-ml",
    title: "AI / Machine Learning",
    description: "Build, train and deploy intelligent models.",
    icon: Brain,
    tiles: [
      { name: "Python", logo: `${DI}/python/python-original.svg` },
      { name: "Scikit-learn", shortLabel: "Sklearn", logo: `${DI}/scikitlearn/scikitlearn-original.svg` },
      { name: "TensorFlow", shortLabel: "TF", logo: `${DI}/tensorflow/tensorflow-original.svg` },
      { name: "PyTorch", logo: `${DI}/pytorch/pytorch-original.svg` },
      { name: "Keras", logo: `${DI}/keras/keras-original.svg` },
      { name: "Jupyter", logo: `${DI}/jupyter/jupyter-original.svg` },
    ],
    tags: [
      "Supervised & Unsupervised Learning",
      "Regression",
      "Classification",
      "Clustering",
      "Feature Engineering",
      "Hyperparameter Tuning",
      "Model Evaluation",
    ],
  },
  {
    id: "cv-dl",
    title: "Computer Vision & Deep Learning",
    description: "Image analysis, recognition and real-time detection.",
    icon: Camera,
    tiles: [
      { name: "OpenCV", logo: `${DI}/opencv/opencv-original.svg` },
      { name: "CNNs", shortLabel: "CNN", customIcon: "cnn" },
      { name: "RNNs", shortLabel: "RNN", customIcon: "rnn" },
      { name: "Facial AI", shortLabel: "Vision", customIcon: "facial" },
      { name: "Hugging Face", shortLabel: "HF", logo: `${DI}/huggingface/huggingface-original.svg` },
    ],
    tags: [
      "Neural Networks",
      "Convolutional Neural Networks",
      "Recurrent Neural Networks",
      "Image Processing",
      "Facial Feature Analysis",
      "Image Classification",
    ],
  },
  {
    id: "genai-llms",
    title: "Generative AI & LLMs",
    description: "Build AI agents, RAG systems and GenAI applications.",
    icon: Cpu,
    tiles: [
      { name: "LLMs", customIcon: "llm" },
      { name: "Google Gemini", shortLabel: "Gemini", customIcon: "gemini" },
      { name: "LangChain", shortLabel: "LangChain", customIcon: "langchain" },
      { name: "LangGraph", shortLabel: "LangGraph", customIcon: "langgraph" },
      { name: "ChromaDB", shortLabel: "Chroma", customIcon: "chromadb" },
      { name: "AI Agents", shortLabel: "Agents", customIcon: "agents" },
    ],
    tags: [
      "Large Language Models",
      "Retrieval-Augmented Generation",
      "Prompt Engineering",
      "Multi-Agent Workflows",
      "Vector Embeddings",
    ],
  },
  {
    id: "data-science",
    title: "Data Science & Analytics",
    description: "Process, analyze and visualize data for insights.",
    icon: BarChart3,
    tiles: [
      { name: "Pandas", logo: `${DI}/pandas/pandas-original.svg` },
      { name: "NumPy", logo: `${DI}/numpy/numpy-original.svg` },
      { name: "Matplotlib", shortLabel: "Matplot", logo: `${DI}/matplotlib/matplotlib-original.svg` },
      { name: "Seaborn", customIcon: "seaborn" },
      { name: "R", logo: `${DI}/r/r-original.svg` },
      { name: "SQL", logo: `${DI}/azuresqldatabase/azuresqldatabase-original.svg` },
    ],
    tags: [
      "Exploratory Data Analysis",
      "Data Preprocessing",
      "Data Visualization",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "SQL Server",
    ],
  },
  {
    id: "dev-deploy",
    title: "Development & Deployment",
    description: "Design, build and deploy full-stack AI applications.",
    icon: Code2,
    tiles: [
      { name: "FastAPI", logo: `${DI}/fastapi/fastapi-original.svg` },
      { name: "ASP.NET Core", shortLabel: ".NET", logo: `${DI}/dotnetcore/dotnetcore-original.svg` },
      { name: "React", logo: `${DI}/react/react-original.svg` },
      { name: "PostgreSQL", shortLabel: "Postgres", logo: `${DI}/postgresql/postgresql-original.svg` },
      { name: "Docker", logo: `${DI}/docker/docker-original.svg` },
      { name: "Microsoft Azure", shortLabel: "Azure", logo: `${DI}/azure/azure-original.svg` },
    ],
    tags: [
      "Java",
      "C#",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "Flutter",
      "React Native",
      "GitHub Actions",
      "CI/CD",
      "Git & GitHub",
    ],
  },
];

const MARQUEE_LOGOS: { name: string; logo: string; invert?: boolean }[] = [
  { name: "Python", logo: `${DI}/python/python-original.svg` },
  { name: "TensorFlow", logo: `${DI}/tensorflow/tensorflow-original.svg` },
  { name: "PyTorch", logo: `${DI}/pytorch/pytorch-original.svg` },
  { name: "Keras", logo: `${DI}/keras/keras-original.svg` },
  { name: "Scikit-learn", logo: `${DI}/scikitlearn/scikitlearn-original.svg` },
  { name: "OpenCV", logo: `${DI}/opencv/opencv-original.svg` },
  { name: "Pandas", logo: `${DI}/pandas/pandas-original.svg` },
  { name: "NumPy", logo: `${DI}/numpy/numpy-original.svg` },
  { name: "Matplotlib", logo: `${DI}/matplotlib/matplotlib-original.svg` },
  { name: "FastAPI", logo: `${DI}/fastapi/fastapi-original.svg` },
  { name: "ASP.NET Core", logo: `${DI}/dotnetcore/dotnetcore-original.svg` },
  { name: "React", logo: `${DI}/react/react-original.svg` },
  { name: "TypeScript", logo: `${DI}/typescript/typescript-original.svg` },
  { name: "Flutter", logo: `${DI}/flutter/flutter-original.svg` },
  { name: "Node.js", logo: `${DI}/nodejs/nodejs-original.svg` },
  { name: "Java", logo: `${DI}/java/java-original.svg` },
  { name: "C#", logo: `${DI}/csharp/csharp-original.svg` },
  { name: "R", logo: `${DI}/r/r-original.svg` },
  { name: "PostgreSQL", logo: `${DI}/postgresql/postgresql-original.svg` },
  { name: "MySQL", logo: `${DI}/mysql/mysql-original.svg` },
  { name: "MongoDB", logo: `${DI}/mongodb/mongodb-original.svg` },
  { name: "SQL Server", logo: `${DI}/microsoftsqlserver/microsoftsqlserver-original.svg` },
  { name: "Microsoft Azure", logo: `${DI}/azure/azure-original.svg` },
  { name: "Docker", logo: `${DI}/docker/docker-original.svg` },
  { name: "GitHub Actions", logo: `${DI}/githubactions/githubactions-original.svg` },
  { name: "Git", logo: `${DI}/git/git-original.svg` },
  { name: "GitHub", logo: `${DI}/github/github-original.svg`, invert: true },
];

function CustomTechGlyph({ type }: { type: NonNullable<TechTile["customIcon"]> }) {
  switch (type) {
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="gemGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="50%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#C084FC" />
            </linearGradient>
          </defs>
          <path
            d="M12 2C12.8 7.5 16.5 11.2 22 12C16.5 12.8 12.8 16.5 12 22C11.2 16.5 7.5 12.8 2 12C7.5 11.2 11.2 7.5 12 2Z"
            fill="url(#gemGrad)"
          />
        </svg>
      );
    case "langchain":
      return <Link2 className="w-5 h-5 text-[#38BDF8]" />;
    case "langgraph":
      return <GitBranch className="w-5 h-5 text-[#34D399]" />;
    case "chromadb":
      return <Database className="w-5 h-5 text-[#F472B6]" />;
    case "llm":
      return <Sparkles className="w-5 h-5 text-[#C084FC]" />;
    case "agents":
      return <Bot className="w-5 h-5 text-[#818CF8]" />;
    case "cnn":
      return <Layers className="w-5 h-5 text-[#38BDF8]" />;
    case "rnn":
      return <Network className="w-5 h-5 text-[#C084FC]" />;
    case "facial":
      return <ScanFace className="w-5 h-5 text-[#F472B6]" />;
    case "seaborn":
      return <Activity className="w-5 h-5 text-[#38BDF8]" />;
  }
}

/**
 * Glowing 3D Holographic AI Brain on Processor Chip SVG (centered & symmetric around x=130)
 */
function HolographicBrainGraphic() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="relative w-full flex-1 min-h-[240px] flex items-center justify-center py-2">
      {/* Ambient radial light centered behind brain */}
      <div
        className="absolute left-1/2 top-[44%] -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full blur-[54px] opacity-60 pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(56,189,248,0.45) 0%, rgba(147,51,234,0.42) 55%, transparent 75%)",
        }}
      />

      <svg
        viewBox="0 0 260 236"
        className="w-full max-w-[260px] h-auto relative z-10 overflow-visible mx-auto block"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="chipBase" x1="40" y1="150" x2="220" y2="210" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#1E1B4B" />
            <stop offset="50%" stopColor="#312E81" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient id="chipStroke" x1="40" y1="150" x2="220" y2="205" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#9333EA" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="beamGrad" x1="130" y1="176" x2="130" y2="74" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.58" />
            <stop offset="60%" stopColor="#818CF8" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#9333EA" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="brainGrad" x1="72" y1="36" x2="188" y2="132" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" />
            <stop offset="50%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#C084FC" />
          </linearGradient>
          <filter id="neonGlow" x="-35%" y="-35%" width="170%" height="170%">
            <feGaussianBlur stdDeviation="3.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Stationary Isometric Glowing AI Chip Platform (strictly centered at x=130) */}
        <g>
          <path
            d="M130 144 L220 178 L130 212 L40 178 Z"
            fill="url(#chipBase)"
            stroke="url(#chipStroke)"
            strokeWidth="1.6"
          />
          <path
            d="M40 178 L130 212 L130 220 L40 186 Z"
            fill="#0F172A"
            stroke="#4F46E5"
            strokeOpacity="0.45"
          />
          <path
            d="M220 178 L130 212 L130 220 L220 186 Z"
            fill="#1E1B4B"
            stroke="#7C3AED"
            strokeOpacity="0.45"
          />

          {/* Inner glowing silicon core (symmetric around x=130) */}
          <path
            d="M130 157 L184 178 L130 199 L76 178 Z"
            fill="#0EA5E9"
            fillOpacity="0.22"
            stroke="#38BDF8"
            strokeWidth="1.4"
            filter="url(#neonGlow)"
          />

          {/* Symmetric vertical holographic projection beams */}
          <path d="M84 176 L92 92 L168 92 L176 176 Z" fill="url(#beamGrad)" opacity="0.4" />
          <line x1="104" y1="176" x2="104" y2="122" stroke="#38BDF8" strokeOpacity="0.45" strokeDasharray="3 3" />
          <line x1="130" y1="180" x2="130" y2="118" stroke="#38BDF8" strokeOpacity="0.65" strokeDasharray="2 3" />
          <line x1="156" y1="176" x2="156" y2="122" stroke="#C084FC" strokeOpacity="0.45" strokeDasharray="3 3" />
        </g>

        {/* Floating Holographic AI Brain (strictly mirrored around x=130, floats independently above chip) */}
        <motion.g
          filter="url(#neonGlow)"
          animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Mathematically symmetric outer brain contour */}
          <path
            d="M130 38 C114 31 95 36 88 49 C74 56 70 72 77 85 C72 101 84 117 104 117 C110 124 121 126 130 121 C139 126 150 124 156 117 C176 117 188 101 183 85 C190 72 186 56 172 49 C165 36 146 31 130 38 Z"
            fill="url(#brainGrad)"
            fillOpacity="0.2"
            stroke="url(#brainGrad)"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />

          {/* Centered symmetric brain stem */}
          <path
            d="M124 122 C125 132 127 139 130 144 C133 139 135 132 136 122"
            stroke="#38BDF8"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Center longitudinal fissure */}
          <line
            x1="130"
            y1="39"
            x2="130"
            y2="120"
            stroke="#818CF8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Symmetric Left & Right Neural Folds */}
          <path
            d="M92 69 C100 61 112 63 116 73 C120 82 110 91 100 89"
            stroke="#38BDF8"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M168 69 C160 61 148 63 144 73 C140 82 150 91 160 89"
            stroke="#C084FC"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M96 101 C105 97 116 99 122 107"
            stroke="#38BDF8"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M164 101 C155 97 144 99 138 107"
            stroke="#C084FC"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
          <path
            d="M104 51 C113 49 121 53 124 61"
            stroke="#7DD3FC"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M156 51 C147 49 139 53 136 61"
            stroke="#E879F9"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Symmetric Glowing Synaptic Nodes */}
          {[
            [92, 69, "#38BDF8"],
            [116, 73, "#7DD3FC"],
            [130, 56, "#FFFFFF"],
            [144, 73, "#C084FC"],
            [168, 69, "#E879F9"],
            [100, 89, "#38BDF8"],
            [160, 89, "#C084FC"],
            [130, 96, "#38BDF8"],
          ].map(([cx, cy, color], idx) => (
            <circle key={idx} cx={Number(cx)} cy={Number(cy)} r="2.6" fill={String(color)} />
          ))}
        </motion.g>
      </svg>
    </div>
  );
}

export default function SkillSphere() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="max-w-7xl mx-auto">
      {/* Main Ordered 2-Column Layout: Left Skill Overview + Right 5 Horizontal Domain Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left Featured Skill Overview Panel */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-4 rounded-3xl p-[1px] relative overflow-hidden"
          style={{
            background:
              "linear-gradient(160deg, rgba(147,51,234,0.65) 0%, rgba(139,92,246,0.22) 48%, rgba(56,189,248,0.55) 100%)",
            boxShadow: "0 0 42px rgba(124, 58, 237, 0.16)",
          }}
        >
          <div
            className="h-full rounded-[23px] p-6 sm:p-7 flex flex-col justify-between relative overflow-hidden"
            style={{
              background:
                "linear-gradient(180deg, #0D1226 0%, #080B16 62%, #0F0D24 100%)",
            }}
          >
            {/* Subtle top dot-matrix accent */}
            <div
              className="absolute top-0 right-0 w-36 h-36 opacity-25 pointer-events-none"
              style={{
                backgroundImage:
                  "radial-gradient(rgba(139,92,246,0.8) 1px, transparent 1px)",
                backgroundSize: "12px 12px",
              }}
            />

            {/* Holographic AI Brain Centerpiece */}
            <HolographicBrainGraphic />

            {/* Overview Copy */}
            <div className="relative z-10 mt-2">
              <h4 className="text-2xl font-extrabold text-[#F8FAFC] tracking-tight mb-3">
                Skill Overview
              </h4>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-7">
                My core skills span AI/ML, Data Science, software development,
                and modern deployment tools.
              </p>

              {/* 3-Column Metrics Strip */}
              <div className="grid grid-cols-3 gap-3 pt-5 border-t border-[#8B5CF6]/20 text-center">
                <div>
                  <div className="text-2xl font-extrabold bg-gradient-to-r from-[#C084FC] to-[#818CF8] bg-clip-text text-transparent">
                    30+
                  </div>
                  <div className="text-[11px] font-medium text-[#94A3B8] mt-0.5">
                    Technologies
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold bg-gradient-to-r from-[#A855F7] to-[#38BDF8] bg-clip-text text-transparent">
                    5+
                  </div>
                  <div className="text-[11px] font-medium text-[#94A3B8] mt-0.5">
                    Domains
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-extrabold bg-gradient-to-r from-[#818CF8] to-[#38BDF8] bg-clip-text text-transparent">
                    10+
                  </div>
                  <div className="text-[11px] font-medium text-[#94A3B8] mt-0.5">
                    Projects
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Ordered Stack of 5 Horizontal Domain Cards */}
        <div className="lg:col-span-8 flex flex-col justify-between gap-4">
          {SKILL_ROWS.map((row, idx) => {
            const Icon = row.icon;
            return (
              <motion.div
                key={row.id}
                initial={
                  prefersReducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, x: 24 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="rounded-2xl p-[1px] group transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(147,51,234,0.42) 0%, rgba(139,92,246,0.2) 50%, rgba(56,189,248,0.35) 100%)",
                }}
              >
                <div
                  className="rounded-[15px] px-4 py-4 sm:px-5 sm:py-4 transition-shadow duration-300 group-hover:shadow-[0_0_32px_rgba(147,51,234,0.22)]"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(16,21,42,0.92) 0%, rgba(8,11,22,0.96) 100%)",
                  }}
                >
                  {/* Top Row: Domain Title/Desc on Left + Ordered Tech Logo Tiles on Right */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-start gap-3.5 min-w-0 md:max-w-[265px]">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background:
                            "linear-gradient(135deg, rgba(147,51,234,0.22) 0%, rgba(56,189,248,0.12) 100%)",
                          border: "1px solid rgba(139,92,246,0.4)",
                          boxShadow: "0 0 18px rgba(147,51,234,0.24)",
                        }}
                      >
                        <Icon className="w-5 h-5 text-[#C084FC] group-hover:text-[#38BDF8] transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-sm sm:text-[15px] font-bold text-[#F8FAFC] leading-tight">
                          {row.title}
                        </h4>
                        <p className="text-xs text-[#94A3B8] mt-1 leading-snug">
                          {row.description}
                        </p>
                      </div>
                    </div>

                    {/* Uniform Square Logo Tiles */}
                    <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 md:justify-end">
                      {row.tiles.map((tile) => (
                        <div
                          key={tile.name}
                          title={tile.name}
                          className="w-[54px] h-[54px] sm:w-[58px] sm:h-[58px] rounded-xl flex flex-col items-center justify-center gap-1 px-1 transition-all duration-200 hover:-translate-y-1 hover:border-[#38BDF8]/60"
                          style={{
                            background: "rgba(11, 16, 34, 0.9)",
                            border: "1px solid rgba(139, 92, 246, 0.28)",
                            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.05)",
                          }}
                        >
                          {tile.logo ? (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={tile.logo}
                              alt={tile.name}
                              width={24}
                              height={24}
                              loading="lazy"
                              className={`w-6 h-6 object-contain ${
                                tile.invertInDark ? "invert" : ""
                              }`}
                            />
                          ) : tile.customIcon ? (
                            <CustomTechGlyph type={tile.customIcon} />
                          ) : null}
                          <span className="text-[8.5px] font-semibold text-[#CBD5E1] leading-none truncate max-w-full">
                            {tile.shortLabel ?? tile.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Clean Ordered Competency Strip */}
                  <div className="mt-3 pt-2.5 border-t border-[#8B5CF6]/15 flex flex-wrap items-center gap-x-2 gap-y-1">
                    {row.tags.map((tag, tIdx) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 text-[10.5px] font-medium text-[#94A3B8]"
                      >
                        {tIdx > 0 && (
                          <span className="w-1 h-1 rounded-full bg-[#7C3AED]/70" />
                        )}
                        <span>{tag}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Animated Technology Logo Marquee */}
      <div className="mt-12">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="h-px w-8 bg-[#8B5CF6]/30" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A3B8]">
            Technologies &amp; Frameworks
          </span>
          <span className="h-px w-8 bg-[#8B5CF6]/30" />
        </div>

        <div className="overflow-hidden relative py-2">
          <div className="flex gap-3 w-max animate-tech-marquee">
            {[...MARQUEE_LOGOS, ...MARQUEE_LOGOS].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="flex items-center gap-2.5 px-4 py-2 rounded-2xl transition-colors duration-200 shrink-0 hover:border-[#38BDF8]/50"
                style={{
                  background: "rgba(16, 21, 42, 0.72)",
                  border: "1px solid rgba(139, 92, 246, 0.25)",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={tech.logo}
                  alt={tech.name}
                  width={18}
                  height={18}
                  loading="lazy"
                  className={`w-[18px] h-[18px] object-contain shrink-0 ${
                    tech.invert ? "invert" : ""
                  }`}
                />
                <span className="text-xs font-semibold text-[#E2E8F0] whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>

          <div className="absolute left-0 top-0 h-full w-20 pointer-events-none marquee-fade-left" />
          <div className="absolute right-0 top-0 h-full w-20 pointer-events-none marquee-fade-right" />
        </div>
      </div>
    </div>
  );
}
