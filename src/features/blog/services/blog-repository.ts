/*
 * Read access to blog posts. Pages depend on these functions, not on the raw data modules,
 * so the posts can move to a CMS or API later without touching the UI.
 */
import { LOCALES } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { getTemples, getTemplesByIds } from "@/features/temples/services/temple-repository";
import type { Temple, TempleSummary } from "@/features/temples/types";
import { BLOG_POSTS } from "../data/posts";
import { BLOG_TAGS } from "../data/tags";
import type { BlogFilters, BlogPost, BlogTag, BlogTagId, PostBlock, PostContent } from "../types";

const WORDS_PER_MINUTE = 200;

/** Newest first */
const POSTS: readonly BlogPost[] = [...BLOG_POSTS].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
const postsBySlug = new Map(POSTS.map((p) => [p.slug, p]));

export const getPosts = (): readonly BlogPost[] => POSTS;
export const getPostBySlug = (slug: string): BlogPost | undefined => postsBySlug.get(slug);

export const getBlogTag = (id: BlogTagId): BlogTag => BLOG_TAGS[id];
export const isBlogTagId = (value: unknown): value is BlogTagId => typeof value === "string" && value in BLOG_TAGS;
/** Tags used by at least one post, in the order defined in data/tags.ts */
export const getUsedBlogTagIds = (): BlogTagId[] =>
  (Object.keys(BLOG_TAGS) as BlogTagId[]).filter((tag) => POSTS.some((p) => p.tags.includes(tag)));

export interface ResolvedPost {
  post: BlogPost;
  content: PostContent;
  /** Language the content is written in (differs from the page locale when falling back to English) */
  contentLocale: Locale;
  isFallback: boolean;
}

/** The post in the visitor's language, falling back to English */
export function resolvePost(post: BlogPost, locale: Locale): ResolvedPost {
  const translated = post.content[locale];
  return translated
    ? { post, content: translated, contentLocale: locale, isFallback: false }
    : { post, content: post.content.en, contentLocale: "en", isFallback: locale !== "en" };
}

/** Temples the post is about, skipping ids that are not (or no longer) in the directory */
export const getPostTemples = (post: BlogPost): Promise<Temple[]> => getTemplesByIds(post.templeIds ?? []);

const blockText = (block: PostBlock) => (block.type === "ul" ? block.items.join(" ") : block.text);

export function readingMinutes(content: PostContent): number {
  const words = [content.title, content.excerpt, ...content.body.map(blockText)].join(" ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / WORDS_PER_MINUTE));
}

/** Everything a post can be found by — every translation, its tags and its temples, in every language */
function searchText(post: BlogPost, templesById: ReadonlyMap<string, TempleSummary>): string {
  const contents = LOCALES.map((l) => post.content[l]).filter((c): c is PostContent => c !== undefined);
  const temples = (post.templeIds ?? []).flatMap((id) => templesById.get(id) ?? []);
  return [
    post.slug,
    ...contents.flatMap((c) => [c.title, c.excerpt, ...c.body.map(blockText)]),
    ...post.tags.flatMap((tag) => LOCALES.map((l) => BLOG_TAGS[tag].label[l])),
    ...temples.flatMap((t) => LOCALES.flatMap((l) => [t.name[l], t.location[l]])),
  ]
    .join(" ")
    .toLowerCase();
}
/** Built per request: temple names come from the API, so they can change between deploys */
async function getSearchIndex(): Promise<Map<string, string>> {
  const templesById = new Map((await getTemples()).map((t) => [t.id, t]));
  return new Map(POSTS.map((p) => [p.slug, searchText(p, templesById)]));
}

export async function filterPosts({ query, tag }: BlogFilters): Promise<BlogPost[]> {
  // Every word must match somewhere, so "rath puri" finds the Rath Yatra guide
  const needles = query?.trim().toLowerCase().split(/\s+/).filter(Boolean) ?? [];
  const searchIndex = needles.length ? await getSearchIndex() : new Map<string, string>();
  return POSTS.filter((p) => {
    if (tag && !p.tags.includes(tag)) return false;
    const text = searchIndex.get(p.slug) ?? "";
    return needles.every((n) => text.includes(n));
  });
}

/** Posts sharing the most tags / temples with `post`, newest first on ties */
export function getRelatedPosts(post: BlogPost, count: number): BlogPost[] {
  const temples = new Set(post.templeIds);
  return POSTS.filter((p) => p.slug !== post.slug)
    .map((p) => ({
      p,
      score: p.tags.filter((t) => post.tags.includes(t)).length + 2 * (p.templeIds ?? []).filter((id) => temples.has(id)).length,
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.p.publishedAt.localeCompare(a.p.publishedAt))
    .slice(0, count)
    .map(({ p }) => p);
}
