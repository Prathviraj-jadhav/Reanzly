"use client";

import { useEffect, useState } from "react";
import type { Customer, Driver, Trip, Vehicle } from "@/lib/types";

type References = { customers: Customer; drivers: Driver; vehicles: Vehicle; trips: Trip };

// Some detail views need the same read-only reference rows as the editor.
// Keep unavailable counts distinct from a successful empty result.
export function useReferenceRows<K extends keyof References>(key: K) {
  const [rows, setRows] = useState<References[K][]>();
  useEffect(() => {
    const controller = new AbortController();
    fetch(`/api/${key}`, { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(data => {
        if (!controller.signal.aborted && Array.isArray(data?.[key])) setRows(data[key]);
      })
      .catch(() => { /* Leave optional details unavailable while offline. */ });
    return () => controller.abort();
  }, [key]);
  return rows;
}
