export interface ContactChannel {
  id: "email" | "linkedin" | "github" | "location";
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
  external?: boolean;
  accent: "purple" | "blue";
}

export interface CollaborationPillar {
  id: string;
  title: string;
  description: string;
  icon: "Briefcase" | "Users" | "FlaskConical";
}

export const CONTACT_INFO = {
  badge: "GET IN TOUCH",
  headingLine1: "Let's Build Something",
  headingLine2Prefix: "Intelligent",
  headingLine2Accent: "Together",
  subtitle:
    "Open to AI/ML internships, professional opportunities, research collaborations, and innovative project ideas.",
  cvHref: "/Dasun_Dilshan.pdf",
  cvFilename: "Dasun_Dilshan.pdf",
  linkedinHref: "https://www.linkedin.com/in/dasun-dilshan-31a5b7277/",
  whatsappHref: "https://wa.me/94781886226",
  whatsappNumber: "+94781886226",
  githubHref: "https://github.com/Dasun-Git-2003",
  email: "dasundilshan2003@gmail.com",
  visualSrc: "/images/contact/ai-chip-brain-3d.webp",
  visualAlt:
    "3D holographic wireframe AI neural brain floating above a glowing neon AI microprocessor chip with orbiting analytics and code panels",
};

export const contactChannels: ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "dasundilshan2003@gmail.com",
    href: "mailto:dasundilshan2003@gmail.com",
    copyable: true,
    accent: "purple",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/dasun-dilshan-31a5b7277",
    href: "https://www.linkedin.com/in/dasun-dilshan-31a5b7277/",
    external: true,
    accent: "blue",
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/Dasun-Git-2003",
    href: "https://github.com/Dasun-Git-2003",
    external: true,
    accent: "purple",
  },
  {
    id: "location",
    label: "Location",
    value: "Gampaha, Sri Lanka",
    accent: "purple",
  },
];

export const collaborationPillars: CollaborationPillar[] = [
  {
    id: "career",
    title: "Career Opportunities",
    description: "Open to AI/ML internships and professional roles.",
    icon: "Briefcase",
  },
  {
    id: "collaboration",
    title: "Project Collaboration",
    description: "Interested in building real-world, AI-powered solutions.",
    icon: "Users",
  },
  {
    id: "research",
    title: "Research & Innovation",
    description: "Eager to explore emerging AI technologies and research work.",
    icon: "FlaskConical",
  },
];
