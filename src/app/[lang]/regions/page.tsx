import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { routes } from "@/config/routes";

import { RegionTiles } from "@/features/temples/components/region-tiles";
import { TempleCollectionSection } from "@/features/temples/components/temple-collection-section";
import { getRegionsWithTemples, getTemplesByRegion } from "@/features/temples/services/temple-repository";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

// Hourly: festival order and "today" depend on the date (segment config must be a literal)
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/regions">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/regions", title: t("regions"), description: t("rP") });
}

export default async function RegionsPage({ params }: PageProps<"/[lang]/regions">) {
  const locale = resolveLocale((await params).lang);
  const i18n = getI18n(locale);
  const { t, pick } = i18n;
  const collections = await Promise.all(
    (await getRegionsWithTemples()).map(async (region) => ({ region, temples: await getTemplesByRegion(region.id) })),
  );

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("regions") }]} />}
        kicker={t("rK")}
        title={t("rT")}
        lede={t("rP")}
      />
      <section className="section pb-10">
        <div className="page-container">
          <RegionTiles i18n={i18n} />
        </div>
      </section>
      <div className="bg-sand-100 pb-12">
        <div className="page-container">
          <AdSlot placement="regionsMid" label={t("adLabel")} className="pt-12" />
          {collections.map(({ region, temples }) => {
            const { id } = region;
            return (
              <TempleCollectionSection
                key={id}
                id={`region-${id}`}
                headingId={`region-${id}-heading`}
                viewAllHref={routes.temples(locale, { region: id })}
                temples={temples}
                i18n={i18n}
                heading={
                  <div>
                    <div className="kicker">
                      {temples.length} {t("featuredN")}
                    </div>
                    <h2 className="heading-sub mb-0" id={`region-${id}-heading`}>
                      {pick(region.label)}
                    </h2>
                  </div>
                }
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
