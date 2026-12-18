import Link from "next/link";
import { DiyaLamp, SunriseIcon } from "@/components/icons";
import { ANCHORS, routes } from "@/config/routes";
import type { I18n } from "@/i18n/get-i18n";
import { formatToday } from "@/lib/time";
import { getPanchang } from "../services/festival-service";

const TODAY_FORMAT: Intl.DateTimeFormatOptions = { weekday: "long", day: "numeric", month: "long", year: "numeric" };

/** Panchang panel on the dark festivals band */
export function PanchangPanel({ i18n }: { i18n: I18n }) {
  const { t, intl, locale } = i18n;
  return (
    <div id={ANCHORS.panchang} className="reveal scroll-mt-24 rounded-3xl border border-gold-200/20 bg-white/[.04] p-6 sm:p-8">
      <h2 className="font-display text-3xl font-semibold lang-indic:text-2xl">{t("panchang")}</h2>
      <div className="mt-1 text-sm text-gold-200">{formatToday(intl, TODAY_FORMAT)}</div>
      <div className="mt-3 mb-4 inline-flex rounded-full bg-white/10 px-2.5 py-0.5 text-[11px] tracking-wider text-sand-300 uppercase">{t("sample")}</div>
      <dl>
        {getPanchang(i18n).map((row) => (
          <div key={row.label} className="flex justify-between gap-3 border-b border-white/10 py-3 text-sm last:border-0">
            <dt className="text-sand-300">{row.label}</dt>
            <dd className="text-right font-medium tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
      <Link className="btn btn-primary mt-5 w-full" href={routes.today(locale)}>
        {t("pcFull")} →
      </Link>
      <div className="mt-6 flex justify-center">
        <DiyaLamp />
      </div>
    </div>
  );
}

/** Light panchang card in the home hero */
export function PanchangCard({ i18n }: { i18n: I18n }) {
  const { t, intl, locale } = i18n;
  return (
    <section id={ANCHORS.panchang} aria-labelledby="panchang-heading" className="reveal mt-6 scroll-mt-24 rounded-3xl border border-gold-200 bg-linear-to-br from-saffron-50 via-white to-gold-100/60 p-5 shadow-card sm:p-8">
      <div className="flex flex-wrap items-start gap-4">
        <SunriseIcon className="size-10 shrink-0 text-brand-700" />
        <div className="flex-1">
          <h2 id="panchang-heading" className="font-sans text-xl font-extrabold tracking-tight text-brand-975">
            {t("panchang")}
          </h2>
          <div className="mt-0.5 text-sm text-saffron-700">{formatToday(intl, TODAY_FORMAT)}</div>
        </div>
        <span className="pill bg-white text-sand-600 ring-1 ring-sand-200">{t("sample")}</span>
      </div>
      <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {getPanchang(i18n).map((row) => (
          <div key={row.label} className="rounded-xl border border-sand-200 bg-white/80 px-4 py-3">
            <dt className="text-xs font-semibold tracking-wider text-sand-600 uppercase lang-indic:tracking-normal">{row.label}</dt>
            <dd className="mt-1 font-semibold text-brand-900 tabular-nums">{row.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-sand-600">{t("fNote")}</p>
        <Link className="text-sm font-semibold text-brand-700 hover:text-saffron-700" href={routes.today(locale)}>
          {t("pcFull")} →
        </Link>
      </div>
    </section>
  );
}
