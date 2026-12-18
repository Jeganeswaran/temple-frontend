import { Fragment, type ReactNode } from "react";
import type { I18n } from "@/i18n/get-i18n";
import type { BlogPost } from "../types";
import { BlogCard } from "./blog-card";

interface BlogGridProps {
  posts: readonly BlogPost[];
  i18n: I18n;
  headingLevel?: "h2" | "h3";
  /** Full-width row (e.g. an in-feed ad) inserted after `inFeedAfter` cards, only if more cards follow */
  inFeed?: ReactNode;
  inFeedAfter?: number;
}

export function BlogGrid({ posts, i18n, headingLevel, inFeed, inFeedAfter = 4 }: BlogGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {posts.length ? (
        posts.map((post, i) => (
          <Fragment key={post.slug}>
            {inFeed && i === inFeedAfter && <div className="col-span-full">{inFeed}</div>}
            <BlogCard post={post} i18n={i18n} headingLevel={headingLevel} />
          </Fragment>
        ))
      ) : (
        <div className="col-span-full rounded-2xl border border-dashed border-sand-300 bg-white/70 p-10 text-center text-sand-600">🙏 {i18n.t("blogNone")}</div>
      )}
    </div>
  );
}
