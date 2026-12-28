"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowRight } from "lucide-react";
import t from "./trip-tour.module.css";

type Stage = { id: string; title: string };

export function TourIndex({ stages }: { stages: Stage[] }) {
  const [current, setCurrent] = useState(stages[0].id);
  useEffect(() => {
    if (!window.IntersectionObserver) return;
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setCurrent(visible.target.id);
    }, { rootMargin: "-10% 0px -78% 0px" });
    for (const { id } of stages) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, [stages]);

  return (
    <nav aria-label="Trip stages" className={t.index}>
      <div className={t.route}>Mumbai <ArrowRight size={17} aria-hidden="true" /> Pune</div>
      {stages.map(({ id, title }, index) => (
        <a key={id} href={"#" + id} aria-current={id === current ? "step" : undefined}>
          <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          {title}
          <ArrowDown size={15} aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
