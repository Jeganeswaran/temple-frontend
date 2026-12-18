import Form from "next/form";
import { ArrowRight, Search } from "lucide-react";
import { Swash } from "@/components/icons";
import { FadeImage } from "@/components/ui/fade-image";
import { routes } from "@/config/routes";
import { PanchangCard } from "@/features/festivals/components/panchang";
import { getTemples } from "@/features/temples/services/temple-repository";
import { getTempleCover } from "@/features/temples/services/temple-photos";
import type { I18n } from "@/i18n/get-i18n";
import { HeroStats } from "./hero-stats";
import { NearYouPanel } from "./near-you-panel";
import { QuickLinkCards } from "./quick-link-cards";

const HERO_TEMPLE_ID = "brihadeeswarar";

export async function HomeHero({ i18n }: { i18n: I18n }) {
  const { t, locale } = i18n;
  const heroTemple = (await getTemples()).find((t) => t.id === HERO_TEMPLE_ID);
  const heroPhoto = heroTemple ? await getTempleCover(heroTemple) : null;

  return (
    <header className="relative overflow-hidden bg-linear-to-b from-white via-sand-50 to-saffron-50/70 pt-18">
      {/* Hero photo (right, desktop) over a soft sun glow */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[52%] lg:block" aria-hidden="true">
        <div className="absolute top-[10%] right-[18%] size-[420px] rounded-full bg-radial from-gold-200/70 via-saffron-300/25 to-transparent to-70%" />
        {heroPhoto && <FadeImage src={heroPhoto} alt="" sizes="52vw" preload className="hero-fade object-top duration-1000" />}
      </div>

      <div className="page-container relative z-10 pt-12 pb-10 sm:pt-16 lg:pt-20">
        <div className="reveal max-w-2xl">
          <p className="text-base font-semibold text-success-700 sm:text-lg">{t("hEye")}</p>
          <h1 className="mt-3 font-sans text-5xl font-extrabold tracking-[-0.035em] text-brand-975 sm:text-7xl lang-indic:text-4xl lang-indic:leading-snug sm:lang-indic:text-6xl">
            {t("hT1")}{" "}
            <span className="relative inline-block text-brand-700">
              {t("hT2")}
              <Swash className="absolute -bottom-3 left-[4%] h-3 w-[92%] text-gold-400" />
            </span>
          </h1>
          <p className="mt-8 text-lg font-semibold text-brand-975">{t("hSub")}</p>

          <Form
            action={routes.temples(locale)}
            role="search"
            className="mt-6 flex max-w-xl items-center gap-2 rounded-full border border-saffron-300 bg-white p-1.5 pl-5 shadow-card focus-within:ring-4 focus-within:ring-gold-300/40"
          >
            <Search className="size-5 shrink-0 text-sand-600" strokeWidth={2} aria-hidden="true" />
            <label className="sr-only" htmlFor="hero-search">
              {t("search")}
            </label>
            <input id="hero-search" name="q" type="search" placeholder={t("hPh")} className="field h-11 flex-1 px-1 text-base" />
            <button type="submit" aria-label={t("search")} className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-full bg-brand-700 text-white transition-colors hover:bg-brand-800">
              <ArrowRight className="size-5" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </Form>

          <HeroStats i18n={i18n} />
        </div>

        <QuickLinkCards i18n={i18n} />
        <NearYouPanel i18n={i18n} />
        <PanchangCard i18n={i18n} />
      </div>
    </header>
  );
}
