export type EducationTimelineIcon =
  | "GraduationCap"
  | "Award"
  | "Laptop"
  | "BookOpen";

export type EducationMetaIcon =
  | "Calendar"
  | "ChartNoAxesColumn"
  | "GraduationCap"
  | "Star"
  | "Award";

export type AcademicHighlightIcon =
  | "Cpu"
  | "Brain"
  | "Code2"
  | "ChartNoAxesColumn";

export interface EducationMetaBadge {
  label: string;
  icon: EducationMetaIcon;
}

export interface EducationItem {
  id: string;
  title: string;
  subtitle?: string;
  institution: string;
  status: "Current" | "Completed";
  logoSrc: string;
  logoAlt: string;
  logoStyle: "rect" | "crest";
  timelineIcon: EducationTimelineIcon;
  meta: EducationMetaBadge[];
}

export interface AcademicHighlight {
  label: string;
  icon: AcademicHighlightIcon;
}

export const ACADEMIC_FOUNDATION = {
  heading: "Academic Foundation",
  description:
    "A strong educational path in Information Technology, from foundational studies to specialized AI, supported by practical training and continuous learning.",
  emblemSrc: "/images/education/academic-emblem-3d.webp",
  emblemAlt:
    "3D graduation cap resting on three stacked academic books framed by glowing neon purple and electric blue laurel branches",
  highlights: [
    { label: "Information Technology", icon: "Cpu" },
    { label: "Artificial Intelligence", icon: "Brain" },
    { label: "Programming & Development", icon: "Code2" },
    { label: "Academic Excellence", icon: "ChartNoAxesColumn" },
  ] as AcademicHighlight[],
};

export const educationItems: EducationItem[] = [
  {
    id: "sliit-bsc-ai",
    title: "BSc (Hons) in Information Technology",
    subtitle: "Specializing in Artificial Intelligence",
    institution:
      "Sri Lanka Institute of Information Technology (SLIIT), Malabe",
    status: "Current",
    logoSrc: "/images/education/sliit-logo.webp",
    logoAlt: "SLIIT — Sri Lanka Institute of Information Technology official logo",
    logoStyle: "rect",
    timelineIcon: "GraduationCap",
    meta: [
      { label: "Oct 2024 – Present", icon: "Calendar" },
      { label: "GPA: 3.33 / 4.00", icon: "ChartNoAxesColumn" },
      { label: "Undergraduate", icon: "GraduationCap" },
    ],
  },
  {
    id: "thakshila-al",
    title: "G.C.E. Advanced Level (A/L)",
    subtitle: "Physical Science Stream",
    institution: "Thakshila College, Gampaha",
    status: "Completed",
    logoSrc: "/images/education/thakshila-logo.webp",
    logoAlt: "Thakshila College, Gampaha official school crest",
    logoStyle: "crest",
    timelineIcon: "Award",
    meta: [
      { label: "Sep 2021 – Feb 2024", icon: "Calendar" },
      { label: "A/L", icon: "Star" },
    ],
  },
  {
    id: "esoft-diploma",
    title: "Diploma in Information Technology & Diploma in English",
    institution: "ESOFT Metro Campus, Gampaha",
    status: "Completed",
    logoSrc: "/images/education/esoft-logo.webp",
    logoAlt: "ESOFT Metro Campus official logo",
    logoStyle: "rect",
    timelineIcon: "Laptop",
    meta: [
      { label: "Jan 2020 – Aug 2020", icon: "Calendar" },
      { label: "Diploma", icon: "Award" },
    ],
  },
  {
    id: "gothami-ol",
    title: "G.C.E. Ordinary Level (O/L)",
    institution: "Gothami Junior School, Gampaha",
    status: "Completed",
    logoSrc: "/images/education/gothami-logo.webp",
    logoAlt: "Gothami Junior School, Gampaha official school crest",
    logoStyle: "crest",
    timelineIcon: "BookOpen",
    meta: [
      { label: "2014 – 2020", icon: "Calendar" },
      { label: "O/L", icon: "Star" },
    ],
  },
];
