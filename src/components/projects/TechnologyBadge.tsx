"use client";

import { useState } from "react";
import {
  Sparkles,
  Link2,
  GitBranch,
  Database,
  Bot,
  Cpu,
  Layers,
  Globe,
  Code2,
} from "lucide-react";

const DI = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const LOGO_MAP: Record<string, { src: string; invert?: boolean }> = {
  Python: { src: `${DI}/python/python-original.svg` },
  Java: { src: `${DI}/java/java-original.svg` },
  "C#": { src: `${DI}/csharp/csharp-original.svg` },
  "C++": { src: `${DI}/cplusplus/cplusplus-original.svg` },
  TypeScript: { src: `${DI}/typescript/typescript-original.svg` },
  Dart: { src: `${DI}/dart/dart-original.svg` },
  HTML: { src: `${DI}/html5/html5-original.svg` },
  CSS: { src: `${DI}/css3/css3-original.svg` },
  "ASP.NET Core": { src: `${DI}/dotnetcore/dotnetcore-original.svg` },
  React: { src: `${DI}/react/react-original.svg` },
  "React Native": { src: `${DI}/react/react-original.svg` },
  Flutter: { src: `${DI}/flutter/flutter-original.svg` },
  PostgreSQL: { src: `${DI}/postgresql/postgresql-original.svg` },
  MongoDB: { src: `${DI}/mongodb/mongodb-original.svg` },
  Docker: { src: `${DI}/docker/docker-original.svg` },
  "Scikit-learn": { src: `${DI}/scikitlearn/scikitlearn-original.svg` },
  TensorFlow: { src: `${DI}/tensorflow/tensorflow-original.svg` },
  PyTorch: { src: `${DI}/pytorch/pytorch-original.svg` },
  Keras: { src: `${DI}/keras/keras-original.svg` },
  OpenCV: { src: `${DI}/opencv/opencv-original.svg` },
  Pandas: { src: `${DI}/pandas/pandas-original.svg` },
  NumPy: { src: `${DI}/numpy/numpy-original.svg` },
  Matplotlib: { src: `${DI}/matplotlib/matplotlib-original.svg` },
  Jupyter: { src: `${DI}/jupyter/jupyter-original.svg` },
  Streamlit: { src: `${DI}/streamlit/streamlit-original.svg` },
  FastAPI: { src: `${DI}/fastapi/fastapi-original.svg` },
  "Node.js": { src: `${DI}/nodejs/nodejs-original.svg` },
  Express: { src: `${DI}/express/express-original.svg`, invert: true },
  "Express.js": { src: `${DI}/express/express-original.svg`, invert: true },
  Firebase: { src: `${DI}/firebase/firebase-original.svg` },
  "Firebase Hosting": { src: `${DI}/firebase/firebase-original.svg` },
  Arduino: { src: `${DI}/arduino/arduino-original.svg` },
  Git: { src: `${DI}/git/git-original.svg` },
  GitHub: { src: `${DI}/github/github-original.svg`, invert: true },
};

function FallbackGlyph({ name }: { name: string }) {
  const lower = name.toLowerCase();
  if (lower.includes("langchain")) return <Link2 className="w-4 h-4 text-[#38BDF8]" />;
  if (lower.includes("langgraph")) return <GitBranch className="w-4 h-4 text-[#34D399]" />;
  if (lower.includes("chroma") || lower.includes("vector") || lower.includes("storage")) {
    return <Database className="w-4 h-4 text-[#F472B6]" />;
  }
  if (lower.includes("agent") || lower.includes("gemini") || lower.includes("llm") || lower.includes("rag")) {
    return <Sparkles className="w-4 h-4 text-[#C084FC]" />;
  }
  if (lower.includes("esp32") || lower.includes("iot") || lower.includes("sensor")) {
    return <Cpu className="w-4 h-4 text-[#38BDF8]" />;
  }
  if (lower.includes("api") || lower.includes("socket") || lower.includes("http")) {
    return <Globe className="w-4 h-4 text-[#38BDF8]" />;
  }
  if (lower.includes("jsp") || lower.includes("servlet") || lower.includes("mvc")) {
    return <Layers className="w-4 h-4 text-[#C084FC]" />;
  }
  if (lower.includes("bot")) return <Bot className="w-4 h-4 text-[#A855F7]" />;
  return <Code2 className="w-4 h-4 text-[#C084FC]" />;
}

interface TechnologyBadgeProps {
  name: string;
  variant?: "icon" | "pill";
}

export default function TechnologyBadge({
  name,
  variant = "icon",
}: TechnologyBadgeProps) {
  const [hovered, setHovered] = useState(false);
  const logoInfo = LOGO_MAP[name];

  if (variant === "pill") {
    return (
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className="relative inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-[#E2E8F0] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/50"
        style={{
          background: "rgba(255, 255, 255, 0.04)",
          border: "1px solid rgba(139, 92, 246, 0.25)",
        }}
      >
        {logoInfo ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={logoInfo.src}
            alt={name}
            width={16}
            height={16}
            loading="lazy"
            className={`w-4 h-4 object-contain shrink-0 ${
              logoInfo.invert ? "invert" : ""
            }`}
          />
        ) : (
          <FallbackGlyph name={name} />
        )}
        <span>{name}</span>
      </div>
    );
  }

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 hover:border-[#38BDF8]/50 shrink-0"
      style={{
        background: "rgba(16, 21, 42, 0.85)",
        border: "1px solid rgba(139, 92, 246, 0.28)",
      }}
      aria-label={name}
    >
      {logoInfo ? (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={logoInfo.src}
          alt={name}
          width={18}
          height={18}
          loading="lazy"
          className={`w-[18px] h-[18px] object-contain ${
            logoInfo.invert ? "invert" : ""
          }`}
        />
      ) : (
        <FallbackGlyph name={name} />
      )}

      {/* Interactive Tooltip */}
      {hovered && (
        <span
          role="tooltip"
          className="absolute -top-8 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold text-[#F8FAFC] whitespace-nowrap pointer-events-none z-40 shadow-lg"
          style={{
            background: "#0B1024",
            border: "1px solid rgba(139, 92, 246, 0.45)",
          }}
        >
          {name}
        </span>
      )}
    </div>
  );
}
