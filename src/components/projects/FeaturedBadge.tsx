"use client";

import { Star } from "lucide-react";

export default function FeaturedBadge() {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold tracking-wide text-[#F8FAFC] mb-2.5 w-fit"
      style={{
        background:
          "linear-gradient(135deg, rgba(147, 51, 234, 0.92) 0%, rgba(124, 58, 237, 0.88) 100%)",
        boxShadow: "0 0 16px rgba(147, 51, 234, 0.48)",
      }}
    >
      <Star className="w-3 h-3 fill-[#FDE047] text-[#FDE047]" aria-hidden="true" />
      <span>Featured</span>
    </span>
  );
}
