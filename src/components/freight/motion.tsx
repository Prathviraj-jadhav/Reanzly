"use client";
import { useRef, type ReactNode, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

const motionPreference = "(prefers-reduced-motion: no-preference)";
const scrollEdge = 72;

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

function observeScrollFades(root: HTMLElement) {
  if (!("IntersectionObserver" in window)) return;

  const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  const targets = sections.flatMap((section) => {
    const cards = Array.from(section.querySelectorAll<HTMLElement>("[data-motion-item]"));
    if (!cards.length) return [section];
    // Reveal the headings and cards separately, so their opacity never multiplies.
    return [...section.querySelectorAll<HTMLElement>(":scope > small, :scope > h2, :scope > p"), ...cards];
  });

  const states = new Map(targets.map((target) => {
    const { top, bottom, width, height } = target.getBoundingClientRect();
    const visible = width > 0 && height > 0 && bottom >= scrollEdge && top <= window.innerHeight - scrollEdge;
    const fade = gsap.fromTo(target, { opacity: 0.8 }, {
      opacity: 1,
      duration: 0.36,
      ease: "sine.inOut",
      paused: true,
    });
    fade.progress(visible || target.contains(document.activeElement) ? 1 : 0).pause();
    const state = { fade, visible };
    return [target, state] as const;
  }));

  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const target = entry.target as HTMLElement;
      const state = states.get(target);
      if (!state) continue;
      state.visible = entry.isIntersecting;
      if (target.contains(document.activeElement)) state.fade.progress(1).pause();
      else if (state.visible) state.fade.play();
      else state.fade.reverse();
    }
  }, { rootMargin: `-${scrollEdge}px 0px` });

  const listeners = [...states].map(([target, state]) => {
    const focus = () => state.fade.progress(1).pause();
    const blur = (event: FocusEvent) => {
      if (event.relatedTarget instanceof Node && target.contains(event.relatedTarget)) return;
      if (!state.visible) state.fade.reverse();
    };
    target.addEventListener("focusin", focus);
    target.addEventListener("focusout", blur);
    observer.observe(target);
    return () => {
      target.removeEventListener("focusin", focus);
      target.removeEventListener("focusout", blur);
    };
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

// Keep the frame mounted so it can resize smoothly as users swap screens.
export function useShowcaseMotion(
  frame: RefObject<HTMLDivElement | null>,
  previousHeight: RefObject<number | null>,
  index: number,
) {
  useGSAP(() => {
    const element = frame.current;
    const start = previousHeight.current;
    if (!element?.firstElementChild || start === null) return;

    const panel = element.firstElementChild;
    const end = panel.getBoundingClientRect().height;
    const media = gsap.matchMedia();
    media.add(motionPreference, () => {
      if (Math.abs(start - end) > 1) {
        gsap.fromTo(element, { height: start, overflow: "clip" }, {
          height: end,
          duration: 0.28,
          ease: "power2.out",
          clearProps: "height,overflow",
        });
      }
      gsap.fromTo(panel, { opacity: 0.86, y: 3 }, {
        opacity: 1,
        y: 0,
        duration: 0.26,
        ease: "power2.out",
        clearProps: "opacity,transform",
      });
    });
    return () => media.revert();
  }, { scope: frame, dependencies: [index], revertOnUpdate: true });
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

        const stopFades = observeScrollFades(root);

        const haze = root.querySelector<HTMLElement>("[data-haze]");
        if (!haze) return stopFades;
        if (haze.dataset.haze === "ambient") {
          gsap.to(haze, { opacity: 0.42, duration: 0.85, ease: "sine.out" });
          return stopFades;
        }
        if (!("IntersectionObserver" in window)) return stopFades;
        const fade = gsap.to(haze, { opacity: 0.85, duration: 5, ease: "sine.inOut", repeat: -1, yoyo: true, paused: true });
        const visibility = new IntersectionObserver(([entry]) => fade.paused(!entry.isIntersecting));
        visibility.observe(haze);
        return () => {
          visibility.disconnect();
          stopFades?.();
        };
      });
      return () => media.revert();
    },
    { scope: ref, dependencies: [pathname], revertOnUpdate: true },
  );
  return <div ref={ref}>{children}</div>;
}
