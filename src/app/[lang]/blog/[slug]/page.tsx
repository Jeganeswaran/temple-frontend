import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AdSlot } from "@/components/common/ad-slot";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { FadeImage } from "@/components/ui/fade-image";
import { routes } from "@/config/routes";
import { SITE_NAME, SITE_URL } from "@/config/site";
import { BlogGrid } from "@/features/blog/components/blog-grid";
import { PostBody } from "@/features/blog/components/post-body";
import {
  getBlogTag,
  getPostBySlug,
  getPostTemples,
  getPosts,
  getRelatedPosts,
  readingMinutes,
  resolvePost,
  type ResolvedPost,
} from "@/features/blog/services/blog-repository";
import { getPostCover } from "@/features/blog/services/post-cover";
import { TempleGrid } from "@/features/temples/components/temple-grid";
import { TempleSilhouette } from "@/features/temples/components/temple-silhouette";
import { tintStyle } from "@/features/temples/utils/tint";
import { LOCALES } from "@/i18n/config";
import { getI18n, interpolate, resolveLocale, type I18n } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";
import { formatCalendarDate } from "@/lib/time";

const RELATED_POSTS = 4;

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => getPosts().map((p) => ({ lang, slug: p.slug })));
}

async function loadPost(params: PageProps<"/[lang]/blog/[slug]">["params"]) {
  const { lang, slug } = await params;
  const post = getPostBySlug(decodeURIComponent(slug));
  if (!post) notFound();
  const i18n = getI18n(resolveLocale(lang));
  return { resolved: resolvePost(post, i18n.locale), i18n };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/blog/[slug]">): Promise<Metadata> {
  const { resolved, i18n } = await loadPost(params);
  const { post, content } = resolved;
  const metadata = pageMetadata({
    locale: i18n.locale,
    path: `/blog/${post.slug}`,
    title: content.title,
    description: content.excerpt,
    image: (await getPostCover(post)).src,
  });
  return {
    ...metadata,
    openGraph: { ...metadata.openGraph, type: "article", publishedTime: post.publishedAt, modifiedTime: post.updatedAt, authors: [post.author] },
  };
}

/** schema.org structured data for search engines */
function PostJsonLd({ resolved, i18n, image }: { resolved: ResolvedPost; i18n: I18n; image: string | null }) {
  const { post, content, contentLocale } = resolved;
  const data = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: content.title,
    description: content.excerpt,
    inLanguage: contentLocale,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt ?? post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: SITE_NAME },
    mainEntityOfPage: new URL(routes.blogPost(i18n.locale, post.slug), SITE_URL).toString(),
    keywords: post.tags.map((tag) => getBlogTag(tag).label.en).join(", "),
    ...(image ? { image } : {}),
  };
  // Escape "<" so content can never close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default async function BlogPostPage({ params }: PageProps<"/[lang]/blog/[slug]">) {
  const { resolved, i18n } = await loadPost(params);
  const { post, content, contentLocale, isFallback } = resolved;
  const { t, pick, locale, intl } = i18n;
  const cover = await getPostCover(post);
  const temples = await getPostTemples(post);
  const related = getRelatedPosts(post, RELATED_POSTS);
  const date = (iso: string) => formatCalendarDate(iso, intl, { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <PostJsonLd resolved={resolved} i18n={i18n} image={cover.src} />
      <PageHero
        breadcrumbs={
          <Breadcrumbs
            label={t("breadcrumb")}
            items={[{ label: t("home"), href: routes.home(locale) }, { label: t("blog"), href: routes.blog(locale) }, { label: content.title }]}
          />
        }
        kicker={`${date(post.publishedAt)} · ${interpolate(t("blogMinRead"), { n: readingMinutes(content) })}`}
        title={content.title}
        lede={content.excerpt}
      >
        <ul className="mt-6 flex flex-wrap gap-2" aria-label={t("blogTags")}>
          {post.tags.map((tag) => (
            <li key={tag}>
              <Link href={routes.blog(locale, { tag })} className="pill pill-glass transition-colors hover:border-gold-300 hover:text-gold-200">
                <span aria-hidden="true">{getBlogTag(tag).icon}</span> {pick(getBlogTag(tag).label)}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <div className="page-container pt-12 pb-16 lg:pt-16 lg:pb-20">
        <article lang={isFallback ? contentLocale : undefined} className="mx-auto max-w-3xl">
          {isFallback && (
            <p lang={locale} className="mb-8 rounded-xl border border-gold-300 bg-saffron-50 px-4 py-3 text-sm text-brand-900">
              ⓘ {t("blogFallback")}
            </p>
          )}
          <div className="tint-radial relative mb-10 aspect-video overflow-hidden rounded-2xl shadow-card" style={tintStyle(cover.tint)}>
            <TempleSilhouette variant={cover.silhouette} />
            {cover.src && <FadeImage src={cover.src} alt="" priority sizes="(min-width: 768px) 768px, 100vw" />}
          </div>
          <PostBody blocks={content.body} midContent={<AdSlot placement="blogPostInArticle" label={t("adLabel")} />} />
          <footer lang={locale} className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-sand-200 pt-6 text-sm text-sand-600">
            <p>
              {t("blogBy")} <span className="font-semibold text-brand-900">{post.author}</span>
              {post.updatedAt && (
                <>
                  <span aria-hidden="true"> · </span>
                  {t("blogUpdated")} <time dateTime={post.updatedAt}>{date(post.updatedAt)}</time>
                </>
              )}
            </p>
            <Link href={routes.blog(locale)} className="font-semibold text-brand-700 underline decoration-sand-400 underline-offset-4 hover:decoration-brand-700">
              ← {t("blogAll")}
            </Link>
          </footer>
        </article>
        <AdSlot placement="blogPostEnd" label={t("adLabel")} className="mx-auto mt-12 max-w-3xl" />
      </div>

      {temples.length > 0 && (
        <section className="bg-sand-100 pt-16 pb-20 lg:pt-20 lg:pb-24" aria-labelledby="post-temples-heading">
          <div className="page-container">
            <h2 className="heading-bar" id="post-temples-heading">
              {t("blogRelatedTemples")}
            </h2>
            <p className="mt-4 mb-6 text-sm text-sand-600">{t("blogRelatedTemplesP")}</p>
            <TempleGrid temples={temples} i18n={i18n} layout="dense" />
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="pt-16 pb-24 lg:pt-20 lg:pb-28" aria-labelledby="related-posts-heading">
          <div className="page-container">
            <h2 className="heading-bar mb-8" id="related-posts-heading">
              {t("blogRelatedPosts")}
            </h2>
            <BlogGrid posts={related} i18n={i18n} headingLevel="h3" />
          </div>
        </section>
      )}
    </>
  );
}
