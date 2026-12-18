import { cache } from "react";
import type { I18n } from "@/i18n/get-i18n";
import type { Localized } from "@/i18n/types";
import { apiGet, apiList } from "@/lib/api/client";
import { istToday } from "@/lib/time";
import { SAMPLE_PANCHANG } from "../data/panchang";
import type { Festival } from "../types";

interface ApiFestival {
  slug: string;
  date: string;
  name: Localized;
  place: Localized;
  /** Slug of the associated temple */
  temple: string;
}

const toFestival = (f: ApiFestival): Festival => ({ date: f.date, templeId: f.temple, name: f.name, place: f.place });

export interface FestivalOccurrence extends Festival {
  isPast: boolean;
}

/** Every festival from the API, by date */
export const getFestivals = cache(async (): Promise<Festival[]> => (await apiList<ApiFestival>("festivals/", { ordering: "date" })).map(toFestival));

/**
 * Upcoming festivals first (soonest first), concluded ones after.
 * "Past" is judged against IST today here rather than taken from the API, so it rolls over
 * with the page's revalidation instead of whenever the API response was cached.
 */
export async function getFestivalCalendar(today: string = istToday()): Promise<FestivalOccurrence[]> {
  return (await getFestivals())
    .map((f) => ({ ...f, isPast: f.date < today }))
    .sort((a, b) => Number(a.isPast) - Number(b.isPast) || a.date.localeCompare(b.date));
}

export const getNextFestival = cache(async (): Promise<Festival | undefined> => {
  const next = await apiGet<ApiFestival | null>("festivals/next/");
  return next ? toFestival(next) : undefined;
});

export interface PanchangRow {
  label: string;
  value: string;
}

/** The panchang has no API endpoint yet; this is the bundled sample */
export function getPanchang(i18n: I18n): PanchangRow[] {
  return SAMPLE_PANCHANG.map(({ label, value }) => ({
    label: i18n.t(label),
    value: "key" in value ? i18n.t(value.key) : value.text,
  }));
}
