"use client";

import { useEffect } from "react";

const SELECTOR = ".reveal:not(.show)";
const THRESHOLD = 0.12;

/**
 * Fades in `.reveal` elements as they scroll into view. Mounted once in the layout;
 * a MutationObserver picks up elements added by client navigations.
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("show");
          io.unobserve(entry.target);
        }),
      { threshold: THRESHOLD },
    );
    const observeAll = () => document.querySelectorAll(SELECTOR).forEach((el) => io.observe(el));
    observeAll();
    const mo = new MutationObserver(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);
  return null;
}
