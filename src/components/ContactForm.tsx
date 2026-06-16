"use client";

import React, { useState } from "react";
import { Send, Mail, Trophy, Loader2 } from "lucide-react";
import confetti from "canvas-confetti";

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

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      setError("Please fill out all required fields.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Simulate form submission delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setSuccess(true);
      setForm({ name: "", email: "", subject: "", message: "" });
      
      // Trigger canvas-confetti celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#3b82f6", "#8b5cf6", "#06b6d4"],
      });
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-6xl mx-auto items-stretch">
      {/* Contact info channels */}
      <div className="lg:col-span-5 flex flex-col justify-between glass-panel border border-slate-800/40 rounded-3xl p-8 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-blue-500/5 blur-[80px]" />
        
        <div>
          <h3 className="text-2xl font-bold text-white mb-2">Let's Connect</h3>
          <p className="text-slate-400 text-sm md:text-base leading-relaxed mb-8">
            Have an exciting opportunity, project collaboration, or just want to say hi? Fill out the form or reach out directly through my professional channels.
          </p>

          <div className="space-y-6">
            <a
              href="mailto:dasun.weerarathna@outlook.com"
              className="flex items-center gap-4 group p-3.5 rounded-2xl bg-slate-950/40 border border-slate-900/60 hover:border-blue-500/30 transition-all duration-300 clickable"
            >
              <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400 group-hover:scale-105 transition-transform duration-200">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Email Me</span>
                <span className="text-sm font-semibold text-slate-200 group-hover:text-blue-400 transition-colors">
                  dasundilshanweerarathna@gmail.com
                </span>
              </div>
            </a>

            <a
              href="https://linkedin.com/in/dasun-weerarathna"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group p-3.5 rounded-2xl bg-slate-950/40 border border-slate-900/60 hover:border-purple-500/30 transition-all duration-300 clickable"
            >
              <div className="w-11 h-11 rounded-xl bg-purple-500/10 border border-purple-500/25 flex items-center justify-center text-purple-400 group-hover:scale-105 transition-transform duration-200">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">LinkedIn Profile</span>
                <span className="text-sm font-semibold text-slate-200 group-hover:text-purple-400 transition-colors">
                  linkedin.com/in/dasun-weerarathna
                </span>
              </div>
            </a>

            <a
              href="https://github.com/dasun-weerarathna"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group p-3.5 rounded-2xl bg-slate-950/40 border border-slate-900/60 hover:border-cyan-500/30 transition-all duration-300 clickable"
            >
              <div className="w-11 h-11 rounded-xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-400 group-hover:scale-105 transition-transform duration-200">
                <GithubIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">GitHub Profile</span>
                <span className="text-sm font-semibold text-slate-200 group-hover:text-cyan-400 transition-colors">
                  github.com/dasun-weerarathna
                </span>
              </div>
            </a>

            <a
              href="https://www.kaggle.com/dasunweerarathna"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group p-3.5 rounded-2xl bg-slate-950/40 border border-slate-900/60 hover:border-yellow-500/30 transition-all duration-300 clickable"
            >
              <div className="w-11 h-11 rounded-xl bg-yellow-500/10 border border-yellow-500/25 flex items-center justify-center text-yellow-500 group-hover:scale-105 transition-transform duration-200 font-black">
                K
              </div>
              <div>
                <span className="text-xs text-slate-500 font-semibold uppercase tracking-wider block">Kaggle Portfolio</span>
                <span className="text-sm font-semibold text-slate-200 group-hover:text-yellow-500 transition-colors">
                  kaggle.com/dasunweerarathna
                </span>
              </div>
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800/60 pt-6">
          <div className="flex items-center gap-3 text-slate-400">
            <Trophy className="w-5 h-5 text-yellow-500" />
            <span className="text-xs font-semibold uppercase tracking-wide">
              BSc in IT (Data Science Specialization) Undergraduate
            </span>
          </div>
        </div>
      </div>

      {/* Form Submission */}
      <div className="lg:col-span-7 glass-panel border border-slate-800/40 rounded-3xl p-8 relative">
        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Name <span className="text-cyan-400">*</span>
              </label>
              <input
                id="name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                required
                className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-purple-500/60 transition-colors font-medium"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                Email <span className="text-cyan-400">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                required
                className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-purple-500/60 transition-colors font-medium"
                placeholder="name@example.com"
              />
            </div>
          </div>

          <div>
            <label htmlFor="subject" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Subject
            </label>
            <input
              id="subject"
              name="subject"
              type="text"
              value={form.subject}
              onChange={handleChange}
              className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-purple-500/60 transition-colors font-medium"
              placeholder="Project details, employment, etc."
            />
          </div>

          <div>
            <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
              Message <span className="text-cyan-400">*</span>
            </label>
            <textarea
              id="message"
              name="message"
              value={form.message}
              onChange={handleChange}
              required
              rows={5}
              className="w-full bg-slate-950/60 border border-slate-800/80 rounded-xl px-4 py-3 text-sm text-slate-200 focus:outline-none focus:border-purple-500/60 transition-colors font-medium resize-none"
              placeholder="Hi Dasun, I'd like to talk about..."
            />
          </div>

          {error && <p className="text-red-400 text-xs font-semibold">{error}</p>}

          {success && (
            <p className="text-green-400 text-xs font-semibold">
              Thank you! Your message was sent successfully. 🎉
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-purple-950/20 hover:shadow-cyan-500/10 hover:-translate-y-0.5 disabled:opacity-50 disabled:-translate-y-0 disabled:shadow-none transition-all duration-200 clickable"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Sending Message...</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>Send Message</span>
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
