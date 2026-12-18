import { MINUTES_PER_DAY, toMinutes } from "@/lib/time";
import type { OpeningWindow } from "../types";

export type TempleStatus =
  | { kind: "openAllDay" }
  | { kind: "open"; closesAt: number }
  | { kind: "closed"; opensAt: number };

/**
 * Open / closed state for a set of daily opening windows at `now` (minutes since midnight, IST).
 * A window ending at 24:00 that continues into one starting at 00:00 is treated as one span.
 */
export function getTempleStatus(windows: readonly OpeningWindow[], now: number): TempleStatus {
  const ranges = windows.map(([open, close]) => [toMinutes(open), toMinutes(close)] as const);
  const current = ranges.find(([open, close]) => now >= open && now < close);

  if (current) {
    const [open, close] = current;
    if (open === 0 && close === MINUTES_PER_DAY) return { kind: "openAllDay" };
    const continuation = close === MINUTES_PER_DAY ? ranges.find((r) => r[0] === 0 && r !== current) : undefined;
    return { kind: "open", closesAt: continuation ? continuation[1] : close };
  }

  const opens = ranges.map(([open]) => open);
  const nextToday = opens.filter((open) => open > now).sort((a, b) => a - b)[0];
  return { kind: "closed", opensAt: nextToday ?? Math.min(...opens) };
}
