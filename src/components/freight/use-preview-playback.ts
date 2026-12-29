"use client";

import { useEffect, useState, type RefObject } from "react";

// Start only once the sample is visible. A deliberate pause survives scrolling.
export function usePreviewPlayback(root: RefObject<HTMLElement | null>) {
  const [visible, setVisible] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const preference = () => setEnabled(!reduced.matches);
    preference();
    reduced.addEventListener("change", preference);

    let onScreen = typeof IntersectionObserver === "undefined";
    const visibility = () => setVisible(onScreen && !document.hidden);
    const observer = onScreen ? null : new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      visibility();
    }, { threshold: 0.25 });
    observer?.observe(element);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => {
      observer?.disconnect();
      reduced.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [root]);

  return { playing: visible && enabled, enabled, setEnabled };
}
