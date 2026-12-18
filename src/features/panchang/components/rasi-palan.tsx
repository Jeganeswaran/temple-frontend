"use client";

import { useSyncExternalStore } from "react";
import { interpolate } from "@/i18n/get-i18n";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";
import type { Panchang } from "@/lib/panchang";
import { RASHI_NAMES } from "../data/names";
import { GOCHARA, RASHI_GLYPHS, gocharaHouse, type Outlook } from "../data/rasi-palan";
import { formatClockOn } from "../format";
import type { PanchangLabels } from "../labels";

/* ------------------------------------------------- Remembered rasi (localStorage) */

const STORAGE_KEY = "ot_rasi";
const CHANGE_EVENT = "ot-rasi-change";

function subscribeRasi(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(CHANGE_EVENT, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(CHANGE_EVENT, onChange);
  };
}

function readRasi(): number | null {
  try {
    const value = Number(localStorage.getItem(STORAGE_KEY) ?? NaN);
    return Number.isInteger(value) && value >= 0 && value < 12 ? value : null;
  } catch {
    return null;
  }
}

function saveRasi(rasi: number) {
  try {
    localStorage.setItem(STORAGE_KEY, String(rasi));
  } catch {
    /* private mode — the choice just won't persist */
  }
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

const noRasi = () => null;

/* --------------------------------------------------------------- Display */

const OUTLOOK_STYLES: Readonly<Record<Outlook, { badge: string; dot: string }>> = {
  good: { badge: "bg-success-50 text-success-700 ring-success-700/20", dot: "bg-success-700" },
  mixed: { badge: "bg-gold-100 text-gold-600 ring-gold-400/40", dot: "bg-gold-400" },
  care: { badge: "bg-danger-50 text-danger-700 ring-danger-400/30", dot: "bg-danger-500" },
};

function outlookLabel(outlook: Outlook, house: number, labels: PanchangLabels) {
  if (house === 8) return labels.pcChandrashtama;
  return outlook === "good" ? labels.pcGoodDay : outlook === "mixed" ? labels.pcMixedDay : labels.pcCareDay;
}

function OutlookBadge({ house, labels }: { house: number; labels: PanchangLabels }) {
  const { outlook } = GOCHARA[house - 1]!;
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1", OUTLOOK_STYLES[outlook].badge)}>
      <span className={cn("size-1.5 rounded-full", OUTLOOK_STYLES[outlook].dot)} aria-hidden />
      {outlookLabel(outlook, house, labels)}
    </span>
  );
}

interface RasiPalanProps {
  panchang: Panchang;
  locale: Locale;
  intl: string;
  labels: PanchangLabels;
  timeZone: string;
}

/** Daily outlook for all twelve moon signs, with the reader's own rasi remembered and featured */
export function RasiPalan({ panchang: p, locale, intl, labels, timeZone }: RasiPalanProps) {
  const mine = useSyncExternalStore(subscribeRasi, readRasi, noRasi);
  const names = RASHI_NAMES[locale];

  /** The Moon's signs over the day, as [house, from-time] for the given rasi */
  const transits = (rasi: number) =>
    p.moonRashis.map((period, i) => ({
      moonSign: period.index,
      house: gocharaHouse(period.index, rasi),
      from: i === 0 ? null : formatClockOn(period.start, timeZone, p.date, intl),
    }));

  return (
    <section aria-labelledby="pc-rasi" className="surface overflow-hidden">
      <div className="border-b border-sand-200 bg-linear-to-r from-saffron-50 via-white to-gold-100/50 p-5 sm:p-7">
        <h3 id="pc-rasi" className="font-sans text-lg font-extrabold tracking-tight text-brand-975">
          {labels.pcRasiT}
        </h3>
        <p className="mt-1 max-w-2xl text-sm text-sand-600">{labels.pcRasiP}</p>

        {mine === null ? (
          <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-800 ring-1 ring-gold-300">
            ↓ {labels.pcRasiPick}
          </p>
        ) : (
          <div className="mt-5 flex flex-col gap-4 rounded-2xl bg-brand-900 p-5 text-white sm:flex-row sm:items-start sm:p-6" aria-live="polite">
            <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white/10 text-4xl text-gold-200 ring-1 ring-gold-200/30" aria-hidden>
              {RASHI_GLYPHS[mine]}
            </span>
            <div className="min-w-0 flex-1 space-y-4">
              {transits(mine).map((t) => (
                <div key={t.moonSign}>
                  <div className="flex flex-wrap items-center gap-2">
                    {t.from === null ? (
                      <>
                        <span className="text-xs font-semibold tracking-wider text-gold-300 uppercase lang-indic:tracking-normal">{labels.pcRasiYours}</span>
                        <span className="font-display text-2xl font-semibold">{names[mine]}</span>
                      </>
                    ) : (
                      <span className="text-sm font-semibold text-gold-200">{interpolate(labels.pcFromTime, { time: t.from })}</span>
                    )}
                    <OutlookBadge house={t.house} labels={labels} />
                  </div>
                  <p className="mt-1 text-xs text-sand-300">{interpolate(labels.pcMoonHouse, { rashi: names[t.moonSign]!, n: t.house })}</p>
                  <p className="mt-2 leading-relaxed text-sand-100">{GOCHARA[t.house - 1]!.text[locale]}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="p-5 sm:p-7">
        <p id="pc-rasi-pick" className="mb-3 text-xs font-semibold text-sand-600">
          {labels.pcRasiPick}
        </p>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-labelledby="pc-rasi-pick">
          {names.map((name, rasi) => {
            const [first, ...later] = transits(rasi);
            const selected = rasi === mine;
            return (
              <li key={rasi}>
                <button
                  type="button"
                  aria-pressed={selected}
                  onClick={() => saveRasi(rasi)}
                  className={cn(
                    "flex h-full w-full cursor-pointer gap-3 rounded-2xl border p-4 text-left transition duration-200 ease-soft",
                    selected ? "border-brand-700 bg-brand-50 ring-2 ring-brand-700/20" : "border-sand-200 bg-white hover:border-gold-300 hover:bg-sand-50",
                  )}
                >
                  <span
                    className={cn("grid size-10 shrink-0 place-items-center rounded-xl text-xl", selected ? "bg-brand-700 text-gold-200" : "bg-saffron-50 text-saffron-700")}
                    aria-hidden
                  >
                    {RASHI_GLYPHS[rasi]}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <span className="font-bold text-brand-975">{name}</span>
                      <OutlookBadge house={first!.house} labels={labels} />
                    </span>
                    <span className="mt-1.5 line-clamp-2 block text-[13px] leading-snug text-sand-600">{GOCHARA[first!.house - 1]!.text[locale]}</span>
                    {later.map((t) => (
                      <span key={t.moonSign} className="mt-1.5 flex items-center gap-1.5 text-xs text-sand-600">
                        {interpolate(labels.pcFromTime, { time: t.from ?? "" })}
                        <span className={cn("size-1.5 rounded-full", OUTLOOK_STYLES[GOCHARA[t.house - 1]!.outlook].dot)} aria-hidden />
                        {outlookLabel(GOCHARA[t.house - 1]!.outlook, t.house, labels)}
                      </span>
                    ))}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-xs text-sand-500">{labels.pcRasiNote}</p>
      </div>
    </section>
  );
}
