import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { BLOG_FEED_AD_AFTER } from "@/config/ads";
import { routes } from "@/config/routes";
import { BlogGrid } from "@/features/blog/components/blog-grid";
import { BlogSearch } from "@/features/blog/components/blog-search";
import { filterPosts, getBlogTag, getUsedBlogTagIds, isBlogTagId } from "@/features/blog/services/blog-repository";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export async function generateMetadata({ params }: PageProps<"/[lang]/blog">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/blog", title: t("blog"), description: t("blogP") });
}

export default async function BlogPage({ params, searchParams }: PageProps<"/[lang]/blog">) {
  const locale = resolveLocale((await params).lang);
  const query = await searchParams;
  const i18n = getI18n(locale);
  const { t, pick } = i18n;

  // Unknown tags are ignored rather than producing an empty result
  const q = first(query.q)?.slice(0, 100) ?? "";
  const tagParam = first(query.tag);
  const tag = isBlogTagId(tagParam) ? tagParam : undefined;
  const posts = await filterPosts({ query: q, tag });

  return (
    <BlogSearch
      initial={{ q, tag: tag ?? "" }}
      tags={getUsedBlogTagIds().map((id) => {
        const { icon, label } = getBlogTag(id);
        return { value: id, icon, label: pick(label) };
      })}
      labels={{
        search: t("searchNav"),
        searchPlaceholder: t("blogSearchPh"),
        allTags: t("blogAllTags"),
        tagFilter: t("blogTagFilter"),
        resultCount: `${posts.length} ${t("blogPostsN")}`,
        removeFilter: t("clear"),
      }}
      intro={
        <>
          <Breadcrumbs tone="light" label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("blog") }]} />
          <h1 className="heading-bar mt-4 text-4xl sm:text-5xl lang-indic:text-3xl sm:lang-indic:text-4xl">{t("blog")}</h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-sand-700">{t("blogP")}</p>
        </>
      }
    >
      <AdSlot placement="blogListTop" label={t("adLabel")} className="mb-8" />
      <BlogGrid
        posts={posts}
        i18n={i18n}
        inFeedAfter={BLOG_FEED_AD_AFTER}
        inFeed={<AdSlot placement="blogListInFeed" label={t("adLabel")} />}
      />
    </BlogSearch>
  );
}
