"use client";

import { useEffect, useState } from "react";

const titles = [
  "Talent Acquisition Specialist",
  "People Ops Strategist",
  "Culture Architect",
  "HR Executive",
];

export default function TitleRotator() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % titles.length);
        setIsVisible(true);
      }, 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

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
