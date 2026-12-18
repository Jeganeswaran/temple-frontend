"use client";

import { useSyncExternalStore } from "react";
import { ONE_MINUTE_MS, currentMinuteBucket, istMinutes } from "@/lib/time";

function subscribe(onTick: () => void) {
  const id = setInterval(onTick, ONE_MINUTE_MS / 4);
  return () => clearInterval(id);
}

/**
 * Current IST time in minutes since midnight, refreshed every minute.
 * Returns null during SSR / hydration so time-dependent UI never mismatches the server HTML.
 */
export function useIstMinutes(): number | null {
  const bucket = useSyncExternalStore(subscribe, currentMinuteBucket, () => null);
  return bucket === null ? null : istMinutes(new Date(bucket * ONE_MINUTE_MS));
}
