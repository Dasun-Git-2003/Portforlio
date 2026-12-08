export type ProjectFilterCategory =
  | "All Projects"
  | "AI / ML"
  | "Computer Vision"
  | "Generative AI"
  | "Agentic AI"
  | "Full-Stack"
  | "Mobile"
  | "IoT";

export type ProjectVisualVariant =
  | "civilanka"
  | "rice"
  | "haircut"
  | "heart"
  | "chronos"
  | "intellidoc"
  | "image";

export type TechCategoryKey =
  | "Programming Languages"
  | "Frontend"
  | "Backend"
  | "Machine Learning"
  | "Deep Learning"
  | "Generative AI"
  | "Databases"
  | "APIs & Integrations"
  | "DevOps & Deployment"
  | "Development Tools";

export interface ProjectFeatureItem {
  title: string;
  description: string;
  icon:
    | "Brain"
    | "Bot"
    | "MapPin"
    | "ShieldCheck"
    | "Calculator"
    | "Route"
    | "FileText"
    | "Search"
    | "Database"
    | "Quote"
    | "Calendar"
    | "Mail"
    | "Bell"
    | "ScanFace"
    | "Scissors"
    | "Sliders"
    | "HeartPulse"
    | "Activity"
    | "Lock"
    | "BarChart3"
    | "ShoppingCart"
    | "CreditCard"
    | "Cpu"
    | "Wifi"
    | "Layers"
    | "Sparkles"
    | "Workflow"
    | "CheckCircle2";
}

export interface ProjectGalleryMedia {
  type: "image" | "visual" | "architecture" | "video";
  title: string;
  caption: string;
  src?: string;
  visualVariant?: Exclude<ProjectVisualVariant, "image">;
}

export interface ArchitectureLayer {
  layer: string;
  nodes: string[];
  accent: "purple" | "blue" | "cyan" | "emerald";
}

export interface ProjectArchitecture {
  summary: string;
  layers: ArchitectureLayer[];
  dataFlow: string[];
  mermaidDiagram?: string;
}

export interface ImplementationStage {
  stage: string;
  description: string;
  icon:
    | "ClipboardList"
    | "Compass"
    | "Database"
    | "Sliders"
    | "Sparkles"
    | "Brain"
    | "BarChart3"
    | "Server"
    | "Layout"
    | "Plug"
    | "CheckCircle2"
    | "Rocket";
}

export interface ProjectContributionsData {
  isVerified: boolean;
  role: string;
  componentsDeveloped: string[];
  responsibilities: string[];
  algorithmsImplemented?: string[];
  problemsSolved: string[];
  achievements?: string[];
  teamCollaboration?: string;
  teamScopeSummary?: string;
  teamMembers?: string[];
  verificationNote?: string;
}

