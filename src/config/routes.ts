import type { Locale } from "@/i18n/types";
import type { DeityId, RegionId } from "@/features/temples/types";

/** Query parameters understood by the temple directory (/temples) */
export interface TempleQuery {
  q?: string;
  deity?: DeityId;
  region?: RegionId;
  group?: string;
}

export const TEMPLE_QUERY_KEYS = ["q", "deity", "region", "group"] as const satisfies ReadonlyArray<keyof TempleQuery>;

/** Query parameters understood by the blog list (/blog) */
export interface BlogQuery {
  q?: string;
  tag?: string;
}

const withBlogQuery = (path: string, query?: BlogQuery) => {
  const params = new URLSearchParams();
  if (query?.q) params.set("q", query.q);
  if (query?.tag) params.set("tag", query.tag);
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
};

/** In-page anchors linked from other pages */
export const ANCHORS = { near: "near", groups: "groups", festivals: "festivals", panchang: "panchang", search: "q", photos: "photos" } as const;

const withQuery = (path: string, query?: TempleQuery) => {
  const params = new URLSearchParams();
  for (const key of TEMPLE_QUERY_KEYS) {
    const value = query?.[key];
    if (value) params.set(key, value);
  }
  const qs = params.toString();
  return qs ? `${path}?${qs}` : path;
};

/** Every internal URL is built here so paths stay consistent and locale-prefixed. */
export const routes = {
  home: (l: Locale) => `/${l}`,
  temples: (l: Locale, query?: TempleQuery) => withQuery(`/${l}/temples`, query),
  temple: (l: Locale, id: string) => `/${l}/temples/${encodeURIComponent(id)}`,
  deities: (l: Locale) => `/${l}/deities`,
  regions: (l: Locale) => `/${l}/regions`,
  festivals: (l: Locale) => `/${l}/festivals`,
  blog: (l: Locale, query?: BlogQuery) => withBlogQuery(`/${l}/blog`, query),
  blogPost: (l: Locale, slug: string) => `/${l}/blog/${encodeURIComponent(slug)}`,
  today: (l: Locale) => `/${l}/today`,
  about: (l: Locale) => `/${l}/about`,
  contact: (l: Locale) => `/${l}/contact`,
  submit: (l: Locale) => `/${l}/submit`,
} as const;

export const anchor = (path: string, id: string) => `${path}#${id}`;

/** Locale-independent paths of the indexable static pages (for the sitemap) */
export const STATIC_PATHS = ["", "/temples", "/deities", "/regions", "/festivals", "/blog", "/today", "/about", "/contact", "/submit"] as const;
