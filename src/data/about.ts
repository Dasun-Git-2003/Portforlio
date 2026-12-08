export type IdentityIconName =
  | "GraduationCap"
  | "Code2"
  | "BrainCircuit"
  | "Lightbulb";

export type MotivationIconName = "Rocket" | "BookOpen" | "Lightbulb";

export interface IdentityCardItem {
  id: string;
  title: string;
  subtitle: string;
  icon: IdentityIconName;
}

export interface MotivationCardItem {
  id: string;
  title: string;
  description: string;
  icon: MotivationIconName;
}

export const ABOUT_CONTENT = {
  label: "ABOUT ME",
  headingPrefix: "Get to Know ",
  headingAccent: "Me",
  subtitle:
    "A passionate AI enthusiast, problem solver, and full-stack developer who loves building real-world, intelligent solutions.",
  biography:
    "I'm an Artificial Intelligence undergraduate at SLIIT, focused on building AI/ML solutions and scalable full-stack applications. I enjoy solving real-world problems, exploring new technologies, and turning ideas into impactful, user-centric products.",
  signatureName: "Dasun Dilshan",
  motivationsHeading: "What Drives Me",
} as const;

export const IDENTITY_CARDS: IdentityCardItem[] = [
  {
    id: "ai-undergraduate",
    title: "AI Undergraduate",
    subtitle: "SLIIT",
    icon: "GraduationCap",
  },
  {
    id: "full-stack-developer",
    title: "Full-Stack Developer",
    subtitle: "End-to-End Solutions",
    icon: "Code2",
  },
  {
    id: "aiml-engineer",
    title: "AI/ML Engineer",
    subtitle: "Intelligent Applications",
    icon: "BrainCircuit",
  },
  {
    id: "problem-solver",
    title: "Problem Solver",
    subtitle: "Innovation & Research",
    icon: "Lightbulb",
  },
];

export const MOTIVATION_CARDS: MotivationCardItem[] = [
  {
    id: "build",
    title: "Build",
    description: "Turn ideas into working solutions.",
    icon: "Rocket",
  },
  {
    id: "learn",
    title: "Learn",
    description: "Explore new AI/ML technologies.",
    icon: "BookOpen",
  },
  {
    id: "innovate",
    title: "Innovate",
    description: "Create real-world impact with AI.",
    icon: "Lightbulb",
  },
];
