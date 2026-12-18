/*
 * Temple photos from Wikimedia Commons, resolved on the server through the Wikipedia API.
 * Responses are cached in the Next.js data cache for a day, and React cache() dedupes
 * lookups within a single render. Any network failure degrades to "no photo" — the tinted
 * silhouette art is shown instead.
 */
import { cache } from "react";
import type { Temple, TempleGroup } from "../types";

const WIKIPEDIA_API = "https://en.wikipedia.org/w/api.php?format=json&formatversion=2&redirects=1&action=query";
const REVALIDATE_SECONDS = 60 * 60 * 24;
const REQUEST_TIMEOUT_MS = 8_000;
const COVER_WIDTH = 1400;
const GALLERY_WIDTH = 1000;
const GALLERY_LIMIT = 12;
/** File names that are almost never photos of the temple itself */
const NON_PHOTO_FILE = /(logo|map|flag|icon|symbol|seal|emblem|locator|commons-|wiki)/i;
// Wikimedia asks API clients to identify themselves
const HEADERS = { "User-Agent": "OurTemples/2.0 (sacred heritage directory)" };

export interface GalleryPhoto {
  src: string;
  /** Commons file description page (attribution / licence) */
  page: string;
  title: string;
}

interface ApiPage {
  title: string;
  thumbnail?: { source: string };
  imageinfo?: Array<{ url: string; thumburl?: string; mime: string; descriptionurl: string }>;
}
interface ApiResponse {
  query?: { pages?: ApiPage[] };
}

async function queryWikipedia(params: string): Promise<ApiPage[]> {
  try {
    const res = await fetch(`${WIKIPEDIA_API}&${params}`, {
      headers: HEADERS,
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(REQUEST_TIMEOUT_MS),
    });
    if (!res.ok) return [];
    const json = (await res.json()) as ApiResponse;
    return json.query?.pages ?? [];
  } catch {
    return [];
  }
}

const titlesParam = (titles: readonly string[]) => encodeURIComponent(titles.join("|"));

/** Lead image of the first article (of `titles`) that has one */
const getCoverByTitles = cache(async (joinedTitles: string): Promise<string | null> => {
  const titles = joinedTitles.split("|");
  const pages = await queryWikipedia(`prop=pageimages&piprop=thumbnail&pithumbsize=${COVER_WIDTH}&titles=${titlesParam(titles)}`);
  return pages.find((p) => p.thumbnail)?.thumbnail?.source ?? null;
});

export function getTempleCover(temple: Pick<Temple, "coverImage" | "wikiTitles">): Promise<string | null> {
  return temple.coverImage ? Promise.resolve(temple.coverImage) : getCoverByTitles(temple.wikiTitles.join("|"));
}

export function getGroupCover(group: TempleGroup): Promise<string | null> {
  return getCoverByTitles(group.wikiTitles.join("|"));
}

const fileTitleToCaption = (title: string) => title.replace(/^File:/, "").replace(/\.[a-z]+$/i, "").replace(/_/g, " ");

/** Up to 12 JPEG photos used in the temple's Wikipedia article(s) */
export const getTempleGallery = cache(async (temple: Temple): Promise<GalleryPhoto[]> => {
  const pages = await queryWikipedia(
    `generator=images&gimlimit=60&prop=imageinfo&iiprop=url|mime&iiurlwidth=${GALLERY_WIDTH}&titles=${titlesParam(temple.wikiTitles)}`,
  );
  return pages
    .flatMap((p) => {
      const info = p.imageinfo?.[0];
      if (!info || !info.mime.includes("jpeg") || NON_PHOTO_FILE.test(p.title)) return [];
      return [{ src: info.thumburl ?? info.url, page: info.descriptionurl, title: fileTitleToCaption(p.title) }];
    })
    .slice(0, GALLERY_LIMIT);
});

/** Commons/Wikipedia page credited when only the cover photo is available */
export const wikipediaArticleUrl = (temple: Temple) => `https://en.wikipedia.org/wiki/${temple.wikiTitles[0] ?? ""}`;
