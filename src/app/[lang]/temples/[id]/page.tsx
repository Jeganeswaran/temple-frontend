import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { SITE_URL } from "@/config/site";
import { routes } from "@/config/routes";
import { NearbyTemples } from "@/features/temples/components/detail/nearby-temples";
import { TempleFacts } from "@/features/temples/components/detail/temple-facts";
import { TempleGallery, TempleGallerySkeleton } from "@/features/temples/components/detail/temple-gallery";
import { TempleHero } from "@/features/temples/components/detail/temple-hero";
import { TempleSectionNav } from "@/features/temples/components/detail/temple-section-nav";
import { TempleHistory, TempleLocation, TempleOverview, TempleTimings } from "@/features/temples/components/detail/temple-sections";
import { getTempleById, getTemples } from "@/features/temples/services/temple-repository";
import { getTempleCover } from "@/features/temples/services/temple-photos";
import type { Temple } from "@/features/temples/types";
import { LOCALES } from "@/i18n/config";
import { getI18n, resolveLocale, type I18n } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

// Hourly: festival order and "today" depend on the date (segment config must be a literal)
export const revalidate = 3600;

export async function generateStaticParams() {
  const temples = await getTemples();
  return LOCALES.flatMap((lang) => temples.map((t) => ({ lang, id: t.id })));
}

async function loadTemple(params: PageProps<"/[lang]/temples/[id]">["params"]) {
  const { lang, id } = await params;
  const temple = await getTempleById(decodeURIComponent(id));
  if (!temple) notFound();
  return { temple, i18n: getI18n(resolveLocale(lang)) };
}

export async function generateMetadata({ params }: PageProps<"/[lang]/temples/[id]">): Promise<Metadata> {
  const { temple, i18n } = await loadTemple(params);
  return pageMetadata({
    locale: i18n.locale,
    path: `/temples/${temple.id}`,
    title: i18n.pick(temple.name),
    description: `${i18n.pick(temple.description)} ${i18n.pick(temple.location)}.`,
    image: await getTempleCover(temple),
  });
}

/** schema.org structured data for search engines */
function TempleJsonLd({ temple, i18n, image }: { temple: Temple; i18n: I18n; image: string | null }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "HinduTemple",
    name: i18n.pick(temple.name),
    description: i18n.pick(temple.description),
    url: new URL(routes.temple(i18n.locale, temple.id), SITE_URL).toString(),
    address: i18n.pick(temple.location),
    geo: { "@type": "GeoCoordinates", latitude: temple.coordinates.lat, longitude: temple.coordinates.lng },
    ...(temple.website ? { sameAs: temple.website } : {}),
    ...(image ? { image } : {}),
  };
  // Escape "<" so content can never close the script tag
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

export default async function TemplePage({ params }: PageProps<"/[lang]/temples/[id]">) {
  const { temple, i18n } = await loadTemple(params);
  const cover = await getTempleCover(temple);
  const { t } = i18n;

  return (
    <>
      <TempleJsonLd temple={temple} i18n={i18n} image={cover} />
      <TempleHero temple={temple} cover={cover} i18n={i18n} />
      <TempleSectionNav i18n={i18n} />
      <div className="page-container grid gap-10 pt-12 pb-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12 lg:pt-16">
        <div className="min-w-0">
          <TempleOverview temple={temple} i18n={i18n} />
          <TempleTimings temple={temple} i18n={i18n} />
          <TempleHistory temple={temple} i18n={i18n} />
          <AdSlot placement="templeDetailInArticle" label={t("adLabel")} className="my-10" />
          <Suspense fallback={<TempleGallerySkeleton i18n={i18n} />}>
            <TempleGallery temple={temple} i18n={i18n} />
          </Suspense>
          <TempleLocation temple={temple} i18n={i18n} />
        </div>
        <TempleFacts temple={temple} i18n={i18n} />
      </div>
      <div className="page-container pb-10">
        <AdSlot placement="templeDetailEnd" label={t("adLabel")} />
      </div>
      <NearbyTemples temple={temple} i18n={i18n} />
    </>
  );
}
