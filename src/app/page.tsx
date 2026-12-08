"use client";

import { BookOpen, Code2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import BrandLogo from "@/components/BrandLogo";
import ParticleBackground from "@/components/ParticleBackground";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import StatCounter from "@/components/StatCounter";
import SkillSphere from "@/components/SkillSphere";
import ProjectsSection from "@/components/projects/ProjectsSection";
import EducationSection from "@/components/education/EducationSection";
import CertificationsSection from "@/components/certifications/CertificationsSection";
import ContactSection from "@/components/contact/ContactSection";
import { projects } from "@/data/projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <ParticleBackground />

      {/* Hero Section */}
      <HeroSection />

      {/* About Me Section */}
      <AboutSection />

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-[#080B16]/90 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.2em] text-[#A855F7] mb-3">
              <Code2 className="w-4 h-4 text-[#C084FC]" />
              <span>MY SKILLS</span>
            </div>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-[#C084FC] via-[#E9D5FF] to-[#FFFFFF] bg-clip-text text-transparent mb-3">
              Technical Expertise
            </h3>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-2xl mx-auto">
              A comprehensive toolkit for building intelligent, data-driven and production-ready solutions.
            </p>
          </div>

          <SkillSphere />
        </div>
      </section>

      {/* Projects Section */}
      <ProjectsSection />

      {/* Educational Journey Section */}
      <EducationSection />

      {/* Certifications Section */}
      <CertificationsSection />

      {/* Achievements Counters Summary Section */}
      <section className="py-20 px-6 bg-gradient-to-r from-blue-950/20 via-purple-950/20 to-cyan-950/20 border-y border-slate-850/40 relative">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-4xl font-extrabold text-cyan-400 mb-2">
              <StatCounter end={projects.length} suffix="+" />
            </div>
            <div className="text-xs text-slate-400 font-bold uppercase tracking-wider">
              Featured Projects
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
              <StatCounter end={20} suffix="+" />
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
      <ContactSection />

      {/* Footer */}
      <footer className="border-t border-slate-900/60 bg-[#05020c] py-12 px-6 text-center text-slate-500 text-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 group">
            <BrandLogo size="sm" />
            <span className="font-[family-name:var(--font-display)] font-bold text-slate-200 tracking-tight text-sm">
              Dasun <span className="bg-gradient-to-r from-[#C084FC] to-[#38BDF8] bg-clip-text text-transparent">Dilshan</span>
            </span>
          </div>

          <p className="text-xs text-slate-500 font-medium">
            &copy; {new Date().getFullYear()} Dasun Dilshan. All Rights Reserved. Built with Next.js, React 19, &amp; Tailwind.
          </p>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/Dasun-Git-2003"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors clickable"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/dasun-dilshan-31a5b7277/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-300 transition-colors clickable"
            >
              LinkedIn
            </a>
            <a
              href="https://www.kaggle.com/dasunweerarathna"
              target="_blank"
              rel="noopener noreferrer"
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
