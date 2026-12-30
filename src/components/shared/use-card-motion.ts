"use client";

import { useEffect, useRef } from "react";

// Only animate the artwork or the contents. The sortable frame belongs to dnd-kit.
export function useCardMotion<T extends HTMLElement>(kind: "art" | "widget", key: string) {
  const ref = useRef<T>(null);
  useEffect(() => {
    const target = ref.current;
    const card = target?.parentElement;
    if (!target || !card || !("IntersectionObserver" in window)) return;

    let disposed = false;
    let cleanup: (() => void) | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      void import("gsap").then(({ gsap }) => {
        if (disposed) return;
        const media = gsap.matchMedia();
        media.add("(prefers-reduced-motion: no-preference)", () => {
          const delay = Math.min(4, Array.from(card.parentElement?.children ?? []).indexOf(card)) * 0.055;
          if (kind === "widget") {
            gsap.fromTo(card.children, { opacity: 0.5, y: 8 }, {
              opacity: 1, y: 0, ease: "power3.out", stagger: 0.06, delay, duration: 0.46,
              clearProps: "opacity,transform",
            });
          }
          const layer = kind === "widget" ? card : target;
          gsap.fromTo(layer, { "--art-width": "146%" }, {
            "--art-width": "100%", delay, duration: 1.05, ease: "power3.out",
          });
          const accent = gsap.fromTo(layer, { "--art-lift": 0 }, {
            "--art-lift": 0.16, duration: 0.36, ease: "power2.out", paused: true,
          });
          const update = () => {
            if (card.matches(":hover, :focus-within")) accent.play();
            else accent.reverse();
          };
          const events = ["pointerenter", "pointerleave", "focusin", "focusout"];
          events.forEach(event => card.addEventListener(event, update));
          update();
          return () => events.forEach(event => card.removeEventListener(event, update));
        });
        cleanup = () => media.revert();
      }).catch(() => { /* Keep the static card if the optional animation chunk is unavailable. */ });
    });
    observer.observe(card);
    return () => {
      disposed = true;
      observer.disconnect();
      cleanup?.();
    };
  }, [kind, key]);
  return ref;
}
