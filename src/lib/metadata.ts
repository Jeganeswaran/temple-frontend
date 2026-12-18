import type { Metadata } from "next";
import { LOCALES, LOCALE_META } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { SITE_NAME } from "@/config/site";

interface PageMetadataInput {
  locale: Locale;
  /** Path after the locale, e.g. "/temples" ("" for home) */
  path: string;
  title: string;
  description: string;
  /** Absolute title (skips the "– OurTemples" template) */
  absoluteTitle?: boolean;
  image?: string | null;
}

/** Canonical + hreflang alternates + Open Graph for a localized page */
export function pageMetadata({ locale, path, title, description, absoluteTitle = false, image }: PageMetadataInput): Metadata {
  const languages = Object.fromEntries(LOCALES.map((l) => [LOCALE_META[l].intl, `/${l}${path}`]));
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: `/${locale}${path}`, languages: { ...languages, "x-default": `/en${path}` } },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: LOCALE_META[locale].intl.replace("-", "_"),
      url: `/${locale}${path}`,
      title,
      description,
      ...(image ? { images: [{ url: image }] } : {}),
    },
  };
}
