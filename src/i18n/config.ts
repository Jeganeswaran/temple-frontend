import type { Locale } from "./types";

export const LOCALES = ["en", "te", "ta", "hi"] as const satisfies readonly Locale[];
export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "ot_lang";

interface LocaleMeta {
  /** Short label shown in the language switcher */
  short: string;
  /** Native language name (accessible label) */
  name: string;
  /** BCP 47 tag used for Intl date / number formatting */
  intl: string;
  /** Typography group: Indic scripts are taller, South Indian words are longest */
  className: `lang-${Locale}`;
}

export const LOCALE_META: Readonly<Record<Locale, LocaleMeta>> = {
  en: { short: "EN", name: "English", intl: "en-IN", className: "lang-en" },
  te: { short: "తె", name: "తెలుగు", intl: "te-IN", className: "lang-te" },
  ta: { short: "த", name: "தமிழ்", intl: "ta-IN", className: "lang-ta" },
  hi: { short: "हि", name: "हिन्दी", intl: "hi-IN", className: "lang-hi" },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === "string" && (LOCALES as readonly string[]).includes(value);
}
