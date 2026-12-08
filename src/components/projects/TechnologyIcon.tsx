"use client";

import TechnologyBadge from "./TechnologyBadge";

interface TechnologyIconProps {
  name: string;
  variant?: "icon" | "pill";
}

export default function TechnologyIcon({
  name,
  variant = "icon",
}: TechnologyIconProps) {
  return <TechnologyBadge name={name} variant={variant} />;
}
