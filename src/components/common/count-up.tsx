"use client";

import { useEffect, useRef, useState } from "react";

const STEPS = 60;
const STEP_MS = 20;

interface CountUpProps {
  end: number;
  suffix?: string;
  className?: string;
}

/** Counts from 0 to `end` the first time it scrolls into view */
export function CountUp({ end, suffix = "+", className }: CountUpProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      io.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setValue(end);
      const step = Math.max(1, end / STEPS);
      let current = 0;
      interval = setInterval(() => {
        current = Math.min(end, current + step);
        setValue(Math.floor(current));
        if (current >= end) clearInterval(interval);
      }, STEP_MS);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      clearInterval(interval);
    };
  }, [end]);

  return (
    <div ref={ref} className={className}>
      {value.toLocaleString("en-IN")}
      {suffix}
    </div>
  );
}
