"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export function WorkspaceMark() {
  return <Image className="rz-mark" src="/freight/lotus-blue.svg" width={32} height={24} alt="" />;
}

/** Keep the canvas outside the changing view so navigation reuses one context. */
export function WorkspaceSky() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;
    const area = parent.closest<HTMLElement>("[data-workspace-scroll]") ?? parent;
    const reduce = matchMedia("(prefers-reduced-motion: reduce), (forced-colors: active)");
    let dispose: (() => void) | undefined;
    let cancelled = false;
    function update() {
      dispose?.();
      dispose = undefined;
      if (reduce.matches) return;
      import("./horizon").then(({ paintHorizon }) => {
        if (!cancelled && !reduce.matches && !dispose && canvas) {
          dispose = paintHorizon(canvas, area);
        }
      }).catch(() => { /* The static gradient works offline too. */ });
    }
    update();
    reduce.addEventListener("change", update);
    return () => {
      cancelled = true;
      reduce.removeEventListener("change", update);
      dispose?.();
    };
  }, []);

  return <div className="rz-sky" aria-hidden="true"><canvas ref={ref} /></div>;
}
