import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import Link from "next/link";
import { CtaBanner } from "@/components/common/cta-banner";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { ANCHORS, anchor, routes } from "@/config/routes";

import { FestivalList } from "@/features/festivals/components/festival-list";
import { getFestivalCalendar } from "@/features/festivals/services/festival-service";
import { HomeHero } from "@/features/home/components/home-hero";
import { LegacyHashRedirect } from "@/features/home/components/legacy-hash-redirect";
import { DeityGrid } from "@/features/temples/components/deity-grid";
import { GroupGrid } from "@/features/temples/components/group-grid";
import { RegionTiles } from "@/features/temples/components/region-tiles";
import { TempleGrid } from "@/features/temples/components/temple-grid";
import { getTemples } from "@/features/temples/services/temple-repository";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

// Hourly: festival order and "today" depend on the date (segment config must be a literal)
export const revalidate = 3600;

const FEATURED_COUNT = 6;
const HOME_FESTIVAL_COUNT = 4;

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "", title: `Our Temples – ${t("hT2")}`, description: t("heroP"), absoluteTitle: true });
}

export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const locale = resolveLocale((await params).lang);
  const i18n = getI18n(locale);
  const { t } = i18n;
  const [temples, calendar] = await Promise.all([getTemples(), getFestivalCalendar()]);

  return (
    <>
      <LegacyHashRedirect locale={locale} />
      <HomeHero i18n={i18n} />

      <section className="section scroll-mt-20 pt-16 lg:pt-20" id={ANCHORS.groups} aria-labelledby="groups-heading">
        <div className="page-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="heading-bar" id="groups-heading">
              {t("gT")}
            </h2>
            <Link className="text-sm font-semibold text-brand-700 transition-colors hover:text-saffron-700" href={routes.temples(locale)}>
              {t("allTemples")} →
            </Link>
          </div>
          <GroupGrid i18n={i18n} />
        </div>
      </section>

      <section className="section" aria-labelledby="deities-heading">
        <div className="page-container">
          <SectionHeading id="deities-heading" kicker={t("dK")} title={t("dT")} ornament="🪷" lede={t("dP")} />
          <DeityGrid i18n={i18n} />
        </div>
      </section>

      <section className="section bg-sand-100" aria-labelledby="featured-heading">
        <div className="page-container">
          <SectionHeading id="featured-heading" kicker={t("tK")} title={t("tT")} ornament="✦" ornamentClassName="text-gold-500" lede={t("tP")} />
          <TempleGrid temples={temples.slice(0, FEATURED_COUNT)} i18n={i18n} />
          <div className="mt-12 text-center">
            <Link className={buttonClass({ variant: "accent", size: "lg" })} href={routes.temples(locale)}>
              {t("viewAll")} →
            </Link>
          </div>
        </div>
      </section>

      <div className="page-container pt-12">
        <AdSlot placement="homeMid" label={t("adLabel")} />
      </div>

      <section className="section" aria-labelledby="regions-heading">
        <div className="page-container">
          <SectionHeading id="regions-heading" kicker={t("rK")} title={t("rT")} ornament="🔱" />
          <RegionTiles i18n={i18n} />
        </div>
      </section>

      <section className="section relative scroll-mt-16 overflow-hidden bg-brand-950 text-white" id={ANCHORS.festivals} aria-labelledby="festivals-heading">
        <div className="page-container">
          <SectionHeading id="festivals-heading" tone="dark" kicker={t("fK")} title={t("fT")} ornament="🪔" lede={t("fP")} />
          <div className="reveal relative z-10">
            <FestivalList festivals={calendar.slice(0, HOME_FESTIVAL_COUNT)} i18n={i18n} className="lg:grid-cols-2" />
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-sand-400">{t("fNote")}</p>
              <Link className="font-semibold text-gold-300 transition-colors hover:text-gold-100" href={routes.festivals(locale)}>
                {t("allFest")} →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <CtaBanner
            title={t("ctaT")}
            body={t("ctaP")}
            actions={
              <>
                <Link className={buttonClass({ size: "lg" })} href={routes.submit(locale)}>
                  ＋ {t("submit")}
                </Link>
                <Link className={buttonClass({ variant: "ghost", size: "lg" })} href={anchor(routes.submit(locale), ANCHORS.photos)}>
                  {t("share")}
                </Link>
              </>
            }
          />
        </div>
      </section>
    </>
  );
}
