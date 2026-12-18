import { LOCALE_META, isLocale, DEFAULT_LOCALE } from "./config";
import { en, type DictionaryKey, type Dictionary } from "./dictionaries/en";
import { hi } from "./dictionaries/hi";
import { te } from "./dictionaries/te";
import { ta } from "./dictionaries/ta";
import type { Locale, Localized } from "./types";

const DICTIONARIES: Readonly<Record<Locale, Dictionary>> = { en, hi, te, ta };

export interface I18n {
  locale: Locale;
  /** BCP 47 tag for Intl formatting */
  intl: string;
  /** Translate a UI string */
  t: (key: DictionaryKey) => string;
  /** Pick the current locale from a localized value */
  pick: <T>(value: Readonly<Record<Locale, T>>) => T;
}

const cache = new Map<Locale, I18n>();

export function getI18n(locale: Locale): I18n {
  const cached = cache.get(locale);
  if (cached) return cached;
  const dictionary = DICTIONARIES[locale];
  const i18n: I18n = {
    locale,
    intl: LOCALE_META[locale].intl,
    t: (key) => dictionary[key] || en[key],
    pick: (value) => value[locale],
  };
  cache.set(locale, i18n);
  return i18n;
}

/** Resolve a route param to a supported locale (proxy guarantees validity; this is a safe fallback). */
export function resolveLocale(param: string | undefined): Locale {
  return isLocale(param) ? param : DEFAULT_LOCALE;
}

/** Replace {name} placeholders in a translated template. */
export function interpolate(template: string, values: Readonly<Record<string, string | number>>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match));
}

export type { DictionaryKey, Localized };
