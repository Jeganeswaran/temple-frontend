import Link from "next/link";
import { FadeImage } from "@/components/ui/fade-image";
import { routes } from "@/config/routes";
import { CARD_IMAGE_SIZES } from "@/features/temples/components/temple-card";
import { TempleSilhouette } from "@/features/temples/components/temple-silhouette";
import { tintStyle } from "@/features/temples/utils/tint";
import { interpolate, type I18n } from "@/i18n/get-i18n";
import { formatCalendarDate } from "@/lib/time";
import { getBlogTag, readingMinutes, resolvePost } from "../services/blog-repository";
import { getPostCover } from "../services/post-cover";
import type { BlogPost } from "../types";

const CARD_TAG_LIMIT = 2;

interface BlogCardProps {
  post: BlogPost;
  i18n: I18n;
  headingLevel?: "h2" | "h3";
}

/** Article summary card. The whole card is clickable via a stretched title link; tag chips sit above it. */
export async function BlogCard({ post, i18n, headingLevel: Heading = "h2" }: BlogCardProps) {
  const { locale, intl, pick, t } = i18n;
  const { content, contentLocale, isFallback } = resolvePost(post, locale);
  const cover = await getPostCover(post);

  return (
    <article
      lang={isFallback ? contentLocale : undefined}
      className="card group relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-saffron-500"
    >
      <div className="tint-radial relative aspect-4/3 shrink-0 overflow-hidden" style={tintStyle(cover.tint)}>
        <TempleSilhouette variant={cover.silhouette} />
        {cover.src && <FadeImage src={cover.src} alt="" sizes={CARD_IMAGE_SIZES} className="group-hover:scale-105 motion-reduce:group-hover:scale-100" />}
        {isFallback && <span className="pill pill-light pointer-events-none absolute top-3 right-3 z-10">EN</span>}
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Heading className="line-clamp-3 font-sans text-[17px] leading-snug font-bold text-brand-975 group-hover:text-brand-700">
          <Link href={routes.blogPost(locale, post.slug)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {content.title}
          </Link>
        </Heading>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-sand-600">{content.excerpt}</p>
        <div className="mt-auto pt-4">
          <p className="text-[13px] text-sand-600">
            <time dateTime={post.publishedAt}>{formatCalendarDate(post.publishedAt, intl, { day: "numeric", month: "short", year: "numeric" })}</time>
            <span aria-hidden="true"> · </span>
            {interpolate(t("blogMinRead"), { n: readingMinutes(content) })}
          </p>
          <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={t("blogTags")}>
            {post.tags.slice(0, CARD_TAG_LIMIT).map((tag) => (
              <li key={tag}>
                {/* z-10 keeps tag links clickable above the stretched title link */}
                <Link
                  href={routes.blog(locale, { tag })}
                  className="relative z-10 inline-block rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-brand-900 transition-colors hover:bg-gold-200"
                >
                  {pick(getBlogTag(tag).label)}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </article>
  );
}
