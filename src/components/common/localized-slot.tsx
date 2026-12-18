"use client";

import { useParams } from "next/navigation";
import type { ReactNode } from "react";
import { DEFAULT_LOCALE, isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/types";

/** Shows the server-rendered variant for the locale in the URL (for boundaries that get no params) */
export function LocalizedSlot({ variants }: { variants: Partial<Record<Locale, ReactNode>> }) {
  const { lang } = useParams<{ lang?: string }>();
  return variants[isLocale(lang) ? lang : DEFAULT_LOCALE] ?? variants[DEFAULT_LOCALE];
}
