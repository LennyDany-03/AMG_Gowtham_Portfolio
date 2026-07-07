"use client";

import { useEffect, useRef, useState } from "react";

interface CounterAnimationProps {
  target: number;
  suffix?: string;
  className?: string;
}

export default function CounterAnimation({
  target,
  suffix = "+",
  className = "",
}: CounterAnimationProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
              current += increment;
              if (current >= target) {
                setCount(target);
                clearInterval(timer);
              } else {
                setCount(Math.ceil(current));
              }
            }, 10);
          }
        });
      },
      { threshold: 0.5 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, hasAnimated]);

  return (
    <div ref={ref} className={className}>
      {count}
      {hasAnimated && count === target && target > 50 ? suffix : ""}
    </div>
  );
}
