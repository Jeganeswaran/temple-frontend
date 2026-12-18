import Form from "next/form";
import Link from "next/link";
import { ArrowRight, Search } from "lucide-react";
import { DiyaLamp, Mandala } from "@/components/icons";
import { LocalizedSlot } from "@/components/common/localized-slot";
import { routes } from "@/config/routes";
import { TempleGrid } from "@/features/temples/components/temple-grid";
import { getTemples } from "@/features/temples/services/temple-repository";
import type { TempleSummary } from "@/features/temples/types";
import { LOCALES } from "@/i18n/config";
import { getI18n, type I18n } from "@/i18n/get-i18n";
import type { DictionaryKey } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";

const SUGGESTED_COUNT = 3;

const QUICK_PATHS: ReadonlyArray<{ label: DictionaryKey; href: (l: Locale) => string }> = [
  { label: "home", href: routes.home },
  { label: "allTemples", href: (l) => routes.temples(l) },
  { label: "byDeity", href: routes.deities },
  { label: "byRegion", href: routes.regions },
  { label: "festCal", href: routes.festivals },
  { label: "submit", href: routes.submit },
];

/** "4 ◉ 4" — the zero is a lit diya inside a slowly turning mandala */
function NotFoundArt() {
  return (
    <div className="relative mx-auto flex items-center justify-center gap-2 font-display text-[9rem] leading-none font-bold text-gold-300 lining-nums select-none sm:gap-4 sm:text-[12rem] lg:text-[14rem]" aria-hidden="true">
      <span className="drop-shadow-[0_8px_30px_rgb(0_0_0/0.35)]">4</span>
      <span className="relative grid size-[7.5rem] place-items-center sm:size-[10rem] lg:size-[12rem]">
        <span className="absolute inset-0 rounded-full bg-radial from-saffron-500/45 via-saffron-500/10 to-transparent to-70%" />
        <Mandala className="absolute inset-0 size-full opacity-70 motion-safe:animate-[spin_90s_linear_infinite]" />
        <span className="absolute inset-[18%] rounded-full border border-gold-300/40 bg-brand-950/60 backdrop-blur-sm" />
        <span className="relative mt-2 scale-75 sm:scale-100">
          <DiyaLamp />
        </span>
      </span>
      <span className="drop-shadow-[0_8px_30px_rgb(0_0_0/0.35)]">4</span>
    </div>
  );
}

function NotFoundContent({ i18n, suggested }: { i18n: I18n; suggested: readonly TempleSummary[] }) {
  const { t, locale } = i18n;
  return (
    <>
      <title>{`${t("nfT")} – OurTemples`}</title>
      <header className="page-hero lg:flex lg:min-h-[78svh] lg:items-center">
        <Mandala className="page-hero-mandala" />
        <div className="page-container relative z-10 grid items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
          <div className="order-2 lg:order-1">
            <div className="kicker text-gold-300">{t("nfK")}</div>
            <h1 className="heading-section max-w-xl text-white">{t("nfT")}</h1>
            <p className="mt-4 max-w-lg text-base leading-relaxed text-sand-200 sm:text-lg">{t("nfP")}</p>

            <Form
              action={routes.temples(locale)}
              role="search"
              className="mt-8 flex max-w-lg items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-card focus-within:ring-4 focus-within:ring-gold-300/40"
            >
              <Search className="size-5 shrink-0 text-sand-600" strokeWidth={2} aria-hidden="true" />
              <label className="sr-only" htmlFor="nf-search">
                {t("search")}
              </label>
              <input id="nf-search" name="q" type="search" placeholder={t("tpSearchPh")} className="field h-11 flex-1 px-1 text-base" />
              <button type="submit" aria-label={t("search")} className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-full bg-brand-700 text-white transition-colors hover:bg-brand-800">
                <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden="true" />
              </button>
            </Form>

            <nav aria-label={t("nfQuick")} className="mt-8">
              <div className="text-xs font-semibold tracking-wider text-sand-300 uppercase">{t("nfQuick")}</div>
              <ul className="mt-3 flex flex-wrap gap-2">
                {QUICK_PATHS.map(({ label, href }) => (
                  <li key={label}>
                    <Link
                      href={href(locale)}
                      className="inline-flex items-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-sand-100 transition-colors hover:border-gold-300 hover:bg-gold-300/10 hover:text-gold-200"
                    >
                      {t(label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          <div className="order-1 lg:order-2">
            <NotFoundArt />
          </div>
        </div>
      </header>

      <section className="section bg-sand-100" aria-labelledby="nf-suggest-heading">
        <div className="page-container">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <h2 className="heading-bar" id="nf-suggest-heading">
              {t("nfSuggest")}
            </h2>
            <Link className="text-sm font-semibold text-brand-700 transition-colors hover:text-saffron-700" href={routes.temples(locale)}>
              {t("viewAll")} →
            </Link>
          </div>
          <TempleGrid temples={suggested} i18n={i18n} />
        </div>
      </section>
    </>
  );
}

/**
 * not-found receives no params. Rendering one variant per locale and letting the client pick by URL
 * keeps every route statically pre-rendered (reading request headers here would make them all dynamic).
 */
export default async function NotFound() {
  // The suggestions are a nicety: a 404 page must still render if the API is down
  const suggested = (await getTemples().catch(() => [])).slice(0, SUGGESTED_COUNT);
  const variants = Object.fromEntries(
    LOCALES.map((locale) => [locale, <NotFoundContent key={locale} i18n={getI18n(locale)} suggested={suggested} />]),
  );
  return <LocalizedSlot variants={variants} />;
}
