import Image from "next/image";
import f from "./freight-photo.module.css";

const scenes = {
  highway: ["night-line", "A container truck on the highway below misty hills.", "Transit"],
  receiving: ["freight-aisle", "A worker moving a pallet through a warehouse aisle.", "Stock"],
  delivery: ["delivery-mark", "A delivery receipt being signed at the dock.", "Proof"],
  dispatch: ["dispatch-focus", "A dispatcher wearing a headset at her desk.", "Dispatch"],
  driver: ["cab-window", "A freight driver seen through the cab window.", "Driver"],
} as const;

export type FreightScene = keyof typeof scenes;

type PhotoProps = {
  scene: FreightScene;
  sizes: string;
  treatment?: "quiet" | "poster" | "cover";
  label?: string;
};

// Keep the grid and type independent of the photo so they stay sharp at every crop.
export function FreightPhoto({ scene, sizes, treatment = "quiet", label }: PhotoProps) {
  const [file, alt, caption] = scenes[scene];
  return (
    <div className={f.photo} data-scene={scene} data-treatment={treatment}>
      <Image fill sizes={sizes} src={`/freight/${file}.webp`} alt={alt} />
      <div className={f.grid} aria-hidden="true">
        {treatment !== "quiet" && (
          <>
            <span className={f.glass} />
            <span className={f.tile}>{label ?? caption}</span>
          </>
        )}
        <svg className={f.lines} viewBox="0 0 500 400" preserveAspectRatio="none" fill="none">
          <path d="M100 0V400 M200 0V400 M300 0V400 M400 0V400 M0 100H500 M0 200H500 M0 300H500"
            stroke="currentColor" strokeWidth=".8" vectorEffect="non-scaling-stroke" />
          {[100, 200, 300].map(y => (
            <g key={y} fill="#f0fff8" transform={`translate(0 ${y})`}>
              {[100, 200, 300, 400].map(x => (
                <path key={x} transform={`translate(${x})`} d="M0 -9C1 -1 1 -1 9 0Q1 1 0 9Q-1 1 -9 0Q-1 -1 0 -9Z" />
              ))}
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
