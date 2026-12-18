import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { routes } from "@/config/routes";
import { getFestivals } from "@/features/festivals/services/festival-service";
import { PanchangDashboard } from "@/features/panchang/components/panchang-dashboard";
import { panchangLabels } from "@/features/panchang/labels";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";
import { istToday } from "@/lib/time";

// Hourly: the server-rendered "today" must roll over with the date (segment config must be a literal)
export const revalidate = 3600;

export async function generateMetadata({ params }: PageProps<"/[lang]/today">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/today", title: t("panchang"), description: t("pcP") });
}

export default async function TodayPage({ params }: PageProps<"/[lang]/today">) {
  const locale = resolveLocale((await params).lang);
  const { t, pick, intl } = getI18n(locale);
  const festivals = await getFestivals();

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("panchang") }]} />}
        kicker={t("pcK")}
        title={t("panchang")}
        lede={t("pcP")}
      />
      <section className="bg-sand-50 pt-8 pb-20 sm:pt-10 lg:pb-28" aria-label={t("panchang")}>
        <div className="page-container">
          <PanchangDashboard
            locale={locale}
            intl={intl}
            labels={panchangLabels(t)}
            initialDate={istToday()}
            festivals={festivals.map((f) => ({ date: f.date, name: pick(f.name) }))}
          />
          <p className="mt-6 text-xs text-sand-600">{t("fNote")}</p>
          <AdSlot placement="panchangEnd" label={t("adLabel")} className="mt-10" />
        </div>
      </section>
    </>
  );
}
