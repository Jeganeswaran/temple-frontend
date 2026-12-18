import type { Locale, Localized } from "@/i18n/types";

export type BlogTagId =
  | "pilgrimage-guide"
  | "festivals"
  | "architecture"
  | "history"
  | "etiquette"
  | "shiva"
  | "vishnu"
  | "devi"
  | "ganesha"
  | "murugan"
  | "south-india"
  | "north-india"
  | "east-india"
  | "west-india";

export interface BlogTag {
  icon: string;
  label: Localized;
}

/** Article body, written as structured blocks so it renders with the design system (no raw HTML). */
export type PostBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "ul"; items: readonly string[] }
  | { type: "quote"; text: string };

export interface PostContent {
  title: string;
  /** One or two sentences shown on cards and as the meta description */
  excerpt: string;
  body: readonly PostBlock[];
}

/** English is the source of truth; other languages are added as they are translated. */
export type PostTranslations = { readonly en: PostContent } & { readonly [L in Exclude<Locale, "en">]?: PostContent };

export interface BlogPost {
  slug: string;
  /** ISO date, "YYYY-MM-DD" */
  publishedAt: string;
  updatedAt?: string;
  author: string;
  tags: readonly BlogTagId[];
  /** Directory temples the article is about (optional) — shown as "Temples in this article" */
  templeIds?: readonly string[];
  /** Optional cover photo; otherwise the first related temple's photo is used (host must be allowed in next.config.ts) */
  coverImage?: string;
  content: PostTranslations;
}

export interface BlogFilters {
  query?: string;
  tag?: BlogTagId;
}
