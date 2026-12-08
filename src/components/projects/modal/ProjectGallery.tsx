"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Maximize2, X, Network } from "lucide-react";
import type { ProjectData } from "@/data/projects";
import ProjectThumbnail from "../ProjectThumbnail";

interface ProjectGalleryProps {
  project: ProjectData;
}

export default function ProjectGallery({ project }: ProjectGalleryProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const items = project.images;
  if (!items || items.length === 0) return null;

  const safeIdx = Math.min(activeIndex, items.length - 1);
  const current = items[safeIdx];

  const handlePrev = () =>
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  const handleNext = () =>
    setActiveIndex((prev) => (prev + 1) % items.length);

  const renderSlide = (item: (typeof items)[number], isLarge: boolean) => {
    if (item.type === "image" && item.src) {
      return (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={item.src}
          alt={item.title}
          className={`w-full object-contain rounded-xl ${
            isLarge ? "max-h-[78vh]" : "max-h-[340px]"
          }`}
        />
      );
    }

    if (item.type === "visual" && item.visualVariant) {
      return (
        <div className="w-full flex items-center justify-center">
          <ProjectThumbnail
            variant={item.visualVariant}
            title={item.title}
            large
          />
        </div>
      );
    }

    if (item.type === "architecture") {
      return (
        <div className="w-full p-4 sm:p-6 space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-mono text-[#38BDF8] mb-2">
            <Network className="w-4 h-4" />
            <span>SYSTEM ARCHITECTURE OVERVIEW</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {project.architecture.layers.map((layer) => (
              <div
                key={layer.layer}
                className="rounded-xl p-3 bg-[#0B1024]/90 border border-[#8B5CF6]/30"
              >
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#C084FC] mb-2">
                  {layer.layer}
                </div>
                <div className="space-y-1.5">
                  {layer.nodes.map((node) => (
                    <div
                      key={node}
                      className="text-[11px] font-medium text-[#F8FAFC] px-2 py-1 rounded bg-[#10152A] border border-[#8B5CF6]/20"
                    >
                      {node}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    if (item.type === "video" && item.src) {
      return (
        <video
          src={item.src}
          controls
          className="w-full max-h-[360px] rounded-xl"
        />
      );
    }

    return null;
  };

  return (
    <div className="mb-8">
      {/* Main Media Stage */}
      <div
        className="relative rounded-2xl overflow-hidden border border-[#8B5CF6]/30 min-h-[260px] sm:min-h-[340px] flex items-center justify-center p-4"
        style={{
          background:
            "radial-gradient(ellipse 80% 70% at 50% 45%, #131B36 0%, #080B16 80%)",
        }}
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={`${project.id}-slide-${safeIdx}`}
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: -18 }}
            transition={{ duration: 0.25 }}
            className="w-full flex items-center justify-center"
          >
            {renderSlide(current, false)}
          </motion.div>
        </AnimatePresence>

        {/* Image Counter & Fullscreen Button */}
        <div className="absolute top-3 right-3 flex items-center gap-2 z-10">
          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-[#080B16]/85 border border-[#8B5CF6]/35 text-[#CBD5E1]">
            {safeIdx + 1} / {items.length}
          </span>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen preview"
            className="w-8 h-8 rounded-lg flex items-center justify-center bg-[#080B16]/85 border border-[#8B5CF6]/35 text-[#CBD5E1] hover:text-white hover:border-[#38BDF8]/60 transition-colors clickable"
          >
            <Maximize2 className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Prev / Next Navigation Arrows */}
        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous media"
              className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center bg-[#080B16]/85 border border-[#8B5CF6]/40 text-[#F8FAFC] hover:border-[#38BDF8] transition-colors clickable"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next media"
              className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center bg-[#080B16]/85 border border-[#8B5CF6]/40 text-[#F8FAFC] hover:border-[#38BDF8] transition-colors clickable"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}
      </div>

      {/* Caption & Thumbnail Navigation */}
      <div className="mt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="text-xs font-semibold text-[#F8FAFC]">
            {current.title}
          </div>
          <p className="text-[11.5px] text-[#94A3B8]">{current.caption}</p>
        </div>

        {items.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto">
            {items.map((item, idx) => (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`px-3 py-1.5 rounded-lg text-[11px] font-medium whitespace-nowrap transition-all clickable ${
                  idx === safeIdx
                    ? "text-[#F8FAFC] bg-[#9333EA]/25 border border-[#A855F7]/70"
                    : "text-[#94A3B8] bg-[#10152A]/70 border border-[#8B5CF6]/20 hover:text-white"
                }`}
              >
                {idx + 1}. {item.type === "architecture" ? "Architecture" : "Preview"}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Preview */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[120] bg-[#050816]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Full-screen media preview"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close full-screen preview"
            className="absolute top-5 right-5 w-10 h-10 rounded-xl flex items-center justify-center bg-[#10152A] border border-[#8B5CF6]/45 text-white hover:border-[#38BDF8] clickable"
          >
            <X className="w-5 h-5" />
          </button>
          <div
            className="max-w-5xl w-full flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSlide(current, true)}
            <p className="mt-4 text-sm text-[#CBD5E1] text-center">
              {current.title} — {current.caption}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
