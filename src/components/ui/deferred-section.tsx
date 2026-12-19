"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
type DeferredSectionProps = {
  children: ReactNode;
  label: string;
  minHeight: string;
};

/** Wrap a next/dynamic component below the fold. Reserve space to limit layout shift. */
export function DeferredSection({
  children,
  label,
  minHeight,
}: DeferredSectionProps) {
  const section = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const element = section.current;
    if (!element) return;
    if (!("IntersectionObserver" in window)) {
      const frame = requestAnimationFrame(() => setMounted(true));
      return () => cancelAnimationFrame(frame);
    }

    const preload = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        preload.disconnect();
        setMounted(true);
      },
      { rootMargin: "400px 0px" },
    );
    preload.observe(element);
    return () => preload.disconnect();
  }, []);

  return (
    <section
      ref={section}
      aria-label={label}
      aria-busy={!mounted}
      style={{ minHeight }}
    >
      {mounted ? (
        children
      ) : (
        <div
          aria-hidden="true"
          className="rounded-xl bg-neutral-200 motion-safe:animate-pulse"
          style={{ minHeight }}
        />
      )}
    </section>
  );
}
