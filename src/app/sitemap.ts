import type { MetadataRoute } from "next";
import { STATIC_PATHS } from "@/config/routes";
import { SITE_URL } from "@/config/site";
import { getPosts } from "@/features/blog/services/blog-repository";
import { getTemples } from "@/features/temples/services/temple-repository";
import { LOCALES, LOCALE_META } from "@/i18n/config";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [...STATIC_PATHS, ...(await getTemples()).map((t) => `/temples/${t.id}`), ...getPosts().map((p) => `/blog/${p.slug}`)];
  return paths.flatMap((path) =>
    LOCALES.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      alternates: { languages: Object.fromEntries(LOCALES.map((l) => [LOCALE_META[l].intl, `${SITE_URL}/${l}${path}`])) },
    })),
  );
}
