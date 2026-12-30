"use client";

import { useRef, type ReactNode, type RefObject } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const motionPreference = "(prefers-reduced-motion: no-preference)";

// Scope animations to the current component. A preference or route change
// restores the original styles and removes only the triggers we own.
export function useMotion<T extends Element>(
  ref: RefObject<T | null>,
  setup: (root: T) => void | (() => void),
  dependencies: unknown[] = [],
) {
  useGSAP(() => {
    const root = ref.current;
    if (!root) return;
    const media = gsap.matchMedia();
    media.add(motionPreference, () => setup(root));
    return () => media.revert();
  }, { scope: ref, dependencies, revertOnUpdate: true });
}

function rise(target: gsap.TweenTarget, distance: number, stagger: gsap.TweenVars["stagger"] = 0) {
  return gsap.fromTo(target, { opacity: 0.12, y: distance }, {
    opacity: 1, y: 0, duration: 0.52, stagger, ease: "power3.out",
    clearProps: "opacity,transform", paused: true, immediateRender: false,
  });
}

// Observe the actual rows instead of staggering an entire long section.
// Only siblings entering together share a delay. Keyboard focus always wins.
function revealOnEntry(items: Map<HTMLElement, gsap.core.Animation>, replay = false) {
  if (!items.size) return;
  if (!("IntersectionObserver" in window)) {
    items.forEach((animation) => animation.progress(1));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    const groups = new Map<HTMLElement, number>();
    for (const entry of entries) {
      const item = entry.target as HTMLElement;
      const animation = items.get(item);
      if (!animation) continue;
      if (item.contains(document.activeElement)) {
        animation.progress(1).pause();
        continue;
      }
      if (!entry.isIntersecting) {
        // Reversing a translated row above the viewport can push it back
        // across the boundary and trigger a second reveal.
        if (replay && animation.progress() > 0 && entry.boundingClientRect.top > 0) animation.timeScale(2).reverse();
        continue;
      }
      const group = item.parentElement ?? item;
      const position = groups.get(group) ?? 0;
      groups.set(group, position + 1);
      animation.timeScale(1).delay(Math.min(position, 4) * 0.075).restart(true);
      if (!replay) observer.unobserve(item);
    }
  });

  const finish = (event: FocusEvent) => {
    const item = event.currentTarget as HTMLElement;
    items.get(item)?.progress(1).pause();
    if (!replay) observer.unobserve(item);
  };
  items.forEach((_, item) => {
    item.addEventListener("focusin", finish);
    observer.observe(item);
  });
  return () => {
    observer.disconnect();
    items.forEach((_, item) => item.removeEventListener("focusin", finish));
  };
}

function openingSequence(root: HTMLElement) {
  const hero = root.querySelector<HTMLElement>("main > section:first-child");
  if (!hero) return;
  const preview = hero.querySelector("#product-preview");
  const stage = hero.querySelector("[data-preview-stage]");
  const intro = gsap.timeline({ defaults: { ease: "power3.out", duration: 0.72 } });
  if (hero.contains(document.activeElement)) return;
  hero.querySelectorAll<HTMLElement>("[data-enter]").forEach((item, i) => {
    const title = item.tagName === "H1";
    intro.from(item, {
      y: title ? 36 : 20, opacity: title ? 0.36 : 0,
      ...(title && { clipPath: "inset(0 0 92% 0)" }),
      clearProps: "transform,opacity,clipPath",
    }, i * 0.115);
  });
  if (preview && stage) {
    intro.from(stage, { y: 54, opacity: 0, duration: 0.9, clearProps: "opacity,transform" }, 0.4);
    gsap.fromTo(preview, { scale: 0.93, rotationX: 6, transformPerspective: 1300, transformOrigin: "50% 0%" }, {
      scale: 1, rotationX: 0, ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "+=390", scrub: 0.45 },
    });
  }
  const finish = () => intro.progress(1);
  hero.addEventListener("focusin", finish);
  return () => hero.removeEventListener("focusin", finish);
}

function scrollArtwork(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-pattern]").forEach((art) => {
    const wave = art.dataset.pattern === "wave";
    gsap.from(art.children, {
      scaleY: 0.18, transformOrigin: wave ? "center" : "bottom",
      stagger: { amount: 0.55, from: wave ? "center" : "start" }, ease: "none",
      scrollTrigger: { trigger: art, start: "top 97%", end: "center 54%", scrub: 0.4 },
    });
  });
  root.querySelectorAll<HTMLElement>('[data-treatment="quiet"] > div:first-child').forEach((photo) => {
    if (photo.closest("[data-category]")) return;
    gsap.fromTo(photo, { scale: 1.12, yPercent: -5 }, {
      yPercent: 5, ease: "none",
      scrollTrigger: { trigger: photo.parentElement, start: "top bottom", end: "bottom top", scrub: 0.45 },
    });
  });
}

export function usePanelMotion(ref: RefObject<HTMLElement | null>, change: number | string | boolean, enabled = true) {
  useMotion(ref, (panel) => {
    if (!enabled || panel.contains(document.activeElement)) return;
    const parts = panel.querySelectorAll<HTMLElement>(":scope > [data-panel-part]");
    const reveal = rise(parts.length ? parts : panel, 16, { amount: Math.min(0.36, parts.length * 0.055) });
    const bar = panel.querySelector("[data-cost-bar]");
    const transition = gsap.timeline({ paused: true }).add(reveal.play(), 0);
    if (bar) transition.from(bar, {
      scaleX: 0, transformOrigin: "left", duration: 0.85, ease: "power3.out", clearProps: "transform,transformOrigin",
    }, 0.12);
    return revealOnEntry(new Map([[panel, transition]]));
  }, [change, enabled]);
}

export function useFormMotion(ref: RefObject<HTMLFormElement | null>) {
  useMotion(ref, (form) => {
    const fields = form.querySelectorAll<HTMLElement>("[data-form-field]");
    if (fields.length) return revealOnEntry(new Map([[form, rise(fields, 18, 0.065)]]));
  });
}

export function Motion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  useMotion(ref, (root) => {
    const stopOpening = openingSequence(root);
    scrollArtwork(root);
    const items = new Map<HTMLElement, gsap.core.Animation>();
    root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((section) => {
      if (section.querySelector("[data-enter]")) return;
      section.querySelectorAll<HTMLElement>("h2, :scope > small, :scope > p, [data-motion-item], details").forEach((item) => {
        if (item.parentElement?.closest("[data-motion-item]")) return;
        items.set(item, rise(item, item.tagName === "H2" ? 32 : 24));
      });
    });
    const stopReveals = revealOnEntry(items, true);
    // Filters, FAQs and forms change the positions of artwork below them.
    const resize = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(() => ScrollTrigger.refresh(true));
    resize?.observe(root);
    return () => {
      resize?.disconnect();
      stopOpening?.();
      stopReveals?.();
    };
  }, [pathname]);
  return <div ref={ref}>{children}</div>;
}
