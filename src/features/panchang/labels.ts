import type { DictionaryKey } from "@/i18n/dictionaries/en";

/** UI strings the client-side panchang dashboard needs (functions can't cross the server → client boundary) */
export const PANCHANG_LABEL_KEYS = [
  "panchang", "tithi", "nak", "sunrise", "sunset", "rahu", "abhijit", "useLoc",
  "pcPrev", "pcNext", "pcToday", "pcDate", "pcLoc", "pcMyLoc", "pcLocating", "pcLocErr", "pcIndia", "pcWorld",
  "pcLocalTime", "pcUntil", "pcThen", "pcVaara", "pcYoga", "pcKarana", "pcMoonSign", "pcSunSign", "pcDayLen", "pcMidday",
  "pcHM", "pcSamvat", "pcShaka", "pcAyana", "pcRitu", "pcMasa", "pcAdhika", "pcAvoid", "pcGood", "pcYama", "pcGulika",
  "pcBrahma", "pcNoAbhijit", "pcNow", "pcUpcoming", "pcUpcomingP", "pcDayline", "pcDaylineP", "pcLit", "pcWaxing",
  "pcWaning", "pcMethod", "pcMethodP",
  "pcRasiT", "pcRasiP", "pcRasiPick", "pcRasiYours", "pcGoodDay", "pcMixedDay", "pcCareDay", "pcChandrashtama", "pcMoonHouse",
  "pcFromTime", "pcRasiNote",
] as const satisfies readonly DictionaryKey[];

export type PanchangLabelKey = (typeof PANCHANG_LABEL_KEYS)[number];
export type PanchangLabels = Readonly<Record<PanchangLabelKey, string>>;

export function panchangLabels(t: (key: DictionaryKey) => string): PanchangLabels {
  return Object.fromEntries(PANCHANG_LABEL_KEYS.map((k) => [k, t(k)])) as PanchangLabels;
}
