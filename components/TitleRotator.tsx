"use client";

import { useEffect, useState } from "react";

interface TitleRotatorProps {
  titles?: string[];
}

export default function TitleRotator({
  titles = [
    "Talent Acquisition Specialist",
    "People Ops Strategist",
    "Culture Architect",
    "HR Executive"
  ]
}: TitleRotatorProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (!titles.length) return;
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % titles.length);
        setIsVisible(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, [titles]);

  if (!titles.length) return null;

  return (
    <p
      className="text-xl md:text-2xl font-medium transition-all duration-500"
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(10px)",
        color: "var(--color-on-surface-variant)",
      }}
    >
      {titles[currentIndex]}
    </p>
  );
}
