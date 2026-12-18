import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/config/routes";

import { FestivalList } from "@/features/festivals/components/festival-list";
import { FestivalsByTemple } from "@/features/festivals/components/festivals-by-temple";
import { PanchangPanel } from "@/features/festivals/components/panchang";
import { getFestivalCalendar } from "@/features/festivals/services/festival-service";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

// Hourly: festival order and "today" depend on the date (segment config must be a literal)
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/festivals">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/festivals", title: t("fT"), description: t("fP") });
}

export default async function FestivalsPage({ params }: PageProps<"/[lang]/festivals">) {
  const locale = resolveLocale((await params).lang);
  const i18n = getI18n(locale);
  const { t } = i18n;
  const calendar = await getFestivalCalendar();

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("festivals") }]} />}
        kicker={t("fK")}
        title={t("fT")}
        lede={t("fP")}
      />
      <section className="section relative overflow-hidden bg-brand-950 text-white" aria-label={t("festCal")}>
        <div className="page-container">
          <div className="relative z-10 grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
            <div className="reveal">
              <FestivalList festivals={calendar} i18n={i18n} />
              <p className="mt-4 text-xs text-sand-400">{t("fNote")}</p>
            </div>
            <PanchangPanel i18n={i18n} />
          </div>
        </div>
      </section>
      <section className="section bg-sand-100" aria-labelledby="by-temple-heading">
        <div className="page-container">
          <AdSlot placement="festivalsMid" label={t("adLabel")} className="mb-12" />
          <SectionHeading id="by-temple-heading" kicker={t("festL")} title={t("festByT")} ornament="🪔" ornamentClassName="text-gold-500" lede={t("festByP")} />
          <FestivalsByTemple i18n={i18n} />
        </div>
      </section>
    </>
  );
}
