"use client";

import { useCardMotion } from "@/components/shared/use-card-motion";
import styles from "./card-art.module.css";

const patterns = ["cascade", "pixels", "folds", "flare"] as const;

export function CardArt({ index, banner = false }: { index: number; banner?: boolean }) {
  const pattern = patterns[index % patterns.length];
  const artwork = useCardMotion<HTMLElement>("art", pattern);
  return <i ref={artwork} aria-hidden="true" className={styles.art} data-art={pattern} data-banner={banner || undefined} />;
}
