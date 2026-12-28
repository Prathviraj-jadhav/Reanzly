import Image from "next/image";
import f from "./freight-photo.module.css";

const scenes = {
  highway: ["night-line", "A container truck on the highway below misty hills.", "Transit"],
  receiving: ["freight-aisle", "A worker moving a pallet through a warehouse aisle.", "Stock"],
  delivery: ["delivery-mark", "A delivery receipt being signed at the dock.", "Proof"],
  dispatch: ["operations-desk", "A dispatcher in profile, wearing a headset at a monitor.", "Dispatch"],
  driver: ["driver-briefing", "A driver talking to the dispatch team at the cab window.", "Driver"],
  office: ["dispatch-office", "Two colleagues reviewing a shipment in the warehouse office.", "Operations"],
  yard: ["yard-handoff", "Two workers beside a green Reanzly trailer at the depot.", "Freight"],
  scanner: ["scan-proof", "A gloved hand scanning the barcode on a parcel.", "Receiving"],
  parcel: ["parcel-seal", "A carton being sealed with Reanzly packing tape.", "Packing"],
  crane: ["container-lift", "A green freight container with the Reanzly lotus being lifted.", "Cargo"],
  truck: ["freight-studio", "A green container truck lit against a dark background.", "Fleet"],
  blueprint: ["freight-cad", "A wireframe drawing of a freight truck.", "Planning"],
} as const;

export type FreightScene = keyof typeof scenes;

type PhotoProps = {
  scene: FreightScene;
  sizes: string;
  eager?: boolean;
  treatment?: "quiet" | "poster" | "cover";
  label?: string;
};

function Distance({ label, truck }: { label: string; truck: boolean }) {
  return (
    <div className={f.distance} aria-hidden="true">
      {truck && (
        <svg viewBox="0 0 600 400" preserveAspectRatio="none" fill="none" stroke="currentColor">
          <path d="M348 166v-26h26m133 0h26v26m0 78v26h-26m-133 0h-26v-26"
            vectorEffect="non-scaling-stroke" />
          <path d="M407 193L318 105H195" vectorEffect="non-scaling-stroke" />
          <circle cx="407" cy="193" r="4" fill="currentColor" />
        </svg>
      )}
      <span>{label}</span>
    </div>
  );
}

export function FreightPhoto({ scene, sizes, eager, treatment = "quiet", label }: PhotoProps) {
  const [file, alt, caption] = scenes[scene];
  return (
    <div className={f.photo} data-scene={scene} data-treatment={treatment}>
      <div className={f.frame}>
        <Image fill loading={eager ? "eager" : "lazy"} sizes={sizes} src={`/freight/${file}.webp`} alt={alt} />
        {treatment === "cover" && label && <Distance label={label} truck={scene === "truck"} />}
      </div>
      {treatment === "poster" && (
        <div className={f.caption} aria-hidden="true">{label ?? caption}</div>
      )}
    </div>
  );
}
