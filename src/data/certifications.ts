export type CertificationIssuerLogo =
  | "ibm"
  | "harvard"
  | "sliit-code"
  | "kaggle"
  | "microsoft"
  | "umich";

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  tags: string[];
  logo: CertificationIssuerLogo;
  verifyUrl?: string;
}

export const CERTIFICATIONS_SUMMARY = {
  heading: "My Certifications",
  description:
    "A collection of professional certifications from leading global institutions, covering AI, ML, Data Science, and modern tools.",
  stats: [
    { value: "6", label: "Professional Certificates", icon: "Award" as const },
    { value: "12+", label: "Courses & Certificates", icon: "Layers" as const },
    { value: "2026", label: "All Earned in 2026", icon: "GraduationCap" as const },
  ],
} as const;

export const certifications: CertificationItem[] = [
  {
    id: "ibm-data-science",
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM, Coursera",
    year: "2026",
    tags: ["Data Science", "Machine Learning", "12 Courses"],
    logo: "ibm",
    verifyUrl: "https://coursera.org/verify/ibm-data-science",
  },
  {
    id: "harvard-cs50-ai",
    title: "CS50's Introduction to Artificial Intelligence with Python",
    issuer: "Harvard University",
    year: "2026",
    tags: ["Artificial Intelligence", "Python", "CS50"],
    logo: "harvard",
  },
  {
    id: "sliit-code-aiml",
    title: "AI/ML Engineer – Stage 1 & Stage 2",
    issuer: "SLIIT CODE",
    year: "2026",
    tags: ["AI / ML", "Deep Learning", "Engineering"],
    logo: "sliit-code",
  },
  {
    id: "kaggle-computer-vision",
    title: "Computer Vision",
    issuer: "Kaggle",
    year: "2026",
    tags: ["Computer Vision", "Deep Learning", "CV"],
    logo: "kaggle",
  },
  {
    id: "microsoft-power-bi",
    title: "Power BI and Power Virtual Agents",
    issuer: "Microsoft",
    year: "2026",
    tags: ["Power BI", "Power Platform", "Automation"],
    logo: "microsoft",
  },
  {
    id: "umich-python",
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan",
    year: "2026",
    tags: ["Python", "Programming", "Beginner to Intermediate"],
    logo: "umich",
    verifyUrl: "https://coursera.org/verify/programming-for-everybody",
  },
];
