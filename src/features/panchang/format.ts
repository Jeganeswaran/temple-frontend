import { interpolate } from "@/i18n/get-i18n";
import type { Locale } from "@/i18n/types";
import { dateInZone, karanaName, timeZoneOffset, type Period } from "@/lib/panchang";
import { KARANA_NAMES, NAKSHATRA_NAMES, PAKSHA_PREFIX, TITHI_NAMES, YOGA_NAMES } from "./data/names";
import type { PanchangLabels } from "./labels";

const MINUTE_MS = 60_000;

/**
 * "6:40 AM" in the location's time zone. Built by hand (not Intl) so the server-rendered
 * HTML and the browser always produce byte-identical strings.
 */
export function formatClock(ms: number, timeZone: string): string {
  const local = new Date(ms + timeZoneOffset(timeZone, ms) * MINUTE_MS);
  const h = local.getUTCHours();
  const m = String(local.getUTCMinutes()).padStart(2, "0");
  return `${h % 12 || 12}:${m} ${h < 12 ? "AM" : "PM"}`;
}

/** Clock time, with the weekday added when it falls on a different date than `day` */
export function formatClockOn(ms: number, timeZone: string, day: string, intl: string): string {
  const clock = formatClock(ms, timeZone);
  const date = dateInZone(timeZone, ms);
  if (date === day) return clock;
  const weekday = new Date(`${date}T00:00:00Z`).toLocaleDateString(intl, { weekday: "short", timeZone: "UTC" });
  return `${clock}, ${weekday}`;
}

export const formatRange = (start: number, end: number, timeZone: string) => `${formatClock(start, timeZone)} – ${formatClock(end, timeZone)}`;

export function formatDuration(ms: number, labels: PanchangLabels): string {
  const minutes = Math.round(ms / MINUTE_MS);
  return interpolate(labels.pcHM, { h: Math.floor(minutes / 60), m: String(minutes % 60).padStart(2, "0") });
}

/** Long date for an ISO calendar day */
export const formatDay = (iso: string, intl: string, options: Intl.DateTimeFormatOptions) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString(intl, { ...options, timeZone: "UTC" });

/* ------------------------------------------------------------ Names */

export function tithiName(index: number, locale: Locale): string {
  const names = TITHI_NAMES[locale];
  if (index === 14) return names[14]!;
  if (index === 29) return names[15]!;
  return `${PAKSHA_PREFIX[locale][index < 15 ? 0 : 1]} ${names[index % 15]}`;
}

export type Element = "tithi" | "nakshatra" | "yoga" | "karana";

export function elementName(kind: Element, index: number, locale: Locale): string {
  switch (kind) {
    case "tithi":
      return tithiName(index, locale);
    case "nakshatra":
      return NAKSHATRA_NAMES[locale][index]!;
    case "yoga":
      return YOGA_NAMES[locale][index]!;
    case "karana":
      return KARANA_NAMES[locale][karanaName(index)]!;
  }
}

/** Fraction (0–1) of a period that has elapsed at `now`, or null if `now` is outside it */
export function progressOf(period: Period, now: number | null): number | null {
  if (now === null || now < period.start || now >= period.end) return null;
  return (now - period.start) / (period.end - period.start);
}
