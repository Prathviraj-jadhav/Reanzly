"use client";
import { useRef, type ReactNode, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const motionPreference = "(prefers-reduced-motion: no-preference)";

function observeReveals(reveals: Map<HTMLElement, gsap.core.Animation>) {
  if (!("IntersectionObserver" in window)) {
    reveals.forEach((animation) => animation.play());
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target as HTMLElement;
      const animation = reveals.get(target);
      if (target.contains(document.activeElement)) animation?.progress(1).pause();
      else animation?.play();
      observer.unobserve(target);
    }
  }, { rootMargin: "32px 0px" });

  const listeners = [...reveals].map(([target, animation]) => {
    const finish = () => {
      animation.progress(1).pause();
      observer.unobserve(target);
    };
    target.addEventListener("focusin", finish);
    observer.observe(target);
    return () => target.removeEventListener("focusin", finish);
  });

  return () => {
    observer.disconnect();
    listeners.forEach((remove) => remove());
  };
}

function entrance(target: gsap.TweenTarget, { y = 8, duration = 0.42, stagger = 0 }: { y?: number; duration?: number; stagger?: number } = {}) {
  return gsap.fromTo(target, { opacity: 0.62, y }, {
    opacity: 1,
    y: 0,
    duration,
    stagger,
    ease: "power2.out",
    clearProps: "opacity,transform",
    immediateRender: false,
    paused: true,
  });
}

export function usePanelMotion(ref: RefObject<HTMLElement | null>, change: number | string | boolean, enabled = true) {
  useGSAP(() => {
    const element = ref.current;
    if (!element || !enabled) return;
    const media = gsap.matchMedia();
    media.add(motionPreference, () => {
      if (!element.contains(document.activeElement)) entrance(element, { y: 6, duration: 0.32 }).play();
    });
    return () => media.revert();
  }, { scope: ref, dependencies: [change, enabled], revertOnUpdate: true });
}

export function useFormMotion(ref: RefObject<HTMLFormElement | null>) {
  useGSAP(() => {
    const form = ref.current;
    if (!form) return;
    const media = gsap.matchMedia();
    media.add(motionPreference, () => {
      const fields = form.querySelectorAll<HTMLElement>("[data-form-field]");
      if (!fields.length) return;
      const reveal = entrance(fields, { y: 8, duration: 0.36, stagger: 0.035 });
      return observeReveals(new Map([[form, reveal]]));
    });
    return () => media.revert();
  }, { scope: ref });
}

export function Motion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const media = gsap.matchMedia();
      media.add(motionPreference, () => {
        const opening = root.querySelectorAll<HTMLElement>("[data-enter]");
        if (opening.length) entrance(opening, { y: 10, stagger: 0.055 }).play();

        const reveals = new Map<HTMLElement, gsap.core.Animation>();
        root.querySelectorAll<HTMLElement>("[data-reveal], [data-motion-item]").forEach((target) => {
          const isItem = target.hasAttribute("data-motion-item");
          reveals.set(target, entrance(target, { y: isItem ? 10 : 4, duration: isItem ? 0.38 : 0.34 }));
        });
        const stopReveals = observeReveals(reveals);

        const haze = root.querySelector<HTMLElement>("[data-haze]");
        if (!haze || !("IntersectionObserver" in window)) return stopReveals;
        const fade = gsap.to(haze, { opacity: 0.85, duration: 5, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true });
        const visibility = new IntersectionObserver(([entry]) => fade.paused(!entry.isIntersecting));
        visibility.observe(haze);
        return () => {
          visibility.disconnect();
          stopReveals?.();
        };
      });
      return () => media.revert();
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );
  return <div ref={ref}>{children}</div>;
}
