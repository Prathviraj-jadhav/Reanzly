"use client";
import Image from "next/image";
import { ClipboardList, FileCheck2, LayoutDashboard, MapPin, ReceiptText, Sparkles, UsersRound } from "lucide-react";
import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { usePanelMotion, useShowcaseMotion } from "./motion";
import { ProductFrame, ProductWindow } from "./product-frame";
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

export function Questions() {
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
        <small>Sample answer</small>
        <h3>{examples[selected][0]}</h3>
        <p>{examples[selected][1]}</p>
      </div>
    </div>
  );
}
const steps = [
  {
    name: "Trips toolbar",
    image: "register",
    width: 775,
    height: 96,
    text: "Choose Plan Trip to assign a load, or Cost Planner to estimate a route.",
  },
  {
    name: "Plan Trip",
    image: "route",
    width: 329,
    height: 666,
    text: "Assign a vehicle and confirm the pickup location. Check refrigeration and the previous odometer reading where needed.",
  },
  {
    name: "Choose a lane",
    image: "cost",
    width: 516,
    height: 273,
    text: "Set the pickup and delivery locations. This example uses Mumbai and Pune.",
  },
  {
    name: "Review the estimate",
    image: "estimate",
    width: 516,
    height: 534,
    text: "Review distance, tolls and driver allowance before saving. The demo masks commercial amounts.",
  },
];
function PreviewSelection({ select }: { select: (index: number) => void }) {
  const screen = useSearchParams().get("preview");
  useEffect(() => {
    const index = productTabs.findIndex((tab) => tab.screen === screen);
    select(Math.max(index, 0));
  }, [screen, select]);
  return null;
}

function HomePreview() {
  const [index, setIndex] = useState(0);
  const current = useRef(0);
  const frame = useRef<HTMLDivElement>(null);
  const previousHeight = useRef<number | null>(null);
  useShowcaseMotion(frame, previousHeight, index);
  const tab = productTabs[index];
  const select = useCallback((next: number) => {
    if (current.current === next) return;
    previousHeight.current = frame.current?.getBoundingClientRect().height ?? null;
    current.current = next;
    setIndex(next);
  }, []);

  return (
    <div className={p.homePreview} id="product-preview">
      <Image src="/freight/yard-at-dusk.webp" alt="" className={p.stagePhoto} fill sizes="(max-width: 840px) 95vw, 720px" />
      <h2 className={p.stageTitle}>Explore the workspace</h2>
      <Suspense fallback={null}>
        <PreviewSelection select={select} />
      </Suspense>
      <div className={p.switcher} role="group" aria-label="Product screens">
        {productTabs.map(({ screen, icon: Icon }, i) => (
          <button type="button" key={screen} aria-pressed={index === i} aria-controls="workspace-preview-panel" onClick={() => select(i)}>
            <Icon size={16} strokeWidth={1.75} aria-hidden="true" />
            {screen === "rean" ? "Rean AI" : productScreens[screen].label}
          </button>
        ))}
      </div>
      <div className={p.previewPanel}>
        <div id="workspace-preview-panel" className={p.previewSizing} ref={frame}>
          <div data-panel key={tab.screen}>
            {tab.screen === "rean" ? (
              <ProductWindow><Questions /></ProductWindow>
            ) : (
              <ProductFrame screen={tab.screen} priority={index === 0} showLink />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function TourPreview() {
  const [index, setIndex] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const step = steps[index];
  usePanelMotion(panel, index);

  return (
    <div className={s.preview}>
      <div className={s.tabs} role="group" aria-label="Product screens">
        {steps.map(({ name }, i) => (
          <button type="button" key={name} aria-pressed={index === i} onClick={() => setIndex(i)}>{name}</button>
        ))}
      </div>
      <div ref={panel} data-panel key={index} className={s.panel}>
        <div className={s.walkthrough}>
          <div aria-live="polite">
            <small>Step {index + 1} of {steps.length}</small>
            <h3>{step.name}</h3>
            <p>{step.text}</p>
          </div>
          <Image
            src={"/freight/app-" + step.image + ".jpg"}
            width={step.width}
            height={step.height}
            alt={step.name + " in the Reanzly application"}
            sizes="(max-width: 720px) 85vw, 540px"
          />
        </div>
      </div>
      <div className={s.actions}>
        <button className={s.secondary} onClick={() => setIndex(index - 1)} disabled={index === 0}>
          Previous
        </button>
        <button className={s.primary} onClick={() => setIndex((index + 1) % steps.length)}>
          {index === steps.length - 1 ? "Start again" : "Next step"}
        </button>
      </div>
    </div>
  );
}

export function Preview({ tour = false }: { tour?: boolean }) {
  return tour ? <TourPreview /> : <HomePreview />;
}
