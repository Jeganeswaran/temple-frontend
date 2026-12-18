import type { DictionaryKey } from "@/i18n/dictionaries/en";

/**
 * Sample panchang shown until a real panchang source is connected (labelled "Sample data" in the UI).
 * Values are either a translation key or a literal time range.
 */
export const SAMPLE_PANCHANG: ReadonlyArray<{ label: DictionaryKey; value: { key: DictionaryKey } | { text: string } }> = [
  { label: "tithi", value: { key: "tithiV" } },
  { label: "nak", value: { key: "nakV" } },
  { label: "sunrise", value: { text: "06:02" } },
  { label: "sunset", value: { text: "18:41" } },
  { label: "rahu", value: { text: "10:30 – 12:00" } },
  { label: "abhijit", value: { text: "11:56 – 12:44" } },
];
