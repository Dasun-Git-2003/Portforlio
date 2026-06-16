"use client";

import { useEffect, useState } from "react";

const titles = [
  "Data Science Undergraduate",
  "AI & Machine Learning Enthusiast",
  "Full-Stack Developer",
  "Problem Solver",
  "Future Data Scientist",
];

export default function TitleRotator() {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [reverse, setReverse] = useState(false);
  const [blink, setBlink] = useState(true);

  // Typewriter effect logic
  useEffect(() => {
    if (subIndex === titles[index].length + 1 && !reverse) {
      // Pause at full text
      const timeout = setTimeout(() => setReverse(true), 2500);
      return () => clearTimeout(timeout);
    }

    if (subIndex === 0 && reverse) {
      setReverse(false);
      setIndex((prev) => (prev + 1) % titles.length);
      return;
    }

    const timeout = setTimeout(() => {
      setSubIndex((prev) => prev + (reverse ? -1 : 1));
    }, reverse ? 35 : 75);

    return () => clearTimeout(timeout);
  }, [subIndex, index, reverse]);

  // Cursor blink
  useEffect(() => {
    const interval = setInterval(() => {
      setBlink((prev) => !prev);
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="text-xl md:text-2xl font-mono min-h-[40px] flex items-center justify-center lg:justify-start">
      <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent font-semibold tracking-wide">
        {titles[index].substring(0, subIndex)}
      </span>
      <span
        className={`ml-1 inline-block w-1.5 h-6 bg-cyan-400 transition-opacity duration-100 ${
          blink ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