export interface ProjectMetricItem {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectChartItem {
  title: string;
  subtitle: string;
  unit: string;
  data: { label: string; value: number; highlight?: boolean }[];
}

export interface ProjectChallengeItem {
  challenge: string;
  solution: string;
  outcome: string;
  lesson: string;
}

export interface ProjectRoadmapItem {
  title: string;
  description: string;
  category: "Feature" | "Performance" | "Scalability" | "AI Capability" | "Integration";
}

export interface ProjectData {
  id: string;
  title: string;
  alternativeName?: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string;
  categories: string[];
  filterCategories: Exclude<ProjectFilterCategory, "All Projects">[];
  featured: boolean;
  status: string;
  duration: string;
  projectType: "Individual Project" | "Group Project";
  role: string;
  cardTech: string[];
  thumbnail?: string;
  illustration?: string;
  imagePosition?: string;
  imageScale?: number;
  accentColor?: string;
  visualVariant: ProjectVisualVariant;
  images: ProjectGalleryMedia[];
  videos?: string[];
  problemStatement: string;
  objectives: string[];
  targetUsers: string[];
  proposedSolution: string;
  realWorldApplications: string[];
  impact: string;
  features: ProjectFeatureItem[];
  technologies: Partial<Record<TechCategoryKey, string[]>>;
  architecture: ProjectArchitecture;
  implementation: ImplementationStage[];
  contributions: ProjectContributionsData;
  metrics?: ProjectMetricItem[];
  charts?: ProjectChartItem[];
  challenges: ProjectChallengeItem[];
  futureImprovements: ProjectRoadmapItem[];
  githubUrl?: string;
  liveDemoUrl?: string;
  secondaryDemoUrl?: string;
  secondaryDemoLabel?: string;
  documentationUrl?: string;
}

export const PROJECT_FILTER_OPTIONS: ProjectFilterCategory[] = [
  "All Projects",
  "AI / ML",
  "Computer Vision",
  "Generative AI",
  "Agentic AI",
  "Full-Stack",
  "Mobile",
  "IoT",
];

/**
 * Configurable contribution details for CiviLanka-AI (CivitaGuard AI).
 * Update the fields below and set `isVerified: true` once verified.
 */
export const civilankaContributions: ProjectContributionsData = {
  isVerified: false,
  role: "AI & Multi-Agent Systems Contributor (Configurable)",
  teamScopeSummary:
    "Collaborative smart-city platform combining autonomous AI orchestration, ASP.NET Core backend APIs, a React municipal operations dashboard, and a Flutter mobile app for citizens and field crews.",
  componentsDeveloped: [
    "LangGraph multi-agent orchestration graph powered by Google Gemini",
    "RAG-backed hazard triage, risk & severity scoring pipeline",
    "Automated Bill of Quantities (BOQ) estimation & compliance audit workflow",
    "AI-assisted crew routing & structured work-order payload generation",
  ],
  responsibilities: [
    "Designing stateful multi-agent reasoning nodes and handoffs",
    "Integrating retrieval-augmented municipal standards for safety compliance",
    "Connecting AI service outputs cleanly to backend work-order APIs",
  ],
  algorithmsImplemented: [
    "Multi-criteria hazard risk & severity scoring workflow",
    "Semantic retrieval pipeline for municipal repair & safety guidelines",
  ],
  problemsSolved: [
    "Structured noisy citizen hazard reports into triage-ready engineering payloads",
    "Reduced manual estimation friction by generating standardized BOQ breakdowns",
  ],
  teamCollaboration:
    "Coordinated API contracts and shared data schemas across the ASP.NET Core backend, React command dashboard, and Flutter field/citizen mobile teams.",
  verificationNote:
    "Individual contribution details for CiviLanka-AI are configurable in src/data/projects.ts — edit and set isVerified: true once verified.",
};

export const projects: ProjectData[] = [
  // 1. Chronos AI – Intelligent Personal Scheduling Agent
  {
    id: "chronos-ai",
    title: "Chronos AI",
    tagline: "Intelligent Personal Scheduling Agent",
    shortDescription:
      "An intelligent personal scheduling agent designed to simplify daily life by managing tasks, appointments, deadlines, birthdays, and email automation.",
    fullDescription:
      "Chronos AI – Intelligent Personal Scheduling Agent is an autonomous productivity assistant designed to simplify daily life by managing tasks, personal timetables, appointments, deadlines, birthdays, anniversaries, and email automation through LLM-powered agentic workflows.",
    categories: ["Agentic AI", "Generative AI", "Full-Stack"],
    filterCategories: ["AI / ML", "Agentic AI", "Generative AI", "Full-Stack"],
    featured: true,
    status: "Deployed Live",
    duration: "Agentic AI Project",
    projectType: "Individual Project",
    role: "AI Agent & Full-Stack Engineer",
    cardTech: ["Python", "LangChain", "FastAPI", "React"],
    thumbnail: "/images/projects/chronos-ai.webp",
    illustration: "/images/projects/chronos-ai.webp",
    imagePosition: "right center",
    imageScale: 1.08,
    accentColor: "#7C3AED",
    visualVariant: "chronos",
    githubUrl:
      "https://github.com/Dasun-Git-2003/Chronos-AI-Autonomous-Personal-Schedule-Life-Management-Assistant",
    liveDemoUrl: "https://chronos-ai-autonomous-personal-sche.vercel.app/",
    images: [
      {
        type: "visual",
        title: "Chronos AI Dashboard & Calendar",
        caption:
          "Autonomous personal scheduling dashboard integrating smart calendar blocks, reminders, and email workflows.",
        visualVariant: "chronos",
      },
      {
        type: "architecture",
        title: "Agentic Scheduling Workflow Architecture",
        caption:
          "LLM-driven intent parser coordinating task memory, calendar sync, reminder triggers, and automated emails.",
      },
    ],
    problemStatement:
      "Juggling scattered calendars, daily tasks, appointment conflicts, personal milestones (birthdays/anniversaries), and follow-up emails creates constant cognitive overhead.",
    objectives: [
      "Automate personal timetable organization and conflict-free appointment scheduling",
      "Track deadlines, birthdays, and anniversaries with proactive automated reminders",
      "Enable AI-assisted email drafting and scheduling workflows via natural language",
    ],
    targetUsers: [
      "Students and engineers balancing dense academic and project schedules",
      "Professionals seeking automated daily planning and email coordination",
    ],
    proposedSolution:
      "An agentic AI assistant built with Python and Large Language Models that interprets natural-language requests, manages structured timetables, triggers reminders, and automates routine email workflows.",
    realWorldApplications: [
      "Personal executive assistance and daily time-blocking",
      "Automated event reminders and birthday/anniversary follow-ups",
    ],
    impact:
      "Consolidates fragmented productivity routines into a single conversational, agent-driven workflow deployed live on Vercel.",
    features: [
      {
        title: "Intelligent Task Management",
        description:
          "Prioritizes and organizes daily tasks automatically based on deadlines and urgency.",
        icon: "CheckCircle2",
      },
      {
        title: "Personal Timetable Management",
        description:
          "Builds conflict-free daily schedules and adapts dynamically when plans shift.",
        icon: "Calendar",
      },
      {
        title: "Calendar & Appointment Sync",
        description:
          "Supports calendar integration capabilities for seamless appointment booking and tracking.",
        icon: "Workflow",
      },
      {
        title: "Birthday & Anniversary Tracking",
        description:
          "Tracks important personal milestones and schedules timely reminders automatically.",
        icon: "Sparkles",
      },
      {
        title: "Automated Reminders",
        description:
          "Dispatches proactive alerts ahead of deadlines, appointments, and special dates.",
        icon: "Bell",
      },
      {
        title: "Email Automation Workflows",
        description:
          "Drafts and sends scheduled follow-up messages and appointment notifications via AI workflows.",
        icon: "Mail",
      },
    ],
    technologies: {
      "Programming Languages": ["Python"],
      "Generative AI": ["Large Language Models", "AI Agents", "Prompt Engineering"],
      Backend: ["Task Scheduling", "Email Automation"],
      "APIs & Integrations": ["Calendar Integration", "SMTP / Email Services"],
    },
    architecture: {
      summary:
        "Natural-language scheduling commands are parsed by an LLM agent that routes tool calls across a task scheduler, calendar connector, milestone tracker, and automated email dispatcher.",
      layers: [
        {
          layer: "Interaction Layer",
          nodes: ["Natural Language Interface", "Calendar & Timetable Dashboard"],
          accent: "cyan",
        },
        {
          layer: "Agentic Reasoning Core",
          nodes: ["LLM Intent & Slot Planner", "Tool-Calling Agent Orchestrator"],
          accent: "purple",
        },
        {
          layer: "Automation Tools",
          nodes: ["Task & Timetable Engine", "Reminder Scheduler", "Email Automation"],
          accent: "blue",
        },
        {
          layer: "Persistence & Connectors",
          nodes: ["Schedule & Milestone Store", "Calendar Integration Hooks"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "User issues a scheduling request or reminder in natural language",
        "LLM agent extracts dates, priorities, constraints, and required actions",
        "Agent resolves timetable conflicts and updates calendar/milestone state",
        "Background scheduler dispatches automated reminders and emails on time",
      ],
    },
    implementation: [
      {
        stage: "Workflow & Tool Specification",
        description:
          "Defined core scheduling primitives for tasks, appointments, recurring personal dates, and email actions.",
        icon: "ClipboardList",
      },
      {
        stage: "Agentic LLM Core Development",
        description:
          "Built Python agent workflows to parse natural-language time expressions and invoke scheduling tools reliably.",
        icon: "Brain",
      },
      {
        stage: "Reminder & Email Automation",
        description:
          "Implemented automated reminder triggers and email dispatch routines for deadlines and personal events.",
        icon: "Plug",
      },
      {
        stage: "Web Deployment",
        description:
          "Deployed the interactive Chronos AI web experience live on Vercel.",
        icon: "Rocket",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Sole Creator & AI Engineer",
      componentsDeveloped: [
        "Agentic scheduling orchestration and tool-calling logic",
        "Personal timetable, milestone tracking, and email automation modules",
      ],
      responsibilities: [
        "System architecture, LLM prompt/tool design, automation engineering, and live deployment",
      ],
      problemsSolved: [
        "Translated ambiguous human time references into structured, conflict-checked calendar actions",
      ],
    },
    challenges: [
      {
        challenge:
          "Handling relative dates and overlapping schedule constraints reliably in natural language.",
        solution:
          "Injected current temporal context into structured tool schemas and added deterministic overlap verification before confirming slots.",
        outcome:
          "Prevented double-booked appointments and improved date parsing reliability.",
        lesson:
          "Combining LLM reasoning with deterministic validation rules is key for trustworthy personal automation agents.",
      },
    ],
    futureImprovements: [
      {
        title: "Two-Way Google & Outlook Calendar Sync",
        description:
          "Real-time OAuth synchronization across multi-account external calendars.",
        category: "Integration",
      },
      {
        title: "Voice-First Mobile Companion",
        description:
          "Hands-free spoken schedule capture and daily morning audio briefings.",
        category: "Feature",
      },
    ],
  },

  // 2. CiviLanka-AI
  {
    id: "civilanka-ai",
    title: "CiviLanka-AI",
    alternativeName: "CivitaGuard AI",
    tagline: "Municipal Hazard & Work-Order System",
    shortDescription:
      "An agentic AI system for hazard reporting, intelligent triage, work-order management, and municipal maintenance operations.",
    fullDescription:
      "CiviLanka-AI (also known as CivitaGuard AI) is an AI-powered municipal infrastructure and incident management platform designed for Sri Lankan authorities. It integrates autonomous multi-agent workflows to transform citizen hazard reports into prioritized risk assessments, Bill of Quantities (BOQ) estimates, crew dispatches, and safety-audited work orders.",
    categories: ["Agentic AI", "Full-Stack", "GIS"],
    filterCategories: ["AI / ML", "Agentic AI", "Generative AI", "Full-Stack", "Mobile"],
    featured: true,
    status: "Deployed Live",
    duration: "2025 – Present",
    projectType: "Group Project",
    role: "AI & Multi-Agent Systems Contributor",
    cardTech: ["Python", "ASP.NET Core", "React", "PostgreSQL", "Docker"],
    thumbnail: "/images/projects/civilanka-ai.webp",
    illustration: "/images/projects/civilanka-ai.webp",
    imagePosition: "right center",
    imageScale: 1.08,
    accentColor: "#9333EA",
    visualVariant: "civilanka",
    githubUrl: "https://github.com/Dasun-Git-2003/CiviLanka-AI.git",
    liveDemoUrl: "https://civi-lanka-ai.vercel.app/",
    images: [
      {
        type: "visual",
        title: "Municipal Command Dashboard & GIS Map",
        caption:
          "Interactive municipal hazard overview showing severity triage, asset zones, and intelligent crew routing.",
        visualVariant: "civilanka",
      },
      {
        type: "architecture",
        title: "Multi-Agent System Architecture",
        caption:
          "End-to-end LangGraph × Google Gemini multi-agent workflow connected to ASP.NET Core, React, and Flutter.",
      },
    ],
    problemStatement:
      "Municipal authorities often struggle with unstructured citizen hazard reports, slow manual severity triage, inconsistent repair cost estimation, and uncoordinated field crew dispatch.",
    objectives: [
      "Automate hazard triage and severity scoring from citizen submissions",
      "Generate consistent Bill of Quantities (BOQ) estimates using RAG-grounded municipal standards",
      "Streamline end-to-end work-order routing, crew assignment, and safety compliance audits",
    ],
    targetUsers: [
      "Sri Lankan Municipal Engineers & Operations Officers",
      "Field Maintenance & Emergency Response Crews",
      "Citizens reporting local road, drainage, and utility hazards",
    ],
    proposedSolution:
      "A unified full-stack municipal operations platform orchestrated by stateful LangGraph AI agents powered by Google Gemini and RAG, connecting citizen mobile reports directly to GIS-enabled dispatch dashboards.",
    realWorldApplications: [
      "Urban road subsidence, drainage blockage, and streetlight outage management",
      "Automated municipal maintenance budgeting and compliance verification",
    ],
    impact:
      "Demonstrates how multi-agent AI can accelerate public infrastructure triage, improve transparency in cost estimation, and support data-driven municipal operations.",
    features: [
      {
        title: "Citizen Hazard Reporting",
        description:
          "Structured mobile reporting enabling residents to submit geotagged infrastructure hazards and photos.",
        icon: "MapPin",
      },
      {
        title: "AI-Powered Hazard Triage",
        description:
          "Autonomous agents classify incoming incidents, filter duplicates, and extract actionable engineering details.",
        icon: "Bot",
      },
      {
        title: "Risk & Severity Scoring",
        description:
          "Evaluates public safety risk and infrastructure urgency to prioritize critical municipal interventions.",
        icon: "Activity",
      },
      {
        title: "Bill of Quantities Estimation",
        description:
          "Generates preliminary material and repair BOQ estimates grounded in municipal standards via RAG.",
        icon: "Calculator",
      },
      {
        title: "Intelligent Crew Routing",
        description:
          "Assists dispatchers in routing maintenance teams efficiently across municipal asset zones.",
        icon: "Route",
      },
      {
        title: "Safety & Compliance Audits",
        description:
          "Verifies work orders against safety SOPs and compliance checklists before closure.",
        icon: "ShieldCheck",
      },
    ],
    technologies: {
      "Programming Languages": ["Python", "C#", "TypeScript", "Dart"],
      "Generative AI": ["LangGraph", "Google Gemini", "RAG", "AI Agents"],
      Frontend: ["React", "Flutter"],
      Backend: ["ASP.NET Core", "REST APIs"],
      Databases: ["PostgreSQL", "Vector Store"],
      "DevOps & Deployment": ["Docker", "Git"],
    },
    architecture: {
      summary:
        "Flutter citizen/crew apps and the React municipal command portal communicate with ASP.NET Core services, which invoke a stateful LangGraph multi-agent engine backed by Google Gemini and RAG knowledge bases.",
      layers: [
        {
          layer: "Client Interfaces",
          nodes: ["Flutter Citizen & Crew App", "React GIS Command Dashboard"],
          accent: "cyan",
        },
        {
          layer: "Core Application API",
          nodes: ["ASP.NET Core Web API", "Work-Order & Asset Engine"],
          accent: "blue",
        },
        {
          layer: "Multi-Agent AI Layer",
          nodes: ["LangGraph Orchestrator", "Google Gemini", "RAG Standards Retriever"],
          accent: "purple",
        },
        {
          layer: "Data & Geospatial Layer",
          nodes: ["Municipal Asset DB", "Vector Knowledge Store", "GIS Routing Layer"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "Citizen submits geotagged hazard report via Flutter",
        "ASP.NET Core logs incident and triggers LangGraph multi-agent pipeline",
        "Triage, Risk, BOQ, Routing, and Safety Audit agents collaborate via Gemini + RAG",
        "Structured work order appears on the React GIS operations dashboard for crew dispatch",
      ],
    },
    implementation: [
      {
        stage: "Requirements & Municipal Workflow Analysis",
        description:
          "Mapped real-world Sri Lankan municipal hazard reporting, BOQ estimation, and maintenance dispatch workflows.",
        icon: "ClipboardList",
      },
      {
        stage: "Multi-Agent Architecture Design",
        description:
          "Designed stateful LangGraph nodes separating triage, severity scoring, BOQ estimation, and compliance auditing.",
        icon: "Compass",
      },
      {
        stage: "RAG & Gemini Agent Implementation",
        description:
          "Built retrieval pipelines grounding agent estimates in structured infrastructure specifications and safety guidelines.",
        icon: "Brain",
      },
      {
        stage: "Full-Stack API & GIS Dashboard Integration",
        description:
          "Connected AI decision pipelines with ASP.NET Core endpoints, React GIS map views, and Flutter mobile clients.",
        icon: "Plug",
      },
    ],
    contributions: civilankaContributions,
    challenges: [
      {
        challenge:
          "Converting unstructured, ambiguous citizen hazard reports into reliable engineering work orders.",
        solution:
          "Implemented structured JSON output schemas and multi-step LangGraph validation nodes with fallback clarification prompts.",
        outcome:
          "Produced consistent triage categories, severity levels, and BOQ line items usable directly by backend services.",
        lesson:
          "Deterministic state graphs and strict schema enforcement are essential for dependable multi-agent enterprise systems.",
      },
      {
        challenge:
          "Preventing hallucinated material quantities or safety rules during BOQ and compliance generation.",
        solution:
          "Grounded agent prompts with RAG over structured municipal repair templates and SOP documents.",
        outcome:
          "Improved output traceability and alignment with standard maintenance procedures.",
        lesson:
          "Combining retrieval grounding with explicit validation steps significantly boosts trust in public-sector AI tools.",
      },
    ],
    futureImprovements: [
      {
        title: "Real-Time IoT Flood & Road Sensor Feeds",
        description:
          "Ingest live telemetry from municipal drainage and weather sensors for proactive hazard prediction.",
        category: "Integration",
      },
      {
        title: "Multilingual Sinhala & Tamil Reporting",
        description:
          "Expand native voice and text intake across Sinhala, Tamil, and English citizen submissions.",
        category: "AI Capability",
      },
    ],
  },

  // 3. Intellidoc – AI-Powered RAG Document Assistant
  {
    id: "intellidoc",
    title: "Intellidoc",
    tagline: "AI-Powered RAG Document Assistant",
    shortDescription:
      "An intelligent document assistant that answers questions from PDF and Word documents with source citations.",
    fullDescription:
      "Intellidoc – AI-Powered RAG Document Assistant enables users to upload PDF and Word documents and interact with them through natural language, semantic vector search, and grounded, context-aware answers complete with source citations.",
    categories: ["RAG", "LLM", "Generative AI"],
    filterCategories: ["AI / ML", "Generative AI", "Full-Stack"],
    featured: true,
    status: "Deployed Live",
    duration: "Generative AI / RAG Project",
    projectType: "Individual Project",
    role: "Generative AI & Backend Engineer",
    cardTech: ["Python", "LangChain", "ChromaDB", "FastAPI"],
    thumbnail: "/images/projects/intellidoc.webp",
    illustration: "/images/projects/intellidoc.webp",
    imagePosition: "center center",
    imageScale: 1.06,
    accentColor: "#38BDF8",
    visualVariant: "intellidoc",
    githubUrl: "https://github.com/Dasun-Git-2003/Rag-Document-Assistant",
    liveDemoUrl: "https://rag-document-assistant-psi.vercel.app/",
    images: [
      {
        type: "visual",
        title: "RAG Document Retrieval & Citation Workspace",
        caption:
          "Semantic PDF/DOCX ingestion pipeline with ChromaDB vector search and source-cited LLM responses.",
        visualVariant: "intellidoc",
      },
      {
        type: "architecture",
        title: "End-to-End RAG Architecture",
        caption:
          "Document extraction, intelligent text chunking, vector embedding storage in ChromaDB, and FastAPI RAG endpoints.",
      },
    ],
    problemStatement:
      "Searching lengthy technical manuals, academic papers, and Word reports with basic keyword matching misses semantic meaning and rarely provides verifiable source references.",
    objectives: [
      "Support seamless PDF and Word (.docx) document ingestion and text extraction",
      "Chunk documents intelligently and index vector embeddings in ChromaDB",
      "Return accurate, context-aware natural-language responses backed by verifiable source citations",
    ],
    targetUsers: [
      "Students and researchers analyzing dense PDFs and academic literature",
      "Professionals reviewing contracts, SOPs, and internal documentation",
    ],
    proposedSolution:
      "A FastAPI and LangChain RAG backend paired with ChromaDB vector search that retrieves top-k semantically relevant chunks and synthesizes grounded answers with explicit source citations.",
    realWorldApplications: [
      "Enterprise policy Q&A and contract clause lookup",
      "Academic research synthesis and study document exploration",
    ],
    impact:
      "Eliminates manual document skimming while maintaining traceability via explicit page/chunk citations.",
    features: [
      {
        title: "PDF & Word Uploads",
        description:
          "Ingests both PDF and DOCX files with automated text extraction and metadata preservation.",
        icon: "FileText",
      },
      {
        title: "Intelligent Text Chunking",
        description:
          "Splits extracted content with overlap preservation so cross-sentence context stays intact.",
        icon: "Layers",
      },
      {
        title: "Vector Embeddings & ChromaDB",
        description:
          "Generates dense semantic embeddings and indexes them in ChromaDB for fast similarity retrieval.",
        icon: "Database",
      },
      {
        title: "Semantic Search",
        description:
          "Matches user intent beyond exact keywords using vector similarity ranking.",
        icon: "Search",
      },
      {
        title: "Context-Aware RAG Responses",
        description:
          "Synthesizes natural-language answers strictly grounded in retrieved document passages.",
        icon: "Sparkles",
      },
      {
        title: "Verifiable Source Citations",
        description:
          "Attaches source references to answers so users can verify every claim against the original file.",
        icon: "Quote",
      },
    ],
    technologies: {
      "Programming Languages": ["Python"],
      "Generative AI": [
        "LangChain",
        "Retrieval-Augmented Generation",
        "Large Language Models",
        "Prompt Engineering",
      ],
      Backend: ["FastAPI", "REST APIs"],
      Databases: ["ChromaDB"],
    },
    architecture: {
      summary:
        "Uploaded PDF/Word files are parsed, chunked, embedded, and stored in ChromaDB via FastAPI; user queries retrieve the most relevant vector chunks for LangChain-orchestrated LLM synthesis with citations.",
      layers: [
        {
          layer: "Document Ingestion",
          nodes: ["PDF / DOCX Uploader", "Text & Metadata Extractor", "Intelligent Chunker"],
          accent: "cyan",
        },
        {
          layer: "Vector Retrieval Layer",
          nodes: ["Embedding Model", "ChromaDB Vector Store", "Top-k Semantic Search"],
          accent: "purple",
        },
        {
          layer: "API & Generation Layer",
          nodes: ["FastAPI REST Service", "LangChain RAG Chain", "LLM Grounded Synthesizer"],
          accent: "blue",
        },
        {
          layer: "Response Output",
          nodes: ["Context-Aware Answer", "Inline Source Citations"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "User uploads PDF or Word document through the FastAPI endpoint",
        "Extractor parses text and splits it into overlapping semantic chunks with metadata",
        "Embeddings are persisted in ChromaDB for fast similarity lookup",
        "User question retrieves top-k relevant chunks and returns a cited LLM answer",
      ],
    },
    implementation: [
      {
        stage: "Document Parsing & Chunking Pipeline",
        description:
          "Built reliable PDF and Word text extractors with recursive overlapping chunkers retaining document metadata.",
        icon: "Database",
      },
      {
        stage: "ChromaDB Embedding Store",
        description:
          "Configured vector indexing and top-k semantic similarity retrieval inside ChromaDB.",
        icon: "Sliders",
      },
      {
        stage: "LangChain RAG & Citation Prompting",
        description:
          "Engineered grounded RAG chains that cite source document chunks and abstain when context is absent.",
        icon: "Brain",
      },
      {
        stage: "FastAPI Service & Live Deployment",
        description:
          "Exposed clean asynchronous FastAPI endpoints and deployed the web client live on Vercel.",
        icon: "Rocket",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Sole Developer & AI Engineer",
      componentsDeveloped: [
        "PDF/DOCX ingestion and intelligent text chunking pipeline",
        "ChromaDB vector indexing and semantic search service",
        "FastAPI + LangChain RAG API with source citation tracking",
      ],
      responsibilities: [
        "End-to-end RAG architecture, retrieval tuning, API engineering, and citation grounding",
      ],
      problemsSolved: [
        "Reduced unsupported hallucinations by enforcing strict retrieved-context prompting and metadata citation tracking",
      ],
    },
    challenges: [
      {
        challenge:
          "Chunk boundaries cutting mid-paragraph and losing important context during retrieval.",
        solution:
          "Tuned recursive character chunking with strategic token overlap while attaching page/section metadata to every chunk.",
        outcome:
          "Delivered cleaner semantic retrieval and accurate inline source citations.",
        lesson:
          "Chunking strategy and metadata preservation directly govern RAG answer quality.",
      },
    ],
    futureImprovements: [
      {
        title: "Hybrid BM25 + Dense Re-Ranking",
        description:
          "Combine keyword matching with semantic embeddings and cross-encoder re-ranking for sharper precision.",
        category: "Performance",
      },
      {
        title: "Multi-Document Comparison Mode",
        description:
          "Allow side-by-side synthesis and diffing across multiple uploaded PDFs and Word files.",
        category: "Feature",
      },
    ],
  },

  // 4. Heart Disease Prediction System
  {
    id: "heart-disease-prediction",
    title: "Heart Disease Prediction System",
    alternativeName: "CardioShield",
    tagline: "ML-Based Medical Prediction",
    shortDescription:
      "Predicts the likelihood of heart disease using patient health data and supervised machine learning models.",
    fullDescription:
      "Heart Disease Prediction System (CardioShield) is an AI-powered clinical diagnostic support tool utilizing supervised Machine Learning classifiers to predict the likelihood of coronary heart disease based on 13 critical medical attributes. Powered by a fine-tuned RBF Support Vector Machine achieving over 87% cross-validated accuracy, it offers both an interactive Streamlit analytics dashboard and a private Firebase-hosted web portal.",
    categories: ["Machine Learning", "Healthcare AI"],
    filterCategories: ["AI / ML", "Full-Stack"],
    featured: false,
    status: "Deployed Live",
    duration: "Academic Healthcare AI Project",
    projectType: "Individual Project",
    role: "ML Engineer & Full-Stack Developer",
    cardTech: ["Python", "Scikit-learn", "Pandas", "Streamlit"],
    thumbnail: "/cardioshield.png",
    illustration: "/images/projects/heart-disease.webp",
    imagePosition: "center center",
    imageScale: 1.08,
    accentColor: "#38BDF8",
    visualVariant: "heart",
    githubUrl: "https://github.com/Dasun-Git-2003/HDPS",
    liveDemoUrl: "https://protect-heart.web.app/",
    secondaryDemoUrl: "https://cardioshield.streamlit.app",
    secondaryDemoLabel: "Streamlit Analytics",
    images: [
      {
        type: "image",
        title: "CardioShield Web App Portal",
        caption:
          "Production web interface for instant coronary heart disease risk assessment across 13 clinical parameters.",
        src: "/cardioshield.png",
      },
      {
        type: "architecture",
        title: "Supervised ML & Deployment Architecture",
        caption:
          "Preprocessing pipeline (RobustScaler & SimpleImputer), RBF-SVM inference, and dual Streamlit/Firebase hosting.",
      },
    ],
    problemStatement:
      "Early screening for coronary heart disease requires synthesizing multiple clinical biomarkers quickly while preserving strict patient data privacy.",
    objectives: [
      "Build a reliable supervised ML pipeline evaluating 13 critical clinical indicators",
      "Benchmark SVM, Random Forest, and Logistic Regression classifiers with cross-validation",
      "Deliver private, fast inference accessible through both a web portal and analytics dashboard",
    ],
    targetUsers: [
      "Healthcare providers seeking rapid preliminary risk-screening support",
      "Medical data science researchers inspecting ROC and classification metrics",
    ],
    proposedSolution:
      "A fine-tuned RBF-SVM diagnostic pipeline coupled with RobustScaler/SimpleImputer preprocessing, hosted on Firebase App Hosting and Streamlit Cloud with client-side private inference.",
    realWorldApplications: [
      "Preliminary cardiovascular risk triage and clinical decision support",
      "Interactive healthcare analytics visualization with ROC curves and confusion matrices",
    ],
    impact:
      "Achieves 87%+ cross-validated accuracy while ensuring zero external patient database storage during web inference.",
    features: [
      {
        title: "Supervised ML Classifiers",
        description:
          "Benchmarks RBF-SVM, Random Forest, and Logistic Regression across 13 medical features.",
        icon: "Brain",
      },
      {
        title: "Robust Scaling & Imputation",
        description:
          "Dynamic RobustScaler and SimpleImputer pipeline handles outliers and missing clinical values cleanly.",
        icon: "Sliders",
      },
      {
        title: "Client-Side Private Inference",
        description:
          "Evaluates risk directly without persisting sensitive patient records in external databases.",
        icon: "Lock",
      },
      {
        title: "Full Diagnostic Analytics Suite",
        description:
          "Displays confusion matrices, ROC curves, and classification metrics on Streamlit Cloud.",
        icon: "BarChart3",
      },
      {
        title: "Dual Live Cloud Deployment",
        description:
          "Accessible via both the Firebase Web Portal and interactive Streamlit Analytics app.",
        icon: "HeartPulse",
      },
      {
        title: "Diagnostic Record Exports",
        description:
          "Supports real-time patient profiling and structured export of screening outputs.",
        icon: "FileText",
      },
    ],
    technologies: {
      "Programming Languages": ["Python"],
      "Machine Learning": [
        "Scikit-learn",
        "Supervised Learning",
        "Classification",
        "Feature Engineering",
        "Model Evaluation",
      ],
      Frontend: ["Streamlit", "Firebase Hosting"],
      "Development Tools": ["Pandas", "NumPy", "Matplotlib"],
    },
    architecture: {
      summary:
        "Clinical input vectors pass through RobustScaler and SimpleImputer preprocessing before scoring via the fine-tuned RBF-SVM classifier, surfaced through both Firebase web hosting and Streamlit analytics.",
      layers: [
        {
          layer: "User Interfaces",
          nodes: ["Firebase Web Portal", "Streamlit Cloud Analytics Dashboard"],
          accent: "cyan",
        },
        {
          layer: "Preprocessing Pipeline",
          nodes: ["13 Clinical Attributes", "SimpleImputer", "RobustScaler"],
          accent: "blue",
        },
        {
          layer: "Inference Engine",
          nodes: ["Fine-Tuned RBF-SVM (87%+ CV)", "Random Forest & LR Benchmarks"],
          accent: "purple",
        },
        {
          layer: "Diagnostic Output",
          nodes: ["Risk Probability Score", "ROC & Confusion Matrix Metrics"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "User inputs 13 clinical health indicators",
        "Preprocessing pipeline imputes and robustly scales features",
        "RBF-SVM classifier computes coronary heart disease risk probability",
        "Dashboard renders private diagnostic summary and evaluation visuals",
      ],
    },
    implementation: [
      {
        stage: "Clinical Data Cleaning & EDA",
        description:
          "Audited 13 cardiovascular attributes, analyzed feature correlations, and handled extreme biomarker values.",
        icon: "Database",
      },
      {
        stage: "Pipeline & Scaling Engineering",
        description:
          "Wrapped SimpleImputer and RobustScaler inside Scikit-learn pipelines to prevent validation leakage.",
        icon: "Sliders",
      },
      {
        stage: "Multi-Model Training & Cross-Validation",
        description:
          "Evaluated SVM, Random Forest, and Logistic Regression, selecting RBF-SVM at 87%+ cross-validated accuracy.",
        icon: "Brain",
      },
      {
        stage: "Dual Cloud Deployment",
        description:
          "Published the live web portal on Firebase and full model evaluation suite on Streamlit Cloud.",
        icon: "Rocket",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Sole ML Engineer & Developer",
      componentsDeveloped: [
        "Scikit-learn preprocessing & RBF-SVM classification pipeline",
        "Streamlit Cloud interactive analytics dashboard",
        "Firebase-hosted CardioShield web portal",
      ],
      responsibilities: [
        "Data preprocessing, model comparison, cross-validation, UI design, and live deployment",
      ],
      algorithmsImplemented: [
        "RBF Support Vector Machine (SVM), Random Forest, Logistic Regression",
        "RobustScaler & SimpleImputer preprocessing pipeline",
      ],
      problemsSolved: [
        "Protected sensitive patient inputs by running private inference without external database persistence",
      ],
      achievements: [
        "Achieved over 87% cross-validated classification accuracy",
        "Successfully deployed live on both Firebase and Streamlit Cloud",
      ],
    },
    metrics: [
      {
        label: "Cross-Validated Accuracy",
        value: "87%+",
        detail: "Fine-tuned RBF-SVM classifier",
      },
      {
        label: "Clinical Features",
        value: "13",
        detail: "Key cardiovascular biomarkers",
      },
      {
        label: "Models Benchmarked",
        value: "3",
        detail: "SVM, Random Forest, Logistic Regression",
      },
      {
        label: "Data Privacy",
        value: "100%",
        detail: "Client-side inference, zero external DB",
      },
    ],
    challenges: [
      {
        challenge:
          "Outliers in clinical biomarker values skewing distance-sensitive classifiers like SVM.",
        solution:
          "Replaced standard scaling with RobustScaler (median/IQR-based) inside a unified Scikit-learn pipeline.",
        outcome:
          "Stabilized cross-validation scores and improved RBF-SVM reliability above 87%.",
        lesson:
          "Matching scaler choice to clinical data skewness is crucial for SVM generalization.",
      },
    ],
    futureImprovements: [
      {
        title: "SHAP Explainability Breakdown",
        description:
          "Visualize per-patient feature contribution explanations alongside each risk score.",
        category: "AI Capability",
      },
      {
        title: "FHIR / EHR Interoperability",
        description:
          "Support standardized healthcare record imports for faster clinical intake.",
        category: "Integration",
      },
    ],
  },

  // 5. Haircut Prediction System
  {
    id: "haircut-prediction-system",
    title: "Haircut Prediction System",
    tagline: "AI Hairstyle Recommendation",
    shortDescription:
      "Recommends suitable hairstyles by analyzing facial features and face shapes using computer vision.",
    fullDescription:
      "An AI-powered hairstyle recommendation system that analyzes facial features and identifies face shapes through computer vision and deep learning models to deliver personalized hairstyle suggestions.",
    categories: ["Computer Vision", "Deep Learning"],
    filterCategories: ["AI / ML", "Computer Vision"],
    featured: false,
    status: "Completed",
    duration: "Computer Vision Project",
    projectType: "Individual Project",
    role: "Computer Vision & Deep Learning Developer",
    cardTech: ["Python", "TensorFlow", "PyTorch", "OpenCV"],
    thumbnail: "/images/projects/haircut-prediction.webp",
    illustration: "/images/projects/haircut-prediction.webp",
    imagePosition: "center center",
    imageScale: 1.06,
    accentColor: "#A855F7",
    visualVariant: "haircut",
    githubUrl: "https://github.com/Dasun-Git-2003/Haircut-Prediction-System.git",
    images: [
      {
        type: "visual",
        title: "Facial Landmark Detection & Hairstyle Recommendations",
        caption:
          "Computer vision analysis pipeline mapping facial proportions and face shapes to tailored hairstyle recommendations.",
        visualVariant: "haircut",
      },
      {
        type: "architecture",
        title: "Computer Vision Inference Pipeline",
        caption:
          "Image preprocessing with OpenCV followed by deep learning face-shape classification and recommendation logic.",
      },
    ],
    problemStatement:
      "Choosing a flattering hairstyle is difficult without understanding individual facial proportions and face-shape geometry.",
    objectives: [
      "Preprocess facial images reliably across lighting and framing variations",
      "Analyze facial features and accurately classify face shapes using deep learning",
      "Map classified face shapes to curated, personalized hairstyle recommendations",
    ],
    targetUsers: [
      "Individuals exploring flattering hairstyles before visiting a salon",
      "Barbershops and styling studios offering data-backed consultations",
    ],
    proposedSolution:
      "An OpenCV + TensorFlow/PyTorch computer vision system that detects and aligns faces, extracts structural facial features, classifies face shape, and returns matched hairstyle recommendations.",
    realWorldApplications: [
      "Virtual grooming and personal styling assistants",
      "Salon consultation kiosks and beauty-tech mobile applications",
    ],
    impact:
      "Applies practical computer vision and deep learning directly to an intuitive consumer personalization problem.",
    features: [
      {
        title: "Facial Feature Analysis",
        description:
          "Extracts facial proportions across forehead, cheekbones, and jawline to understand geometry.",
        icon: "ScanFace",
      },
      {
        title: "Face Shape Identification",
        description:
          "Deep learning classifier categorizes user face shapes from preprocessed facial regions.",
        icon: "Brain",
      },
      {
        title: "OpenCV Image Preprocessing",
        description:
          "Performs face detection, cropping, alignment, resizing, and normalization for reliable inference.",
        icon: "Sliders",
      },
      {
        title: "CV-Based Recommendation Engine",
        description:
          "Matches predicted face shapes to hairstyles proven to complement those proportions.",
        icon: "Scissors",
      },
      {
        title: "Personalized Hairstyle Suggestions",
        description:
          "Presents tailored hairstyle options cleanly based on the analyzed facial profile.",
        icon: "Sparkles",
      },
    ],
    technologies: {
      "Programming Languages": ["Python"],
      "Deep Learning": ["TensorFlow", "PyTorch", "Convolutional Neural Networks"],
      "Machine Learning": ["OpenCV", "Image Processing", "Facial Feature Analysis"],
      "Development Tools": ["Git", "GitHub"],
    },
    architecture: {
      summary:
        "Input portraits pass through OpenCV face detection and preprocessing before entering a deep learning face-shape classifier whose predictions drive the hairstyle recommendation matcher.",
      layers: [
        {
          layer: "Input & Preprocessing",
          nodes: ["Portrait Input", "OpenCV Face Detection & ROI Crop", "Normalization"],
          accent: "cyan",
        },
        {
          layer: "Feature & Shape Model",
          nodes: ["TensorFlow / PyTorch CNN", "Facial Feature Extractor", "Face Shape Classifier"],
          accent: "purple",
        },
        {
          layer: "Recommendation Engine",
          nodes: ["Shape-to-Style Knowledge Rules", "Personalized Hairstyle Suggestions"],
          accent: "blue",
        },
      ],
      dataFlow: [
        "User portrait image is loaded into the OpenCV preprocessing pipeline",
        "Face region is detected, aligned, resized, and normalized into model tensors",
        "Deep learning model classifies the underlying face shape",
        "Recommendation module outputs suitable hairstyle suggestions",
      ],
    },
    implementation: [
      {
        stage: "Dataset Preparation & Preprocessing",
        description:
          "Built OpenCV routines for face cropping, alignment, resizing, and augmentation to standardize training inputs.",
        icon: "Sliders",
      },
      {
        stage: "Deep Learning Model Training",
        description:
          "Trained and evaluated CNN face-shape classification models using TensorFlow and PyTorch.",
        icon: "Brain",
      },
      {
        stage: "Recommendation Mapping",
        description:
          "Mapped predicted face shape categories to curated, proportionate hairstyle recommendations.",
        icon: "Sparkles",
      },
      {
        stage: "Testing & Repository Packaging",
        description:
          "Tested end-to-end inference across diverse portrait images and published the codebase to GitHub.",
        icon: "CheckCircle2",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Sole Developer",
      componentsDeveloped: [
        "OpenCV facial detection and image preprocessing module",
        "Deep learning face-shape classification pipeline",
        "Personalized hairstyle recommendation engine",
      ],
      responsibilities: [
        "End-to-end computer vision pipeline design, model training, and inference integration",
      ],
      algorithmsImplemented: [
        "CNN-based face-shape image classification",
        "Automated face ROI alignment and preprocessing",
      ],
      problemsSolved: [
        "Reduced inference noise from background clutter and uneven image sizes via consistent ROI cropping",
      ],
    },
    challenges: [
      {
        challenge:
          "Variations in head pose, lighting, and background clutter degrading classification accuracy.",
        solution:
          "Introduced OpenCV face detection, tight ROI cropping, and normalized input dimensions prior to model inference.",
        outcome:
          "Made face-shape predictions significantly more consistent across real-world portraits.",
        lesson:
          "Robust image preprocessing often yields bigger accuracy gains in computer vision than model depth alone.",
      },
    ],
    futureImprovements: [
      {
        title: "Virtual Try-On Overlay",
        description:
          "Add generative or AR hairstyle preview overlays directly onto the user's photo.",
        category: "AI Capability",
      },
      {
        title: "Mobile Camera Live Inference",
        description:
          "Export quantized ONNX/TFLite models for real-time on-device smartphone recommendations.",
        category: "Performance",
      },
    ],
  },

  // 6. Rice Variety Classification
  {
    id: "rice-variety-classification",
    title: "Rice Variety Classification",
    tagline: "Machine Learning Classification",
    shortDescription:
      "Classifies rice varieties using multiple machine learning models, hyperparameter optimization, and performance evaluation.",
    fullDescription:
      "An end-to-end supervised Machine Learning classification pipeline designed to accurately distinguish between rice grain varieties using morphological feature analysis, systematic data preprocessing, model benchmarking, and hyperparameter tuning.",
    categories: ["Machine Learning", "Classification"],
    filterCategories: ["AI / ML"],
    featured: false,
    status: "Completed",
    duration: "Academic ML Project",
    projectType: "Individual Project",
    role: "ML Engineer & Data Scientist",
    cardTech: ["Python", "Scikit-learn", "Pandas", "NumPy"],
    thumbnail: "/images/projects/rice-classification.webp",
    illustration: "/images/projects/rice-classification.webp",
    imagePosition: "center center",
    imageScale: 1.08,
    accentColor: "#38BDF8",
    visualVariant: "rice",
    images: [
      {
        type: "visual",
        title: "AI Rice Grain Classification Interface",
        caption:
          "Morphological feature classification workflow evaluating grain geometry across supervised ML classifiers.",
        visualVariant: "rice",
      },
      {
        type: "architecture",
        title: "ML Training & Evaluation Pipeline",
        caption:
          "Structured preprocessing, feature scaling, cross-validated hyperparameter tuning, and multi-model benchmarking.",
      },
    ],
    problemStatement:
      "Manual visual inspection of rice grain varieties is time-consuming, subjective, and prone to human fatigue in agricultural quality assurance.",
    objectives: [
      "Analyze morphological features of rice grains through Exploratory Data Analysis (EDA)",
      "Train and compare multiple supervised classification algorithms",
      "Optimize model hyperparameters and evaluate performance using rigorous classification metrics",
    ],
    targetUsers: [
      "Agricultural quality control analysts",
      "Food processing and grain grading researchers",
    ],
    proposedSolution:
      "A reproducible Python and Scikit-learn classification workflow combining feature scaling, outlier handling, grid-search hyperparameter optimization, and cross-validated model evaluation.",
    realWorldApplications: [
      "Automated grain variety verification and purity assessment in agricultural supply chains",
      "Educational benchmark for tabular morphological classification workflows",
    ],
    impact:
      "Demonstrates disciplined ML engineering methodology from raw tabular feature exploration to tuned classifier evaluation.",
    features: [
      {
        title: "Exploratory Data Analysis",
        description:
          "Inspects morphological feature distributions, correlations, and class balance across rice varieties.",
        icon: "BarChart3",
      },
      {
        title: "Preprocessing & Feature Scaling",
        description:
          "Standardizes numerical grain attributes and prepares clean train/test splits without data leakage.",
        icon: "Sliders",
      },
      {
        title: "Multi-Model Benchmarking",
        description:
          "Compares classical classifiers including Logistic Regression, SVM, Random Forest, and Gradient Boosting.",
        icon: "Brain",
      },
      {
        title: "Hyperparameter Optimization",
        description:
          "Systematically tunes model parameters via cross-validation to maximize generalization.",
        icon: "Sparkles",
      },
      {
        title: "Comprehensive Model Evaluation",
        description:
          "Assesses classifiers with confusion matrices, precision, recall, F1-score, and ROC curves.",
        icon: "CheckCircle2",
      },
    ],
    technologies: {
      "Programming Languages": ["Python"],
      "Machine Learning": [
        "Scikit-learn",
        "Supervised Learning",
        "Classification",
        "Hyperparameter Tuning",
        "Model Evaluation",
      ],
      "Development Tools": ["Pandas", "NumPy", "Matplotlib", "Seaborn", "Jupyter"],
    },
    architecture: {
      summary:
        "A clean tabular ML pipeline progressing from morphological dataset ingestion through EDA, scaling, cross-validated model selection, and comparative evaluation.",
      layers: [
        {
          layer: "Data Ingestion & EDA",
          nodes: ["Morphological Grain Dataset", "Distribution & Correlation Analysis"],
          accent: "cyan",
        },
        {
          layer: "Feature Pipeline",
          nodes: ["Missing/Outlier Checks", "Feature Scaling", "Stratified Split"],
          accent: "blue",
        },
        {
          layer: "Training & Tuning",
          nodes: ["Multi-Classifier Training", "Cross-Validation Grid Search"],
          accent: "purple",
        },
        {
          layer: "Evaluation",
          nodes: ["Confusion Matrix", "Precision / Recall / F1", "Model Selection"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "Load morphological grain feature dataset into Pandas",
        "Analyze feature correlations and apply leakage-free scaling inside splits",
        "Train and tune multiple supervised classifiers using k-fold cross-validation",
        "Compare evaluation metrics to select the highest-generalizing model",
      ],
    },
    implementation: [
      {
        stage: "Data Exploration & Quality Audit",
        description:
          "Visualized feature distributions, checked class balance, and identified strongly discriminative geometric features.",
        icon: "Database",
      },
      {
        stage: "Feature Engineering & Preprocessing",
        description:
          "Applied feature scaling and stratified splitting to preserve class proportions across validation folds.",
        icon: "Sliders",
      },
      {
        stage: "Model Training & Hyperparameter Tuning",
        description:
          "Trained multiple supervised models and optimized key hyperparameters using cross-validation.",
        icon: "Brain",
      },
      {
        stage: "Comparative Evaluation",
        description:
          "Benchmarked classifiers across accuracy, precision, recall, F1-score, and confusion matrix error patterns.",
        icon: "BarChart3",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Sole Developer & Data Scientist",
      componentsDeveloped: [
        "Complete EDA and visual feature analysis notebooks",
        "Reusable preprocessing and multi-model evaluation pipeline",
      ],
      responsibilities: [
        "Dataset cleaning, feature scaling, and stratified split design",
        "Model selection, hyperparameter tuning, and metric comparison",
      ],
      algorithmsImplemented: [
        "Supervised multi-model classification benchmarking with Scikit-learn",
        "Cross-validated hyperparameter tuning pipeline",
      ],
      problemsSolved: [
        "Mitigated feature scale sensitivity across distance-based classifiers via standardized pipelines",
      ],
    },
    challenges: [
      {
        challenge:
          "Overlapping morphological dimensions between visually similar rice grain varieties.",
        solution:
          "Evaluated non-linear decision boundaries alongside linear baselines and tuned regularization parameters via cross-validation.",
        outcome:
          "Achieved stronger class separation without overfitting the training split.",
        lesson:
          "Systematic cross-validation and error inspection are critical when classes share overlapping feature distributions.",
      },
    ],
    futureImprovements: [
      {
        title: "CNN Direct Grain Image Classification",
        description:
          "Extend from tabular morphological measurements to direct computer-vision grading from camera images.",
        category: "AI Capability",
      },
      {
        title: "Interactive Web Inference App",
        description:
          "Deploy the tuned classifier behind a FastAPI + React interface for real-time batch grain predictions.",
        category: "Feature",
      },
    ],
  },

  // 7. Grocery Delivery Mobile Application
  {
    id: "grocery-wmt",
    title: "Grocery Delivery Mobile Application",
    alternativeName: "WMT Group Project",
    tagline: "Full-Stack Mobile Delivery Platform",
    shortDescription:
      "A dual-role React Native grocery delivery app with real-time order tracking, Stripe payments, and admin workflows.",
    fullDescription:
      "A full-stack grocery delivery mobile application built as a Year 2 Web and Mobile Technology group project at SLIIT. Supporting both Customer and Admin roles, it covers the complete order lifecycle from browsing stores and products to Stripe checkout, real-time delivery tracking, and customer support tickets.",
    categories: ["Mobile", "Full-Stack"],
    filterCategories: ["Mobile", "Full-Stack"],
    featured: false,
    status: "Completed",
    duration: "Year 2 SLIIT Group Project",
    projectType: "Group Project",
    role: "Full-Stack Mobile Developer",
    cardTech: ["React Native", "Node.js", "MongoDB", "Express"],
    thumbnail: "/grocery.png",
    illustration: "/images/projects/grocery-delivery.webp",
    imagePosition: "center center",
    imageScale: 1.04,
    accentColor: "#10B981",
    visualVariant: "image",
    githubUrl: "https://github.com/Dasun-Git-2003/Grocery-Management-System-",
    images: [
      {
        type: "image",
        title: "GroceryApp Mobile Interface",
        caption:
          "React Native & Expo customer shopping experience with real-time delivery tracking and Stripe checkout.",
        src: "/grocery.png",
      },
      {
        type: "architecture",
        title: "Full-Stack Mobile & REST Architecture",
        caption:
          "React Native (Expo) mobile client connected to Node.js/Express REST APIs, MongoDB, Stripe, and Nodemailer.",
      },
    ],
    problemStatement:
      "Local grocery shoppers and store administrators need a unified mobile workflow that handles catalog management, flexible payment methods, delivery tracking, and customer issue resolution.",
    objectives: [
      "Support distinct Customer and Admin role workflows with secure JWT authentication",
      "Implement complete browse → cart → checkout → real-time delivery tracking lifecycle",
      "Integrate Stripe payments, bank transfers, cash-on-delivery, and support tickets",
    ],
    targetUsers: [
      "Everyday grocery customers ordering from local stores",
      "Store and operations administrators managing inventory, orders, and support",
    ],
    proposedSolution:
      "A React Native (Expo) mobile application backed by a Node.js, Express.js, and MongoDB REST API featuring Stripe payment processing, JWT + bcrypt security, and Nodemailer OTP resets.",
    realWorldApplications: [
      "Multi-store local grocery e-commerce and same-day delivery operations",
    ],
    impact:
      "Delivered a complete, end-to-end production-style mobile commerce platform in collaboration with a 5-member SLIIT engineering team.",
    features: [
      {
        title: "Dual Customer & Admin Roles",
        description:
          "Role-based React Navigation routing separates customer shopping from admin management panels.",
        icon: "Layers",
      },
      {
        title: "Complete Order Lifecycle",
        description:
          "Supports store browsing, cart updates, checkout, and real-time delivery status tracking.",
        icon: "ShoppingCart",
      },
      {
        title: "Stripe & Flexible Payments",
        description:
          "Processes card payments via Stripe API alongside bank transfer, COD, and refund oversight.",
        icon: "CreditCard",
      },
      {
        title: "JWT Auth & OTP Email Reset",
        description:
          "Secures sessions with JWT + bcrypt and handles password recovery via Nodemailer OTP emails.",
        icon: "Lock",
      },
    ],
    technologies: {
      Frontend: ["React Native", "Expo"],
      Backend: ["Node.js", "Express.js", "REST APIs"],
      Databases: ["MongoDB", "Mongoose"],
      "APIs & Integrations": ["Stripe API", "JWT", "Nodemailer"],
      "Development Tools": ["Git", "GitHub"],
    },
    architecture: {
      summary:
        "React Native Expo mobile app communicates with an Express/Node.js REST API backed by MongoDB, integrating Stripe for payments and Nodemailer for OTP authentication emails.",
      layers: [
        {
          layer: "Mobile Client",
          nodes: ["React Native & Expo", "Customer & Admin Role Flows"],
          accent: "cyan",
        },
        {
          layer: "Backend API",
          nodes: ["Node.js & Express.js", "JWT Auth & Role Middleware"],
          accent: "blue",
        },
        {
          layer: "External Services",
          nodes: ["Stripe Payment Gateway", "Nodemailer OTP Service"],
          accent: "purple",
        },
        {
          layer: "Database",
          nodes: ["MongoDB & Mongoose Models"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "Authenticated user browses stores and adds products to cart in React Native",
        "Express API validates stock and creates Stripe payment intent or COD order",
        "MongoDB persists order state, delivery status, and support tickets",
        "Admin panel updates order tracking and resolves customer inquiries in real time",
      ],
    },
    implementation: [
      {
        stage: "Database Schema & REST API Design",
        description:
          "Modeled users, stores, products, orders, payments, and support tickets in MongoDB/Mongoose.",
        icon: "Database",
      },
      {
        stage: "Authentication & Stripe Integration",
        description:
          "Implemented JWT/bcrypt security, Nodemailer OTP password resets, and Stripe checkout flows.",
        icon: "Plug",
      },
      {
        stage: "React Native Role-Based UI",
        description:
          "Built intuitive Customer and Admin screens with Expo image uploads and live order status views.",
        icon: "Layout",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Full-Stack Team Developer",
      componentsDeveloped: [
        "Full-stack mobile features and REST API integrations within the WMT team project",
      ],
      responsibilities: [
        "Collaborated across backend endpoints, database integration, and React Native screens",
      ],
      problemsSolved: [
        "Coordinated shared API contracts and Base64 image handling across mobile and backend modules",
      ],
      teamScopeSummary:
        "Built collaboratively by a 5-member Year 2 SLIIT Web and Mobile Technology team covering both Customer and Admin mobile workflows.",
      teamMembers: [
        "Dilmi Amarakoon",
        "Binithi Jayaweera",
        "Pamuditha Athukorala",
        "Sakith Nishshanka",
        "Dasun Dilshan",
      ],
      teamCollaboration:
        "Worked alongside Dilmi Amarakoon, Binithi Jayaweera, Pamuditha Athukorala, and Sakith Nishshanka using GitHub version control.",
    },
    challenges: [
      {
        challenge:
          "Handling product and store image uploads reliably across mobile devices without external cloud buckets.",
        solution:
          "Integrated expo-image-picker with controlled Base64 encoding and backend payload validation.",
        outcome:
          "Enabled seamless admin product image management directly from mobile devices.",
        lesson:
          "Designing clean image compression and validation early prevents payload bottlenecks in mobile APIs.",
      },
    ],
    futureImprovements: [
      {
        title: "Push Notifications for Live Delivery Updates",
        description:
          "Send instant Expo push alerts when order status changes from packed to out-for-delivery.",
        category: "Feature",
      },
    ],
  },

  // 8. Advertising Agency Management System
  {
    id: "advertising-agency",
    title: "Advertising Agency Management System",
    tagline: "Campaign & Client Operations Platform",
    shortDescription:
      "A web-based agency management platform coordinating advertising campaigns, client accounts, scheduling, and analytics.",
    fullDescription:
      "A structured full-stack Advertising Agency Management System built to streamline campaign planning, client onboarding, media scheduling, budget tracking, and operational workflows within a unified web portal.",
    categories: ["Full-Stack", "Web App"],
    filterCategories: ["Full-Stack"],
    featured: false,
    status: "Completed",
    duration: "Academic Web Engineering Project",
    projectType: "Group Project",
    role: "Full-Stack Web Developer",
    cardTech: ["HTML", "CSS", "Java", "MySQL"],
    thumbnail: "/images/projects/advertising-agency.webp",
    illustration: "/images/projects/advertising-agency.webp",
    imagePosition: "right center",
    imageScale: 1.08,
    accentColor: "#9333EA",
    visualVariant: "image",
    githubUrl: "https://github.com/Dasun-Git-2003/Advertising_Agency.git",
    images: [
      {
        type: "architecture",
        title: "Campaign & Client Management Architecture",
        caption:
          "Layered web application organizing client portals, campaign CRUD services, and relational database persistence.",
      },
    ],
    problemStatement:
      "Managing multiple advertising clients, campaign schedules, creative deliverables, and billing records across disconnected spreadsheets leads to missed deadlines and poor visibility.",
    objectives: [
      "Centralize client account records, campaign briefs, and active media schedules",
      "Provide structured CRUD workflows for agency managers and campaign coordinators",
      "Maintain consistent relational tracking of campaigns, bookings, and operational status",
    ],
    targetUsers: [
      "Advertising agency account managers and campaign planners",
      "Business clients tracking advertising campaign schedules and deliverables",
    ],
    proposedSolution:
      "A full-stack web management platform uniting client management, campaign scheduling, and database-backed operational workflows under a clean role-aware interface.",
    realWorldApplications: [
      "Digital and traditional advertising agency client/campaign coordination",
    ],
    impact:
      "Streamlines agency campaign operations into a single structured database-driven web portal.",
    features: [
      {
        title: "Campaign Lifecycle Management",
        description:
          "Creates, updates, schedules, and tracks advertising campaigns across client accounts.",
        icon: "Workflow",
      },
      {
        title: "Client & Account Directory",
        description:
          "Maintains organized client profiles, campaign briefs, and engagement history.",
        icon: "Layers",
      },
      {
        title: "Role-Based Portal Access",
        description:
          "Provides structured authentication and operational views for agency staff and clients.",
        icon: "Lock",
      },
      {
        title: "Campaign Status & Reporting",
        description:
          "Gives coordinators clear visibility into active campaigns, timelines, and deliverables.",
        icon: "BarChart3",
      },
    ],
    technologies: {
      "Programming Languages": ["Java", "HTML", "CSS"],
      Backend: ["Web MVC Services"],
      Databases: ["MySQL"],
      "Development Tools": ["Git", "GitHub"],
    },
    architecture: {
      summary:
        "A layered web architecture connecting responsive client/staff views to server-side controllers and relational MySQL tables storing clients, campaigns, and schedules.",
      layers: [
        {
          layer: "Presentation Layer",
          nodes: ["Agency Dashboard UI", "Client & Campaign Forms"],
          accent: "cyan",
        },
        {
          layer: "Application Logic",
          nodes: ["Authentication & Session Control", "Campaign & Client CRUD Controllers"],
          accent: "purple",
        },
        {
          layer: "Database Layer",
          nodes: ["Relational MySQL Schema", "Campaign & Client Records"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "Authorized staff or client logs into the agency management portal",
        "Campaign briefs and schedule updates are validated by backend controllers",
        "Relational database stores synchronized campaign, client, and schedule data",
      ],
    },
    implementation: [
      {
        stage: "Requirements & Relational Modeling",
        description:
          "Designed normalized relational entities for clients, campaigns, bookings, and agency staff.",
        icon: "Database",
      },
      {
        stage: "Backend CRUD & Auth Development",
        description:
          "Built server-side controllers and session handling for campaign and client operations.",
        icon: "Server",
      },
      {
        stage: "Frontend Dashboard Integration",
        description:
          "Developed structured management pages and validated end-to-end campaign workflows.",
        icon: "Layout",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Full-Stack Web Developer",
      componentsDeveloped: [
        "Campaign and client management workflows",
        "Database-backed web pages and CRUD controllers",
      ],
      responsibilities: [
        "Implemented frontend interfaces, backend logic, and database integration with the project team",
      ],
      problemsSolved: [
        "Unified scattered campaign and client booking workflows into consistent relational forms",
      ],
    },
    challenges: [
      {
        challenge:
          "Keeping multi-entity campaign, client, and schedule forms synchronized across team modules.",
        solution:
          "Standardized shared database schemas and controller routing conventions across the repository.",
        outcome:
          "Enabled smooth integration across all agency management modules.",
        lesson:
          "Early schema alignment prevents merge conflicts in collaborative full-stack web projects.",
      },
    ],
    futureImprovements: [
      {
        title: "AI Ad Copy & Campaign Analytics Assistant",
        description:
          "Integrate LLM-assisted ad copy generation and automated ROI reporting dashboards.",
        category: "AI Capability",
      },
    ],
  },

  // 9. Vehicle Parking Management System
  {
    id: "vehicle-parking-system",
    title: "Vehicle Parking Management System",
    tagline: "Enterprise Slot Allocation Web App",
    shortDescription:
      "A JSP/Servlet MVC web platform coordinating real-time parking entries, Quick Sort slot optimization, and billing.",
    fullDescription:
      "A secure web-based enterprise parking management system built with Java JSP/Servlet MVC architecture. It coordinates real-time vehicle entries, dynamic slot allocation, Quick Sort-powered slot optimization and search indexing, automated checkout invoicing, and concurrent local file-based persistence.",
    categories: ["Full-Stack", "Algorithms"],
    filterCategories: ["Full-Stack"],
    featured: false,
    status: "Completed",
    duration: "Academic Java Engineering Project",
    projectType: "Individual Project",
    role: "Java Web Developer",
    cardTech: ["Java", "JSP", "Servlet", "CSS"],
    thumbnail: "/parkme.jpg",
    illustration: "/images/projects/vehicle-parking.webp",
    imagePosition: "right center",
    imageScale: 1.08,
    accentColor: "#38BDF8",
    visualVariant: "image",
    githubUrl: "https://github.com/Dasun-Git-2003/ParkMe.git",
    images: [
      {
        type: "image",
        title: "Vehicle Parking Management Dashboard",
        caption:
          "Java JSP/Servlet MVC portal for vehicle check-in, slot optimization, and automated billing.",
        src: "/parkme.jpg",
      },
      {
        type: "architecture",
        title: "JSP/Servlet MVC & Storage Architecture",
        caption:
          "Role-based MVC architecture with custom Quick Sort slot indexing and concurrent file storage.",
      },
    ],
    problemStatement:
      "Manual parking lot tracking leads to slow vehicle lookup, uneven slot utilization, and error-prone departure billing.",
    objectives: [
      "Implement clean Java JSP/Servlet MVC separation with Admin/Operator access control",
      "Optimize slot organization and license-plate search using custom Quick Sort algorithms",
      "Automate checkout billing and detailed activity log exports",
    ],
    targetUsers: [
      "Parking facility operators managing live entries and exits",
      "Facility administrators auditing revenue logs and slot utilization",
    ],
    proposedSolution:
      "A structured Java Servlet/JSP web application combining session-based RBAC, dynamic slot allocation rules, custom Quick Sort indexing, and thread-safe file persistence.",
    realWorldApplications: [
      "Commercial building and campus vehicle entry/exit management",
    ],
    impact:
      "Demonstrates strong foundational mastery of MVC architecture, custom sorting algorithms, and concurrent persistence in core Java.",
    features: [
      {
        title: "JSP & Servlet MVC Architecture",
        description:
          "Clean separation of views, controllers, and domain models for maintainable Java web engineering.",
        icon: "Layers",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Session-based authentication distinguishing Admin and Operator permissions cleanly.",
        icon: "Lock",
      },
      {
        title: "Quick Sort Slot Optimization",
        description:
          "Custom Quick Sort implementation organizes slots and accelerates vehicle lookup by plate or category.",
        icon: "Workflow",
      },
      {
        title: "Automated Checkout Billing",
        description:
          "Calculates parking duration charges automatically and exports detailed activity logs.",
        icon: "Calculator",
      },
    ],
    technologies: {
      "Programming Languages": ["Java", "HTML", "CSS"],
      Backend: ["JSP", "Java Servlets", "MVC Architecture"],
      Databases: ["Concurrent File-Based Storage Engine"],
    },
    architecture: {
      summary:
        "JSP views communicate with Java Servlet controllers enforcing RBAC sessions, delegating slot sorting to custom Quick Sort services backed by a synchronized local storage engine.",
      layers: [
        {
          layer: "Presentation Layer",
          nodes: ["JSP Dashboards", "HTML / CSS Operator UI"],
          accent: "cyan",
        },
        {
          layer: "Controller & Auth",
          nodes: ["Java Servlets", "Session RBAC (Admin / Operator)"],
          accent: "blue",
        },
        {
          layer: "Business Logic",
          nodes: ["Quick Sort Slot Optimizer", "Billing & Log Export Service"],
          accent: "purple",
        },
        {
          layer: "Storage Layer",
          nodes: ["Concurrent File-Based Persistence"],
          accent: "emerald",
        },
      ],
      dataFlow: [
        "Operator logs in via authenticated Servlet session",
        "Vehicle entry triggers slot allocation and Quick Sort index refresh",
        "Departure calculates billing automatically and writes audit logs safely",
      ],
    },
    implementation: [
      {
        stage: "MVC & Domain Design",
        description:
          "Structured Java entity models, Servlet controllers, and JSP templates with clear boundaries.",
        icon: "Compass",
      },
      {
        stage: "Algorithm & Storage Implementation",
        description:
          "Implemented custom Quick Sort indexing and synchronized read-write file storage.",
        icon: "Server",
      },
      {
        stage: "Billing & Dashboard Testing",
        description:
          "Verified role permissions, concurrent entry logging, and automated checkout invoice calculations.",
        icon: "CheckCircle2",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Sole Developer",
      componentsDeveloped: [
        "JSP/Servlet MVC application and session RBAC",
        "Custom Quick Sort slot optimizer and concurrent file storage engine",
      ],
      responsibilities: [
        "Full backend logic, algorithm implementation, persistence safety, and web UI",
      ],
      algorithmsImplemented: [
        "Custom Quick Sort algorithm for slot organization and search indexing",
      ],
      problemsSolved: [
        "Prevented file corruption during simultaneous operator updates via synchronized read-write access",
      ],
    },
    challenges: [
      {
        challenge:
          "Preventing race conditions when multiple operators update parking records in flat files.",
        solution:
          "Wrapped persistence operations in synchronized concurrent read-write locks.",
        outcome:
          "Maintained consistent slot counts and clean billing records across rapid operations.",
        lesson:
          "Concurrency discipline matters even in lightweight file-based persistence architectures.",
      },
    ],
    futureImprovements: [
      {
        title: "ANPR Camera License-Plate Scanning",
        description:
          "Integrate OpenCV automatic number-plate recognition for barrier-free vehicle check-in.",
        category: "AI Capability",
      },
    ],
  },

  // 10. Smart Lighting Automation System
  {
    id: "smart-home-automation",
    title: "Smart Lighting Automation System",
    tagline: "ESP32 & Arduino IoT Node System",
    shortDescription:
      "An IoT automation system integrating ESP32/Arduino sensors for intelligent lighting, motion alerts, and RFID access.",
    fullDescription:
      "An IoT-based smart lighting and home automation system built on ESP32 and Arduino microcontrollers that coordinates multi-sensor switches and secure entry controls—combining LDR automated lighting, PIR motion security alerts, RFID door-lock validation, and a local network control server.",
    categories: ["IoT", "Embedded"],
    filterCategories: ["IoT"],
    featured: false,
    status: "Completed",
    duration: "IoT Academic Project",
    projectType: "Individual Project",
    role: "IoT & Embedded Systems Developer",
    cardTech: ["Arduino", "ESP32", "C++", "IoT"],
    thumbnail: "/smarthome.png",
    illustration: "/images/projects/smart-lighting.webp",
    imagePosition: "center center",
    imageScale: 1.08,
    accentColor: "#A855F7",
    visualVariant: "image",
    images: [
      {
        type: "image",
        title: "Smart Lighting & Home IoT Prototype",
        caption:
          "ESP32 and Arduino multi-sensor automation node integrating LDR lighting, PIR security, and RFID access.",
        src: "/smarthome.png",
      },
      {
        type: "architecture",
        title: "Embedded Sensor & Local Server Flow",
        caption:
          "Hardware sensor inputs processed by ESP32/Arduino firmware with low-power states and local HTTP/WebSocket control.",
      },
    ],
    problemStatement:
      "Conventional residential lighting and entry systems waste energy and lack automated security monitoring or centralized local network control.",
    objectives: [
      "Automate ambient lighting using LDR sensors with hysteresis stabilization",
      "Detect unauthorized movement via PIR motion sensors and trigger security alerts",
      "Secure door access with encrypted local RFID card validation",
    ],
    targetUsers: [
      "Homeowners seeking low-cost, privacy-first local IoT automation",
      "Embedded systems and smart-building learners",
    ],
    proposedSolution:
      "A low-power ESP32/Arduino firmware architecture uniting LDR, PIR, and RFID hardware modules with a local WebSocket/HTTP control server.",
    realWorldApplications: [
      "Energy-efficient smart lighting and residential perimeter security",
      "Offline-capable smart access control nodes",
    ],
    impact:
      "Demonstrates practical hardware-software integration, real-time sensor debouncing, and low-power embedded engineering.",
    features: [
      {
        title: "ESP32 & Arduino Integration",
        description:
          "Coordinates multi-sensor bus communication across microcontrollers and actuator relays.",
        icon: "Cpu",
      },
      {
        title: "LDR Automated Lighting",
        description:
          "Adjusts lighting automatically using threshold hysteresis to prevent flickering at dusk.",
        icon: "Sparkles",
      },
      {
        title: "PIR Motion Security Alerts",
        description:
          "Tracks unexpected movement and routes real-time security notifications.",
        icon: "ShieldCheck",
      },
      {
        title: "RFID Access Control",
        description:
          "Validates authorized access cards against local encrypted ID storage for door unlocking.",
        icon: "Lock",
      },
      {
        title: "Local Network Control Server",
        description:
          "Streams live sensor states and accepts commands over local HTTP/WebSocket without cloud lag.",
        icon: "Wifi",
      },
    ],
    technologies: {
      "Programming Languages": ["C++"],
      "APIs & Integrations": ["WebSocket", "Local HTTP Server"],
      "Development Tools": ["ESP32", "Arduino", "RFID", "PIR / LDR Sensors"],
    },
    architecture: {
      summary:
        "Environmental and security sensors feed into ESP32/Arduino firmware running hysteresis and validation logic, driving relays and exposing real-time status over a local network server.",
      layers: [
        {
          layer: "Sensor Layer",
          nodes: ["LDR Light Sensor", "PIR Motion Sensor", "RFID Card Reader"],
          accent: "cyan",
        },
        {
          layer: "Microcontroller Firmware",
          nodes: ["ESP32 & Arduino C++ Core", "Hysteresis & Power-Sleep Logic"],
          accent: "purple",
        },
        {
          layer: "Actuation & Control",
          nodes: ["Lighting & Lock Relays", "Local HTTP / WebSocket Server"],
          accent: "blue",
        },
      ],
      dataFlow: [
        "LDR, PIR, and RFID modules stream real-time hardware signals to the microcontroller",
        "Firmware applies hysteresis thresholds and encrypted RFID validation",
        "Relays toggle lights or door locks while updating the local web server state",
      ],
    },
    implementation: [
      {
        stage: "Circuit & Sensor Wiring",
        description:
          "Interfaced LDR, PIR, RFID reader, and relay actuators with ESP32/Arduino pins safely.",
        icon: "Compass",
      },
      {
        stage: "Embedded C++ Firmware & Sleep Cycles",
        description:
          "Implemented sensor hysteresis, encrypted ID checks, and low-power sleep routines.",
        icon: "Server",
      },
      {
        stage: "Local Control Dashboard",
        description:
          "Exposed real-time sensor state and manual override controls via a local network server.",
        icon: "Layout",
      },
    ],
    contributions: {
      isVerified: true,
      role: "Hardware & Firmware Developer",
      componentsDeveloped: [
        "ESP32/Arduino C++ automation firmware",
        "Local HTTP/WebSocket sensor telemetry server",
      ],
      responsibilities: [
        "Circuit integration, sensor calibration, RFID logic, and power optimization",
      ],
      problemsSolved: [
        "Eliminated rapid relay chatter in dim lighting by introducing dual-threshold hysteresis",
      ],
    },
    challenges: [
      {
        challenge:
          "Ambient light fluctuations near sunset causing lights to rapidly switch on and off.",
        solution:
          "Implemented software hysteresis with distinct turn-on and turn-off thresholds plus debounce timing.",
        outcome: "Delivered smooth, stable automated lighting transitions.",
        lesson:
          "Physical sensor signals always require filtering and hysteresis in real-world embedded systems.",
      },
    ],
    futureImprovements: [
      {
        title: "MQTT & Home Assistant Integration",
        description:
          "Publish sensor topics over MQTT for seamless integration into open-source smart home hubs.",
        category: "Integration",
      },
    ],
  },
];
