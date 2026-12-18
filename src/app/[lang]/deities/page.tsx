import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { routes } from "@/config/routes";
import { DeityGrid } from "@/features/temples/components/deity-grid";
import { TempleCollectionSection } from "@/features/temples/components/temple-collection-section";
import { getDeitiesWithTemples, getTemplesByDeity } from "@/features/temples/services/temple-repository";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata({ params }: PageProps<"/[lang]/deities">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/deities", title: t("deities"), description: t("dpP") });
}

export default async function DeitiesPage({ params }: PageProps<"/[lang]/deities">) {
  const locale = resolveLocale((await params).lang);
  const i18n = getI18n(locale);
  const { t, pick } = i18n;
  const collections = await Promise.all(
    (await getDeitiesWithTemples()).map(async (deity) => ({ deity, temples: await getTemplesByDeity(deity.id) })),
  );

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("deities") }]} />}
        kicker={t("dK")}
        title={t("dT")}
        lede={t("dpP")}
      />
      <section className="section pb-10">
        <div className="page-container">
          <DeityGrid i18n={i18n} />
        </div>
      </section>
      <div className="bg-sand-100 pb-12">
        <div className="page-container">
          <AdSlot placement="deitiesMid" label={t("adLabel")} className="pt-12" />
          {collections.map(({ deity, temples }) => {
            const { id } = deity;
            return (
              <TempleCollectionSection
                key={id}
                id={`deity-${id}`}
                headingId={`deity-${id}-heading`}
                viewAllHref={routes.temples(locale, { deity: id })}
                temples={temples}
                i18n={i18n}
                heading={
                  <div className="flex items-center gap-4">
                    <span className="grid size-16 place-items-center rounded-full border border-sand-200 bg-white text-3xl shadow-card" aria-hidden="true">
                      {deity.icon}
                    </span>
                    <div>
                      <h2 className="heading-sub my-0" id={`deity-${id}-heading`}>
                        {pick(deity.label)}
                      </h2>
                      <p className="text-sm text-sand-600">
                        {temples.length} {t("featuredN")}
                      </p>
                    </div>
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
