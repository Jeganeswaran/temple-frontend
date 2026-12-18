import Link from "next/link";
import { Search } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { MEGA_MENU, NAV_ITEMS, type MegaSection } from "@/config/navigation";
import { ANCHORS, anchor, routes } from "@/config/routes";
import { getNextFestival } from "@/features/festivals/services/festival-service";
import type { I18n } from "@/i18n/get-i18n";
import { cn } from "@/lib/cn";
import { formatCalendarDate } from "@/lib/time";
import { LanguageSwitcher } from "./language-switcher";
import { Logo } from "./logo";
import { MegaMenu } from "./mega-menu";
import { NavLink } from "./nav-link";
import { NavShell } from "./nav-shell";

function MegaPanel({ sections, i18n }: { sections: readonly MegaSection[]; i18n: I18n }) {
  const { t, locale } = i18n;
  return (
    <div className="w-[min(640px,calc(100vw-2rem))] overflow-hidden rounded-2xl border border-sand-200 bg-white p-3 text-left shadow-overlay">
      {sections.map((section, i) => (
        <div key={section.heading} className={cn(i > 0 && "mt-2 border-t border-sand-200 pt-3")}>
          <p className="px-2.5 pb-1 text-[11px] font-bold tracking-[0.14em] text-success-700 uppercase lang-indic:tracking-normal">
            {t(section.heading)}
            {section.subheading && <span className="ml-1.5 font-normal tracking-normal text-sand-600 normal-case">{t(section.subheading)}</span>}
          </p>
          <div className="grid gap-x-2 sm:grid-cols-2">
            {section.links.map(({ icon: Icon, title, description, href }) => (
              <Link key={title} href={href(locale)} className="group/ml flex gap-3 rounded-xl p-2.5 transition-colors hover:bg-sand-50 focus-visible:bg-sand-50">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-sand-100 text-brand-700 transition-colors group-hover/ml:bg-saffron-50 group-hover/ml:text-saffron-700">
                  <Icon className="size-[18px]" aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold text-brand-975 group-hover/ml:text-brand-700">{t(title)}</span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-sand-600">{t(description)}</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      ))}
      <NextFestivalTeaser i18n={i18n} />
    </div>
  );
}

async function NextFestivalTeaser({ i18n }: { i18n: I18n }) {
  const { t, pick, locale, intl } = i18n;
  // A teaser in the nav must never take the whole page down with it
  const next = await getNextFestival().catch(() => undefined);
  return (
    <div className="mt-2 rounded-xl bg-saffron-50 px-4 py-3 text-sm">
      {next ? (
        <Link className="flex items-center justify-between gap-3 text-brand-900" href={routes.temple(locale, next.templeId)}>
          <span>
            🔔 {t("mNext")}: <b className="font-semibold">{pick(next.name)}</b> · {formatCalendarDate(next.date, intl, { weekday: "short", day: "numeric", month: "short" })}
          </span>
          <span className="shrink-0 font-semibold text-brand-700">{t("explore")} →</span>
        </Link>
      ) : (
        <Link className="flex items-center justify-between gap-3 font-semibold text-brand-700" href={routes.festivals(locale)}>
          <span>🪔 {t("festCal")}</span>
          <span>→</span>
        </Link>
      )}
    </div>
  );
}

export function SiteHeader({ i18n }: { i18n: I18n }) {
  const { t, locale } = i18n;
  const addLabel = `＋ ${t("add")}`;

  const links = (
    <>
      {NAV_ITEMS.map((item) => {
        const link = (
          <NavLink href={item.href(locale)} match={item.match}>
            {t(item.label)}
          </NavLink>
        );
        return item.hasMegaMenu ? (
          <MegaMenu key={item.label} trigger={link} toggleLabel={t("mMenu")}>
            <MegaPanel sections={MEGA_MENU} i18n={i18n} />
          </MegaMenu>
        ) : (
          <li key={item.label}>{link}</li>
        );
      })}
      <li className="nav-mobile mt-2 border-t border-white/10 pt-4">
        <Link className={buttonClass({ className: "w-full" })} href={routes.submit(locale)}>
          {addLabel}
        </Link>
      </li>
    </>
  );

  const actions = (
    <>
      <Link
        href={anchor(routes.temples(locale), ANCHORS.search)}
        aria-label={t("searchNav")}
        className="nav-icon grid size-10 place-items-center rounded-lg text-white transition-colors hover:bg-white/10"
      >
        <Search className="size-5" strokeWidth={1.9} aria-hidden="true" />
      </Link>
      <LanguageSwitcher current={locale} label={t("language")} />
      <Link href={routes.submit(locale)} className={buttonClass({ className: "nav-cta hidden 2xl:inline-flex 2xl:lang-south:hidden" })}>
        {addLabel}
      </Link>
    </>
  );

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[200] focus:rounded-full focus:bg-gold-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-brand-950"
      >
        {t("skipToContent")}
      </a>
      <NavShell logo={<Logo href={routes.home(locale)} withMark />} links={links} actions={actions} menuLabel={t("menu")} navLabel={t("primaryNav")} />
    </>
  );
}
