"use client";
import { ClipboardList, FileCheck2, LayoutDashboard, MapPin, Pause, Play, ReceiptText, Sparkles, UsersRound } from "lucide-react";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotion, usePanelMotion } from "./motion";
import { usePreviewPlayback } from "./use-preview-playback";
import { ProductFrame, ProductWindow } from "./product-frame";
import { FreightBands } from "./freight-bands";
import { productScreens } from "./product-screens";
import p from "./product.module.css";
import s from "./site.module.css";
const productTabs = [
  { screen: "dashboard", icon: LayoutDashboard },
  { screen: "fleet", icon: MapPin },
  { screen: "documents", icon: FileCheck2 },
  { screen: "billing", icon: ReceiptText },
  { screen: "rean", icon: Sparkles },
  { screen: "trips", icon: ClipboardList },
  { screen: "customer", icon: UsersRound },
] as const;
const examples = [
  [
    "Which trips need attention?",
    "RZ-1045 is running late between Pune and Surat. Confirm the revised ETA with dispatch.",
  ],
  [
    "Which deliveries are missing proof?",
    "RZ-1042 is marked delivered. Ask the driver for a signed receipt before invoicing.",
  ],
  [
    "What’s ready to invoice?",
    "RZ-1041 has signed proof and an agreed rate. Review the trip costs and prepare the invoice.",
  ],
];
export function ReanAiTeaser() {
  const [question, answer] = examples[1];
  return (
    <div className={p.aiTeaser} aria-hidden="true">
      <span className={p.teaserQuestion}>{question}</span>
      <span className={p.teaserAnswer}><Sparkles size={16} />{answer}</span>
    </div>
  );
}

export function Questions({ illustrated = false }: { illustrated?: boolean }) {
  const [selected, select] = useState(0);
  const answer = useRef<HTMLDivElement>(null);
  usePanelMotion(answer, selected);
  return (
    <div className={s.chat}>
      <div>
        <strong>✦ Rean AI demo</strong>
        <h3>Try a sample question</h3>
        {examples.map(([q], i) => (
          <button
            key={q}
            aria-pressed={selected === i}
            onClick={() => select(i)}
          >
            {q}
          </button>
        ))}
      </div>
      <div ref={answer} aria-live="polite">
        <small data-panel-part>Sample answer</small>
        <h3 data-panel-part>{examples[selected][0]}</h3>
        <p data-panel-part>{examples[selected][1]}</p>
        {illustrated && <FreightBands pattern="wave" />}
      </div>
    </div>
  );
}
function PreviewSelection({ select }: { select: (index: number) => void }) {
  const screen = useSearchParams().get("preview");
  useEffect(() => {
    const index = productTabs.findIndex((tab) => tab.screen === screen);
    select(Math.max(index, 0));
  }, [screen, select]);
  return null;
}

