import type { CSSProperties } from "react";
import b from "./freight-bands.module.css";

const profiles = {
  steps: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10],
  arch: [0, 1, 2, 3, 4],
  wave: [1, 2, 3, 5, 7, 9, 10, 9, 7, 5, 3, 2, 1],
  slats: [0, 1, 2, 3, 4, 3, 2, 1, 0],
};

export function FreightBands({ pattern }: { pattern: keyof typeof profiles }) {
  return (
    <div className={b.bands} data-pattern={pattern} aria-hidden="true">
      {profiles[pattern].map((level, i) => (
        <span key={i} style={{ "--level": level } as CSSProperties} />
      ))}
    </div>
  );
}
