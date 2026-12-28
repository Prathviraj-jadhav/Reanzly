import Image from "next/image";

const scenes = {
  highway: ["ghats-freight", "A container truck on a winding road through the Western Ghats."],
  receiving: ["warehouse-receiving", "A warehouse supervisor scanning a carton on a pallet."],
  delivery: ["signed-delivery", "Signing a delivery receipt at the loading dock."],
  dispatch: ["dispatch-coordinator", "A dispatcher on a call overlooking the freight yard."],
  driver: ["driver-at-pickup", "A driver checking trip details beside his truck."],
} as const;

export type FreightScene = keyof typeof scenes;

export function FreightPhoto({ scene, sizes }: { scene: FreightScene; sizes: string }) {
  const [file, alt] = scenes[scene];
  return (
    <Image
      fill
      sizes={sizes}
      src={`/freight/${file}.webp`}
      alt={alt}
      style={{ objectFit: "cover", objectPosition: scene === "driver" ? "32% center" : "center" }}
    />
  );
}
