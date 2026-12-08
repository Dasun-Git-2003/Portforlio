"use client";

import {
  Brain,
  Bot,
  MapPin,
  ShieldCheck,
  Calculator,
  Route,
  FileText,
  Search,
  Database,
  Quote,
  Calendar,
  Mail,
  Bell,
  ScanFace,
  Scissors,
  Sliders,
  HeartPulse,
  Activity,
  Lock,
  BarChart3,
  ShoppingCart,
  CreditCard,
  Cpu,
  Wifi,
  Layers,
  Sparkles,
  Workflow,
  CheckCircle2,
} from "lucide-react";
import type { ProjectFeatureItem } from "@/data/projects";

const FEATURE_ICONS: Record<
  ProjectFeatureItem["icon"],
  React.ComponentType<{ className?: string }>
> = {
  Brain,
  Bot,
  MapPin,
  ShieldCheck,
  Calculator,
  Route,
  FileText,
  Search,
  Database,
  Quote,
  Calendar,
  Mail,
  Bell,
  ScanFace,
  Scissors,
  Sliders,
  HeartPulse,
  Activity,
  Lock,
  BarChart3,
  ShoppingCart,
  CreditCard,
  Cpu,
  Wifi,
  Layers,
  Sparkles,
  Workflow,
  CheckCircle2,
};

interface ProjectFeatureCardProps {
  feature: ProjectFeatureItem;
}

export default function ProjectFeatureCard({
  feature,
}: ProjectFeatureCardProps) {
  const Icon = FEATURE_ICONS[feature.icon] ?? CheckCircle2;

  return (
    <div
      className="rounded-2xl p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#38BDF8]/50 hover:shadow-[0_0_24px_rgba(147,51,234,0.2)] group"
      style={{
        background:
          "linear-gradient(145deg, rgba(16, 21, 42, 0.72) 0%, rgba(13, 18, 36, 0.85) 100%)",
        border: "1px solid rgba(139, 92, 246, 0.26)",
      }}
    >
      <div className="flex items-start gap-3">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105"
          style={{
            background:
              "linear-gradient(135deg, rgba(147,51,234,0.22) 0%, rgba(56,189,248,0.12) 100%)",
            border: "1px solid rgba(139,92,246,0.38)",
          }}
        >
          <Icon className="w-4 h-4 text-[#C084FC] group-hover:text-[#38BDF8] transition-colors" />
        </div>
        <div className="min-w-0">
          <h4 className="text-xs sm:text-sm font-bold text-[#F8FAFC] leading-snug">
            {feature.title}
          </h4>
          <p className="text-xs text-[#94A3B8] leading-relaxed mt-1">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
}
