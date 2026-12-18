import type { Metadata } from "next";
import Link from "next/link";
import { CountUp } from "@/components/common/count-up";
import { CtaBanner } from "@/components/common/cta-banner";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { PageHero } from "@/components/layout/page-hero";
import { buttonClass } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { routes } from "@/config/routes";
import type { DictionaryKey } from "@/i18n/dictionaries/en";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

/** Community reach figures (editorial, not derived from the directory data) */
const STATS: ReadonlyArray<{ icon: string; value: number; suffix?: string; label: DictionaryKey }> = [
  { icon: "🛕", value: 12480, label: "sTemples" },
  { icon: "🗺️", value: 36, label: "sStates" },
  { icon: "🪔", value: 850, label: "sFest" },
  { icon: "🙏", value: 2, suffix: "M+", label: "sDev" },
];

const VALUES: ReadonlyArray<{ icon: string; title: DictionaryKey; body: DictionaryKey }> = [
  { icon: "📜", title: "v1T", body: "v1P" },
  { icon: "🗣️", title: "v2T", body: "v2P" },
  { icon: "🤝", title: "v3T", body: "v3P" },
  { icon: "🪷", title: "v4T", body: "v4P" },
];

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/about", title: t("aK"), description: t("aP") });
}

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);

  return (
    <>
      <PageHero
        breadcrumbs={<Breadcrumbs label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("about") }]} />}
        kicker={t("aK")}
        title={t("aT")}
        lede={t("aP")}
      />

      <section className="section">
        <div className="page-container grid gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="reveal">
            <div className="kicker">{t("missionT")}</div>
            <h2 className="heading-sub mt-3">{t("missionT")}</h2>
            <p className="prose-history">{t("missionP")}</p>
          </div>
          <div className="reveal">
            <div className="kicker">{t("storyT")}</div>
            <h2 className="heading-sub mt-3">{t("storyT")}</h2>
            <p className="text-base leading-8 text-sand-800 sm:text-[17px] sm:leading-9">{t("storyP")}</p>
          </div>
        </div>
      </section>

      <div className="relative z-10 pb-4">
        <div className="page-container">
          <div className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand-200 bg-sand-200 shadow-card lg:grid-cols-4">
            {STATS.map(({ icon, value, suffix, label }) => (
              <div key={label} className="bg-white px-4 py-6 text-center sm:py-7">
                <div className="mb-1 text-2xl" aria-hidden="true">
                  {icon}
                </div>
                <CountUp end={value} suffix={suffix} className="font-display text-4xl font-bold text-brand-700 lining-nums sm:text-5xl" />
                <div className="mt-1 text-sm text-sand-600">{t(label)}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <section className="section mt-16 bg-sand-100" aria-labelledby="values-heading">
        <div className="page-container">
          <SectionHeading id="values-heading" kicker={t("about")} title={t("valuesT")} ornament="✦" ornamentClassName="text-gold-500" />
          <div className="reveal grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon, title, body }) => (
              <div key={title} className="surface p-6">
                <div className="mb-4 grid size-12 place-items-center rounded-xl bg-saffron-50 text-2xl" aria-hidden="true">
                  {icon}
                </div>
                <h3 className="heading-card">{t(title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-sand-600">{t(body)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="page-container">
          <CtaBanner
            variant="compact"
            title={t("ctaT")}
            body={t("ctaP")}
            actions={
              <>
                <Link className={buttonClass({ size: "lg" })} href={routes.submit(locale)}>
                  ＋ {t("submit")}
                </Link>
                <Link className={buttonClass({ variant: "ghost", size: "lg" })} href={routes.contact(locale)}>
                  {t("contact")}
                </Link>
              </>
            }
          />
        </div>
      </section>
    </>
  );
}
