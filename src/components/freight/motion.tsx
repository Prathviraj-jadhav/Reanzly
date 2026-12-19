"use client";
import { useRef, type ReactNode } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import s from "./site.module.css";

gsap.registerPlugin(useGSAP, ScrollTrigger);

function animateShipment(root: HTMLElement) {
  const path = root.querySelector<SVGPathElement>("[data-route]");
  const shipment = root.querySelector<SVGGElement>("[data-shipment]");
  if (!path || !shipment) return;
  const length = path.getTotalLength();
  const trip = { progress: 0 };
  // Animate a normalized distance so the marker stays on the curve at any width.
  const position = () => {
    const { x, y } = path.getPointAtLength(length * trip.progress);
    shipment.setAttribute("transform", "translate(" + x + " " + y + ")");
  };
  position();
  const timing = { duration: 2.8, ease: "power2.inOut" };
  gsap
    .timeline({ delay: 0.25 })
    .from("[data-stop]", { y: 8, opacity: 0, stagger: 0.18, duration: 0.48 })
    .fromTo(
      path,
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, ...timing },
      0.2,
    )
    .to(trip, { progress: 1, onUpdate: position, ...timing }, 0.2)
    .fromTo(shipment, { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.28)
    .to(shipment, { opacity: 0, duration: 0.2 }, 2.92);
}

export function Motion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const root = ref.current!;
      const media = gsap.matchMedia();
      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const hero = root.querySelector("[data-hero]");
          const intro = gsap.timeline({
            defaults: { ease: "power3.out", clearProps: "transform,opacity" },
          });
          intro.from("[data-enter]", {
            y: 24,
            opacity: 0,
            duration: 0.68,
            stagger: 0.085,
          });
          if (hero) {
            intro.from(
              "[data-hero] > div:not([aria-hidden]), [data-hero] > a",
              { opacity: 0, y: 18, duration: 0.6, stagger: 0.08 },
              0.32,
            );
          }
          gsap.to("[data-reading]", {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { start: 0, end: "max", scrub: true },
          });
          // Reveal each group once. Reverse scrolling must never hide a link or a focused control.
          const reveals = new Map<HTMLElement, gsap.core.Timeline>();
          root
            .querySelectorAll<HTMLElement>("[data-reveal]")
            .forEach((section) => {
              const heading = section.querySelectorAll(
                ":scope > :is(h2,p,small,img)",
              );
              const cards = section.querySelectorAll("[data-card],details");
              if (!heading.length && !cards.length) return;
              const tl = gsap.timeline({
                scrollTrigger: {
                  trigger: section,
                  start: "top 94%",
                  once: true,
                },
                defaults: {
                  duration: 0.58,
                  ease: "power3.out",
                  clearProps: "opacity,transform",
                },
              });
              if (heading.length)
                tl.from(heading, { y: 20, opacity: 0, stagger: 0.06 });
              if (cards.length)
                tl.from(
                  cards,
                  {
                    y: 26,
                    opacity: 0,
                    stagger: { each: 0.065, from: "start" },
                  },
                  0.1,
                );
              reveals.set(section, tl);
            });
          const focus = (event: FocusEvent) => {
            const section = (event.target as Element).closest<HTMLElement>(
              "[data-reveal]",
            );
            if (section) reveals.get(section)?.progress(1);
          };
          root.addEventListener("focusin", focus);
          // The lazy calculators and FAQ disclosures can shift later triggers.
          const resize = new ResizeObserver(() => ScrollTrigger.refresh(true));
          resize.observe(root);
          return () => {
            resize.disconnect();
            root.removeEventListener("focusin", focus);
          };
        },
        root,
      );
      media.add(
        "(min-width: 1051px) and (prefers-reduced-motion: no-preference)",
        () => {
          animateShipment(root);
          const panel = root.querySelector("[data-hero] [data-screen]");
          if (panel)
            gsap.from(panel, {
              scale: 0.955,
              rotationX: 7,
              transformPerspective: 1100,
              transformOrigin: "center top",
              ease: "none",
              scrollTrigger: {
                trigger: panel,
                start: "top bottom",
                end: "top 36%",
                scrub: 0.45,
              },
            });
        },
        root,
      );
      return () => media.revert();
    },
    { scope: ref },
  );
  return (
    <div ref={ref}>
      <div aria-hidden="true" className={s.progress} data-reading />
      {children}
    </div>
  );
}
