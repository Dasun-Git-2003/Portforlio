"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Download,
  Mail,
  Award,
  BookOpen,
  ArrowUpRight,
  Sparkles,
  Code2,
  Terminal,
  Server,
  Layers,
  HeartHandshake,
  BrainCircuit
} from "lucide-react";

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);
import Navbar from "@/components/Navbar";
import ParticleBackground from "@/components/ParticleBackground";
import TitleRotator from "@/components/TitleRotator";
import AvatarAI from "@/components/AvatarAI";
import StatCounter from "@/components/StatCounter";
import SkillSphere from "@/components/SkillSphere";
import ProjectCard, { ProjectData } from "@/components/ProjectCard";
import Timeline from "@/components/Timeline";
import ContactForm from "@/components/ContactForm";

// Projects list
const projects: ProjectData[] = [
  {
    title: "CardioShield",
    description: "An AI-powered diagnostic helper system that utilizes supervised Machine Learning classifiers to predict the likelihood of coronary heart disease. This application serves as a client-side clinical support tool for healthcare providers, allowing rapid risk assessment based on 13 critical medical attributes. The machine learning pipeline utilizes a fine-tuned Support Vector Machine (RBF-SVM) classifier that achieves an accuracy of over 87% with cross-validation, guaranteeing high reliability without data leaving the user's browser.",
    features: [
      "Supervised ML classification models (SVM, Random Forest, Logistic Regression)",
      "Dynamic data scaling & imputation pipeline (RobustScaler & SimpleImputer)",
      "Interactive prediction dashboards hosted on Streamlit Cloud & Firebase App Hosting",
      "Full analytics suite with confusion matrices, ROC curves, and classification metrics",
      "Real-time patient profiling and diagnostic record exports",
      "Client-side private inference with zero external database dependencies"
    ],
    tech: ["Python", "Scikit-Learn", "Pandas", "Streamlit", "Firebase"],
    projectLink: "https://cardioshield.streamlit.app",
    accent: "cyan",
    image: "/cardioshield.png",
    webLink: "https://protect-heart.web.app/",
  },
  {
    title: "Vehicle Parking Management System",
    description: "A secure and efficient web-based dashboard utilizing structural JSP/Servlet MVC patterns. This system is designed for enterprise parking facilities to coordinate vehicle entries, slot allocation, and departure invoicing in real time. Incorporates custom implementations of sorting and searching algorithms, specifically a Quick Sort algorithm to optimize slot organization and locate vehicles by license number or category. Utilizes a robust local file-based storage engine with concurrent read-write management.",
    features: [
      "JSP & Servlet backend web architecture with MVC structural pattern",
      "Session-based user authentication and role-based access control (Admin/Operator)",
      "Dynamic parking slot allocation rules and real-time availability tracking",
      "Quick Sort list sorting algorithms for slot optimization and search indexing",
      "Robust file-based storage engine with multi-format export capability",
      "Automated checkout bill generation and detailed activity log exports"
    ],
    tech: ["Java", "JSP", "Servlet", "HTML", "CSS"],
    accent: "blue",
    image: "/parkme.jpg",
  },
  {
    title: "Smart Home Automation System",
    description: "An IoT-based automation node structure featuring integration of ESP32 and Arduino microcontrollers. This system coordinates multi-sensor switches and secure entry controls. Built to demonstrate smart building intelligence, it processes real-time inputs from LDR (Light Dependent Resistors) for automated lighting, PIR (Passive Infrared) sensors for motion tracking and security alerts, and an RFID scanner for authorized door lock validation. Implements low-power sleep cycles and a local network server for control.",
    features: [
      "ESP32 & Arduino hardware integration with multi-sensor bus communication",
      "LDR sensor automated lighting controls with threshold hysteresis adjustments",
      "PIR motion tracking sensor triggers with automated security alert routing",
      "RFID access-card validation module with encrypted local ID storage",
      "Real-time sensor state communication via WebSocket/HTTP local server",
      "Intelligent power-saving routines and hardware-level sleep states"
    ],
    tech: ["Arduino", "ESP32", "IoT", "C++"],
    accent: "purple",
    image: "/smarthome.png",
  },
  {
    title: "Grocery Management System — WMT",
    description: "A full-stack grocery delivery mobile application built as a Year 2 Web and Mobile Technology group project at SLIIT. The system supports two user roles — Admin and Customer — with a complete order lifecycle from browsing to delivery confirmation. Customers browse stores & products, add to cart, place orders, track deliveries in real time, pay via Stripe card, bank transfer, or cash on delivery, and raise support tickets. Admins manage products, stores, orders, payments, delivery tracking, and customer support tickets. Built with an amazing team 🤝 — Dilmi Amarakoon · Binithi Jayaweera · Pamuditha Athukorala · Sakith Nishshanka · Dasun Dilshan.",
    features: [
      "Dual role system: Customer & Admin with React Navigation role-based routing",
      "Full order lifecycle: browse → cart → checkout → real-time delivery tracking",
      "Stripe API payments: card, bank transfer & cash on delivery with refund oversight",
      "JWT + bcrypt authentication with OTP email-based password reset via Nodemailer",
      "Customer support ticket system with admin response & resolution workflow",
      "Base64 image handling via expo-image-picker for product & store uploads"
    ],
    tech: ["React Native", "Expo", "Node.js", "Express.js", "MongoDB", "Mongoose", "Stripe", "JWT", "Nodemailer"],
    accent: "green",
    image: "/grocery.png",
    githubLink: "https://github.com/dasun-weerarathna/grocery-wmt",
    team: ["Dilmi Amarakoon", "Binithi Jayaweera", "Pamuditha Athukorala", "Sakith Nishshanka", "Dasun Dilshan"],
  },
];