export function Preview() {
  const [{ index, last, reverse }, show] = useState({ index: 0, last: -1, reverse: false });
  const frame = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const { playing, enabled, setEnabled } = usePreviewPlayback(frame);
  const [hover, setHover] = useState(false);
  const select = useCallback((next: number, backwards = false) => {
    show(current => next === current.index ? current : { index: next, last: current.index, reverse: backwards });
  }, []);
  const step = useCallback((delta: number) => {
    select((index + delta + productTabs.length) % productTabs.length, delta < 0);
  }, [index, select]);

  useMotion(frame, (stage) => {
    const previous = stage.querySelector('[data-slide="last"]');
    const current = stage.querySelector('[data-slide="current"]');
    if (!previous || !current) return;
    const direction = reverse ? -1 : 1;
    gsap.timeline({ defaults: { duration: 0.72, ease: "power3.inOut" } })
      .fromTo(previous, { visibility: "visible", xPercent: 0 }, {
        xPercent: -100 * direction, clearProps: "transform,visibility",
      })
      .fromTo(current, { xPercent: 100 * direction }, {
        xPercent: 0, clearProps: "transform",
      }, 0);
  }, [index]);

  // The playhead drives both the countdown and the next slide. Pausing
  // preserves the time remaining, even when the tab or frame is offscreen.
  const countdown = useRef<gsap.core.Tween | null>(null);
  useGSAP(() => {
    const line = tabs.current?.querySelector('[aria-pressed="true"] [data-duration]');
    if (!line) return;
    countdown.current = gsap.fromTo(line, { scaleX: 0 }, {
      scaleX: 1, paused: true, duration: 7, ease: "none", onComplete: () => step(1),
    });
    return () => { countdown.current = null; };
  }, { scope: tabs, dependencies: [step], revertOnUpdate: true });

  useEffect(() => {
    countdown.current?.paused(!playing || hover);
  }, [playing, hover, step]);

  useEffect(() => {
    const group = tabs.current;
    const button = group?.children[index];
    if (!group || !(button instanceof HTMLElement)) return;
    if (group.scrollWidth > group.clientWidth) {
      group.scrollTo({ left: button.offsetLeft + (button.offsetWidth - group.clientWidth) / 2 });
    }
  }, [index]);

  return (
    <div className={s.preview + " " + p.homePreview} id="product-preview"
      role="region" aria-roledescription="carousel" aria-label="Reanzly product previews">
      <Suspense fallback={null}>
        <PreviewSelection select={select} />
      </Suspense>
      <div className={p.previewPanel} ref={frame} data-preview-stage
        onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
        onFocusCapture={() => setEnabled(false)}
        onTouchStart={event => {
          const point = event.touches[0];
          touch.current = event.touches.length === 1 ? { x: point.clientX, y: point.clientY } : null;
        }}
        onTouchCancel={() => { touch.current = null; }}
        onTouchEnd={event => {
          if (!touch.current) return;
          const dx = event.changedTouches[0].clientX - touch.current.x;
          const dy = event.changedTouches[0].clientY - touch.current.y;
          touch.current = null;
          if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.5) {
            setEnabled(false);
            step(dx < 0 ? 1 : -1);
          }
        }}>
        {productTabs.map(({ screen }, i) => (
          <div key={screen} inert={i !== index} aria-hidden={i !== index} data-panel
            data-slide={i === index ? (last < 0 ? "initial" : "current") : i === last ? "last" : undefined}>
            {screen === "rean" ? (
              <ProductWindow><Questions /></ProductWindow>
            ) : (
              <ProductFrame screen={screen} priority={i === 0} showLink />
            )}
          </div>
        ))}
      </div>
      <div className={p.controls}>
        <div className={p.switcher} ref={tabs} role="group" aria-label="Product screens"
          onKeyDown={event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            const delta = event.key === "ArrowRight" ? 1 : -1;
            const next = (Array.from(event.currentTarget.children).indexOf(event.target as Element) + delta + productTabs.length) % productTabs.length;
            setEnabled(false);
            select(next, delta < 0);
            (event.currentTarget.children[next] as HTMLButtonElement).focus({ preventScroll: true });
          }}>
          {productTabs.map(({ screen, icon: Icon }, i) => (
            <button type="button" key={screen} aria-pressed={index === i}
              onFocus={e => { if (e.currentTarget.matches(":focus-visible")) setEnabled(false); }}
              onClick={() => { setEnabled(false); select(i, i < index); }}>
              <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
              {screen === "rean" ? "Rean AI" : productScreens[screen].label}
              <span data-duration aria-hidden="true" />
            </button>
          ))}
        </div>
        <button type="button" className={p.play} onClick={() => { setHover(false); setEnabled(!enabled); }}
          aria-label={enabled ? "Pause product previews" : "Play product previews"}>
          {enabled ? <Pause size={16} /> : <Play size={16} />}
        </button>
      </div>
    </div>
  );
}
