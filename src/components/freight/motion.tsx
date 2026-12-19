"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(useGSAP);
export function Motion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-enter]", {
          opacity: 0,
          duration: 0.5,
          clearProps: "opacity",
        });
        if (!("IntersectionObserver" in window)) return;
        const observers = Array.from(
          ref.current!.querySelectorAll<HTMLElement>("[data-reveal]"),
          (el) => {
            const tween = gsap.fromTo(
              el,
              { opacity: 0 },
              { opacity: 1, duration: 0.3, paused: true },
            );
            const show = () => tween.progress(1).pause();
            const observer = new IntersectionObserver(
              ([entry]) => {
                if (entry.isIntersecting) tween.play();
                else if (!el.contains(document.activeElement)) tween.reverse();
              },
              { rootMargin: "-36px 0px" },
            );
            observer.observe(el);
            el.addEventListener("focusin", show);
            return () => {
              observer.disconnect();
              el.removeEventListener("focusin", show);
            };
          },
        );
        return () => observers.forEach((dispose) => dispose());
      });
      return () => mm.revert();
    },
    { scope: ref },
  );
  return <div ref={ref}>{children}</div>;
}