// Certifications list
const certifications = [
  {
    title: "IBM Data Science Professional Certificate",
    issuer: "IBM / Coursera",
    date: "Dec 2024",
    link: "https://coursera.org/verify/ibm-data-science",
  },
  {
    title: "Programming for Everybody (Getting Started with Python)",
    issuer: "University of Michigan / Coursera",
    date: "Oct 2023",
    link: "https://coursera.org/verify/programming-for-everybody",
  },
  {
    title: "Data Science Methodology & Analysis Specialization",
    issuer: "IBM",
    date: "Feb 2024",
    link: "#",
  },
  {
    title: "Supervised Machine Learning: Regression & Classification",
    issuer: "DeepLearning.AI",
    date: "Jun 2024",
    link: "#",
  },
];

export default function Home() {
  const [projectFilter, setProjectFilter] = useState("All");

  const filteredProjects =
    projectFilter === "All"
      ? projects
      : projects.filter((p) => {
          if (projectFilter === "AI/ML") return p.tech.includes("Scikit-Learn") || p.tech.includes("Python");
          if (projectFilter === "Web") return p.tech.includes("JSP") || p.tech.includes("CSS");
          if (projectFilter === "IoT") return p.tech.includes("IoT") || p.tech.includes("ESP32");
          if (projectFilter === "Mobile") return p.tech.includes("React Native") || p.tech.includes("Expo");
          return true;
        });

  return (
    <>
      <Navbar />
      <ParticleBackground />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-28 pb-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 border border-purple-500/20 text-xs font-semibold tracking-wider text-purple-300 uppercase mb-6 mx-auto lg:mx-0 w-fit"
            >
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              <span>Seeking Opportunities in Data Science & AI</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-[1.1]"
            >
              Dasun Dilshan
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent mt-1">
                Weerarathna
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mb-6"
            >
              <TitleRotator />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-slate-400 text-base md:text-lg max-w-xl mb-8 leading-relaxed font-normal"
            >
              Passionate Data Science undergraduate with expertise in Machine Learning, Data Analytics, Python, Java, Web Development, and AI-driven solutions. Experienced in building intelligent systems, predictive models, and scalable web applications.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 mb-8"
            >
              <a
                href="#projects"
                className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold text-sm px-7 py-3.5 rounded-xl shadow-lg shadow-purple-950/20 hover:shadow-cyan-500/10 hover:-translate-y-0.5 transition-all duration-200 clickable"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-200 hover:text-white font-semibold text-sm px-7 py-3.5 rounded-xl hover:-translate-y-0.5 transition-all duration-200 clickable"
              >
                Contact Me
              </a>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  alert("CV Download placeholder. Add your resume path to enable direct download!");
                }}
                className="inline-flex items-center gap-1.5 text-cyan-400 hover:text-cyan-300 text-sm font-bold py-2 px-3 transition-colors clickable"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Social channels */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex items-center justify-center lg:justify-start gap-6 text-slate-500"
            >
              <a
                href="https://linkedin.com/in/dasun-weerarathna"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white hover:scale-110 transition-all duration-200 clickable"
              >
                <LinkedinIcon className="w-6 h-6" />
              </a>
              <a
                href="https://github.com/dasun-weerarathna"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white hover:scale-110 transition-all duration-200 clickable"
              >
                <GithubIcon className="w-6 h-6" />
              </a>
              <a
                href="https://www.kaggle.com/dasunweerarathna"
                target="_blank"
                rel="noreferrer"
                className="font-black hover:text-white hover:scale-110 transition-all duration-200 text-lg clickable"
              >
                K
              </a>
              <a
                href="mailto:dasundilshanweerarathna@gmail.com"
                className="hover:text-white hover:scale-110 transition-all duration-200 clickable"
              >
                <Mail className="w-6 h-6" />
              </a>
            </motion.div>
          </div>

          {/* Hero Visual Avatar */}
          <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              <AvatarAI />
            </motion.div>
          </div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-cyan-400 mb-2">
              Background
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Professional Story
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            {/* Story Panel */}
            <div className="lg:col-span-7 glass-panel border border-slate-800/40 rounded-3xl p-8 md:p-10 flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-3">
                  <Terminal className="w-5 h-5 text-purple-400" />
                  <span className="font-mono text-xs text-purple-400 uppercase tracking-widest">
                    whoami
                  </span>
                </div>

                <h4 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Transforming Data into Intelligent Solutions
                </h4>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-normal">
                  I am <span className="font-semibold text-gradient-cyan-blue">Dasun Dilshan Weerarathna</span>, a Data Science undergraduate passionate about transforming data into meaningful insights and intelligent solutions. My journey in technology began with{" "}
                  <span className="text-cyan-400 font-medium">software development</span> and gradually evolved into a strong interest in{" "}
                  <span className="text-purple-400 font-medium">Artificial Intelligence, Machine Learning, and Data Analytics</span>. Through academic projects and hands-on experience, I have developed skills in building predictive models, analyzing complex datasets, and creating full-stack applications that solve real-world problems.
                </p>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-normal">
                  I enjoy working at the intersection of{" "}
                  <span className="text-cyan-400 font-medium">data, technology, and innovation</span>, where analytical thinking meets creativity. From developing{" "}
                  <span className="text-purple-400 font-medium">AI-powered healthcare prediction systems</span> and{" "}
                  <span className="text-blue-400 font-medium">IoT-based automation solutions</span> to designing web applications and implementing advanced algorithms, I continuously seek opportunities to expand my technical expertise and practical knowledge.
                </p>

                <p className="text-slate-300 text-sm md:text-base leading-relaxed font-normal">
                  My goal is to become a skilled{" "}
                  <span className="text-gradient-cyan-blue font-semibold">Data Scientist and AI Engineer</span> who leverages data-driven decision-making to create impactful solutions. I am committed to lifelong learning, staying current with emerging technologies, and contributing to projects that drive{" "}
                  <span className="text-purple-400 font-medium">innovation and positive change</span>.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-10 pt-8 border-t border-slate-800/60 text-center">
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-cyan-400">
                    <StatCounter end={10} suffix="+" />
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1">
                    Projects Done
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-purple-400">
                    <StatCounter end={5} suffix="+" />
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1">
                    Certifications
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-blue-400">
                    <StatCounter end={15} suffix="+" />
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1">
                    Tech Stack
                  </div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400">
                    <StatCounter end={3} suffix=".8" duration={2000} />
                  </div>
                  <div className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider mt-1">
                    Current GPA
                  </div>
                </div>
              </div>
            </div>

            {/* Sub-areas Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-5">
              <div className="glass-panel border border-slate-800/40 rounded-2xl p-6 flex items-start gap-4 hover:border-cyan-500/30 transition-colors duration-300">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                  <BrainCircuit className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white mb-1.5 text-base">AI & Machine Learning</h5>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                    Building predictive models, AI-powered healthcare systems and intelligent solutions that solve real-world problems through data-driven decision-making.
                  </p>
                </div>
              </div>

              <div className="glass-panel border border-slate-800/40 rounded-2xl p-6 flex items-start gap-4 hover:border-purple-500/30 transition-colors duration-300">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white mb-1.5 text-base">Full-Stack Development</h5>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                    Designing and building web applications and IoT-based automation solutions — from responsive frontends to scalable backend architectures.
                  </p>
                </div>
              </div>

              <div className="glass-panel border border-slate-800/40 rounded-2xl p-6 flex items-start gap-4 hover:border-blue-500/30 transition-colors duration-300">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                  <Server className="w-5 h-5" />
                </div>
                <div>
                  <h5 className="font-bold text-white mb-1.5 text-base">Continuous Growth</h5>
                  <p className="text-slate-400 text-xs md:text-sm leading-relaxed">
                    Committed to lifelong learning and staying current with emerging technologies — advancing skills in deep learning, advanced algorithms, and data analytics.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-slate-950/20 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-purple-400 mb-2">
              Capabilities
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Technical Skillset
            </h3>
          </div>

          <SkillSphere />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">
              Portfolio
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Featured Projects
            </h3>
          </div>

          {/* Filtering buttons */}
          <div className="flex justify-center items-center gap-3 mb-12">
            {["All", "AI/ML", "Web", "IoT", "Mobile"].map((filter) => (
              <button
                key={filter}
                onClick={() => setProjectFilter(filter)}
                className={`text-xs sm:text-sm font-semibold px-4 py-2 rounded-lg border transition-all duration-200 clickable ${
                  projectFilter === filter
                    ? "bg-blue-600/15 border-blue-500 text-blue-400 shadow-md shadow-blue-500/5"
                    : "bg-slate-950/40 border-slate-900 text-slate-400 hover:text-slate-200 hover:border-slate-800"
                }`}
              >
                {filter === "All" ? "All Projects" : filter}
              </button>
            ))}
          </div>

          {/* Projects stack (one by one layout) */}
          <div className="flex flex-col gap-12 sm:gap-16">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <ProjectCard project={project} idx={idx} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section (Education & Journey) */}
      <section id="education" className="py-24 px-6 bg-slate-950/20 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-cyan-400 mb-2">
              Timeline
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Education & Journey
            </h3>
          </div>

          <Timeline />
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-purple-400 mb-2">
              Accreditation
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Certifications
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel border border-slate-800/40 rounded-2xl p-6 flex flex-col justify-between hover:border-purple-500/30 transition-all duration-300 group clickable"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-4 group-hover:scale-105 transition-transform duration-200">
                    <Award className="w-5 h-5" />
                  </div>
                  <h4 className="font-bold text-white text-sm md:text-base leading-tight mb-2 group-hover:text-purple-300 transition-colors">
                    {cert.title}
                  </h4>
                  <p className="text-slate-400 text-xs font-semibold mb-1">
                    {cert.issuer}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-slate-800/60 pt-4 mt-4 text-[10px]">
                  <span className="text-slate-500 font-bold uppercase tracking-wide">
                    {cert.date}
                  </span>
                  {cert.link !== "#" ? (
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noreferrer"
                      className="text-cyan-400 hover:text-cyan-300 flex items-center gap-0.5 font-bold uppercase tracking-wider hover:underline clickable"
                    >
                      <span>Verify</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="text-slate-600 font-medium italic">Verified</span>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Counters Summary Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-950/20 via-purple-950/20 to-cyan-950/20 border-y border-slate-850/40 relative">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-extrabold text-cyan-400 mb-2">
              <StatCounter end={4} />
            </div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Core Academic Projects
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-purple-400 mb-2">
              <StatCounter end={12} suffix="+" />
            </div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              GitHub Repositories
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-blue-400 mb-2">
              <StatCounter end={25} suffix="+" />
            </div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Technologies Mastered
            </div>
          </div>
          <div>
            <div className="text-4xl font-extrabold text-indigo-400 mb-2">
              <StatCounter end={8} suffix="+" />
            </div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Completed Modules
            </div>
          </div>
        </div>
      </section>

      {/* Blog teaser / Ready section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-4xl mx-auto glass-panel border border-slate-800/40 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden">
          <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-purple-500/5 blur-[80px]" />
          
          <BookOpen className="w-12 h-12 text-cyan-400 mx-auto mb-6" />
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-3">
            Technical Insights & Blog
          </h3>
          <p className="text-slate-400 text-sm md:text-base max-w-xl mx-auto mb-6 leading-relaxed">
            I am currently formatting writing articles about data preprocessing pipeline optimizations, heart disease classifier comparisons, and IoT node integrations. Stay tuned!
          </p>
          <span className="inline-block text-xs font-semibold px-4 py-1.5 rounded-full bg-slate-950 border border-slate-900 text-purple-400 uppercase tracking-widest">
            Coming Soon
          </span>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-slate-950/20 relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold uppercase tracking-widest text-blue-400 mb-2">
              Inquiries
            </h2>
            <h3 className="text-3xl sm:text-4xl font-extrabold text-white">
              Get In Touch
            </h3>
          </div>

          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-900/60 bg-[#05020c] py-12 px-6 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center">
              <span className="text-[10px] font-bold text-white font-mono">DDW</span>
            </div>
            <span className="font-bold text-slate-300 tracking-tight text-sm">
              Dasun Dilshan Weerarathna
            </span>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} Dasun Dilshan Weerarathna. All Rights Reserved. Built with Next.js 15, React 19, & Tailwind.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/dasun-weerarathna"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 transition-colors clickable"
            >
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/dasun-weerarathna"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 transition-colors clickable"
            >
              LinkedIn
            </a>
            <a
              href="https://www.kaggle.com/dasunweerarathna"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-300 transition-colors clickable"
            >
              Kaggle
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
