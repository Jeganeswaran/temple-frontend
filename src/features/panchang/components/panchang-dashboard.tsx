"use client";

import { ChevronLeft, ChevronRight, Info, LocateFixed, MapPin, Moon, Orbit, Sparkles, Star, Sunrise, Sunset } from "lucide-react";
import { useMemo, useState, useSyncExternalStore, type ComponentType } from "react";
import { interpolate } from "@/i18n/get-i18n";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";
import { addDays, computePanchang, dateInZone, observancesOf, type Location, type Panchang, type Period } from "@/lib/panchang";
import { ONE_MINUTE_MS, currentMinuteBucket } from "@/lib/time";
import { CITIES, DEFAULT_CITY } from "../data/cities";
import { AYANA_NAMES, MASA_NAMES, OBSERVANCE_NAMES, PAKSHA_NAMES, RASHI_NAMES, RITU_NAMES, SAMVATSARA_NAMES } from "../data/names";
import { elementName, formatClock, formatClockOn, formatDay, formatDuration, formatRange, progressOf, tithiName, type Element } from "../format";
import type { PanchangLabels } from "../labels";
import { DayTimeline, KALAM_STYLES } from "./day-timeline";
import { MoonPhase } from "./moon-phase";
import { RasiPalan } from "./rasi-palan";
import { SunArc } from "./sun-arc";

export interface FestivalOnDate {
  date: string;
  name: string;
}

interface PanchangDashboardProps {
  locale: Locale;
  intl: string;
  labels: PanchangLabels;
  /** Today in IST when the page was rendered — the server snapshot for "today" */
  initialDate: string;
  festivals: readonly FestivalOnDate[];
}

const HERE = "here";
const UPCOMING_DAYS = 7;

/* ------------------------------------------------------------ Clock stores */

function subscribeClock(onTick: () => void) {
  const id = setInterval(onTick, ONE_MINUTE_MS / 4);
  return () => clearInterval(id);
}
const serverNull = () => null;

/** Current minute as an epoch ms, or null during SSR / hydration */
function useNow(): number | null {
  const bucket = useSyncExternalStore(subscribeClock, currentMinuteBucket, serverNull);
  return bucket === null ? null : bucket * ONE_MINUTE_MS;
}

/** Today's date in `timeZone`; the server (and hydration) use the render-time date */
function useToday(timeZone: string, initialDate: string): string {
  return useSyncExternalStore(
    subscribeClock,
    () => dateInZone(timeZone),
    () => initialDate,
  );
}

/* --------------------------------------------------------------- Dashboard */

export function PanchangDashboard({ locale, intl, labels, initialDate, festivals }: PanchangDashboardProps) {
  const [cityId, setCityId] = useState(DEFAULT_CITY.id);
  const [here, setHere] = useState<Location | null>(null);
  const [geo, setGeo] = useState<"idle" | "locating" | "error">("idle");
  /** null = follow today */
  const [selected, setSelected] = useState<string | null>(null);

  const city = CITIES.find((c) => c.id === cityId);
  const location: Location = (cityId === HERE && here) || city || DEFAULT_CITY;
  const placeName = cityId === HERE && here ? `${labels.pcMyLoc} (${here.lat.toFixed(2)}°, ${here.lng.toFixed(2)}°)` : (city ?? DEFAULT_CITY).name[locale];
  const { timeZone } = location;

  const today = useToday(timeZone, initialDate);
  const now = useNow();
  const date = selected ?? today;
  const isToday = date === today;
  const liveNow = isToday ? now : null;

  const panchang = useMemo(() => computePanchang(date, location), [date, location]);
  const upcoming = useMemo(
    () => Array.from({ length: UPCOMING_DAYS }, (_, i) => computePanchang(addDays(date, i + 1), location)),
    [date, location],
  );

  const festivalsOn = (day: string) => festivals.filter((f) => f.date === day).map((f) => f.name);
  const specialToday = [...observancesOf(panchang).map((o) => OBSERVANCE_NAMES[o][locale]), ...festivalsOn(date)];

  const locate = () => {
    if (!("geolocation" in navigator)) return setGeo("error");
    setGeo("locating");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setHere({ lat: coords.latitude, lng: coords.longitude, timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone });
        setCityId(HERE);
        setGeo("idle");
      },
      () => setGeo("error"),
      { timeout: 10_000, maximumAge: 600_000 },
    );
  };

  const go = (days: number) => setSelected(addDays(date, days));

  return (
    <div className="space-y-5">
      {/* ---------- Controls ---------- */}
      <div className="surface flex flex-col gap-5 p-5 sm:p-6 lg:flex-row lg:items-end lg:justify-between">
        <div aria-live="polite">
          <p className="kicker">{placeName}</p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold text-brand-900 lang-indic:text-2xl sm:text-4xl">
            {formatDay(date, intl, { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </h2>
          <p className="mt-1 text-sm text-sand-600">
            {now !== null && (
              <>
                {labels.pcLocalTime} <b className="font-semibold text-brand-900 tabular-nums">{formatClock(now, timeZone)}</b> ·{" "}
              </>
            )}
            {timeZone.replace(/_/g, " ")}
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-end lg:justify-end">
          <div>
            <label htmlFor="pc-date" className="mb-1.5 block text-xs font-semibold text-sand-600">
              {labels.pcDate}
            </label>
            <div className="flex items-center gap-1.5">
              <IconButton label={labels.pcPrev} onClick={() => go(-1)}>
                <ChevronLeft className="size-4" />
              </IconButton>
              <input
                id="pc-date"
                type="date"
                className="input h-11 w-auto py-0 tabular-nums"
                value={date}
                onChange={(e) => e.target.value && setSelected(e.target.value)}
              />
              <IconButton label={labels.pcNext} onClick={() => go(1)}>
                <ChevronRight className="size-4" />
              </IconButton>
              <button type="button" className={cn("btn h-11", isToday ? "btn-outline opacity-60" : "btn-accent")} onClick={() => setSelected(null)} disabled={isToday}>
                {labels.pcToday}
              </button>
            </div>
          </div>

          <div>
            <label htmlFor="pc-city" className="mb-1.5 flex items-center gap-1 text-xs font-semibold text-sand-600">
              <MapPin className="size-3.5" aria-hidden /> {labels.pcLoc}
            </label>
            <div className="flex items-center gap-1.5">
              <select id="pc-city" className="input h-11 w-full py-0 sm:w-52" value={cityId} onChange={(e) => setCityId(e.target.value)}>
                {here && <option value={HERE}>{labels.pcMyLoc}</option>}
                {(["india", "world"] as const).map((group) => (
                  <optgroup key={group} label={group === "india" ? labels.pcIndia : labels.pcWorld}>
                    {CITIES.filter((c) => c.group === group).map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name[locale]}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
              <button type="button" className="btn btn-outline h-11 px-3.5" onClick={locate} disabled={geo === "locating"} title={labels.useLoc}>
                <LocateFixed className={cn("size-4", geo === "locating" && "animate-spin")} aria-hidden />
                <span className="sr-only sm:not-sr-only">{geo === "locating" ? labels.pcLocating : labels.useLoc}</span>
              </button>
            </div>
          </div>
        </div>
        {geo === "error" && (
          <p role="alert" className="text-sm text-danger-700 lg:basis-full">
            {labels.pcLocErr}
          </p>
        )}
      </div>

      {/* ---------- Year / month context ---------- */}
      <ContextRibbon panchang={panchang} locale={locale} labels={labels} intl={intl} />

      {specialToday.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-gold-300 bg-gold-100 px-5 py-3 text-brand-900">
          <Sparkles className="size-4 text-saffron-700" aria-hidden />
          {specialToday.map((name) => (
            <span key={name} className="font-semibold">
              {name}
            </span>
          ))}
        </div>
      )}

      {/* ---------- Tithi + Sun ---------- */}
      <div className="grid gap-5 lg:grid-cols-12">
        <TithiCard panchang={panchang} locale={locale} intl={intl} labels={labels} timeZone={timeZone} now={liveNow} />
        <SunCard panchang={panchang} labels={labels} timeZone={timeZone} now={liveNow} locale={locale} />
      </div>

      {/* ---------- Other limbs ---------- */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <ElementCard icon={Star} label={labels.nak} kind="nakshatra" periods={panchang.nakshatras} {...{ locale, intl, labels, timeZone, now: liveNow, day: date }} />
        <ElementCard icon={Orbit} label={labels.pcYoga} kind="yoga" periods={panchang.yogas} {...{ locale, intl, labels, timeZone, now: liveNow, day: date }} />
        <ElementCard icon={Sparkles} label={labels.pcKarana} kind="karana" periods={panchang.karanas} {...{ locale, intl, labels, timeZone, now: liveNow, day: date }} />
        <div className="surface flex gap-3.5 p-5">
          <CardIcon icon={Moon} />
          <dl className="grid min-w-0 flex-1 gap-3">
            <div>
              <dt className="text-xs font-semibold text-sand-600">{labels.pcMoonSign}</dt>
              <dd className="mt-0.5 text-lg font-bold text-brand-975">{RASHI_NAMES[locale][panchang.moonRashi]}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-sand-600">{labels.pcSunSign}</dt>
              <dd className="mt-0.5 text-lg font-bold text-brand-975">{RASHI_NAMES[locale][panchang.sunRashi]}</dd>
            </div>
          </dl>
        </div>
      </div>

      {/* ---------- Kalams ---------- */}
      <section aria-labelledby="pc-dayline" className="surface p-5 sm:p-7">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="pc-dayline" className="font-sans text-lg font-extrabold tracking-tight text-brand-975">
            {labels.pcDayline}
          </h3>
          <p className="text-sm text-sand-600">{labels.pcDaylineP}</p>
        </div>
        <div className="mt-4">
          <DayTimeline panchang={panchang} timeZone={timeZone} now={liveNow} labels={labels} />
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          <TimesList
            title={labels.pcAvoid}
            tone="avoid"
            now={liveNow}
            timeZone={timeZone}
            labels={labels}
            items={[
              { key: "rahu", label: labels.rahu, range: panchang.rahuKalam },
              { key: "yama", label: labels.pcYama, range: panchang.yamagandam },
              { key: "gulika", label: labels.pcGulika, range: panchang.gulikaKalam },
            ]}
          />
          <TimesList
            title={labels.pcGood}
            tone="good"
            now={liveNow}
            timeZone={timeZone}
            labels={labels}
            items={[
              { key: "brahma", label: labels.pcBrahma, range: panchang.brahmaMuhurta },
              { key: "abhijit", label: labels.abhijit, range: panchang.abhijit, note: panchang.weekday === 3 ? labels.pcNoAbhijit : undefined },
            ]}
          />
        </div>
      </section>

      {/* ---------- Rasi palan ---------- */}
      <RasiPalan panchang={panchang} locale={locale} intl={intl} labels={labels} timeZone={timeZone} />

      {/* ---------- Coming up ---------- */}
      <section aria-labelledby="pc-upcoming">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <h3 id="pc-upcoming" className="font-sans text-lg font-extrabold tracking-tight text-brand-975">
            {labels.pcUpcoming}
          </h3>
          <p className="text-sm text-sand-600">{labels.pcUpcomingP}</p>
        </div>
        <ol className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
          {upcoming.map((day) => (
            <li key={day.date}>
              <UpcomingDay day={day} locale={locale} intl={intl} festivals={festivalsOn(day.date)} isToday={day.date === today} onSelect={() => setSelected(day.date)} />
            </li>
          ))}
        </ol>
      </section>

      {/* ---------- Method ---------- */}
      <details className="group rounded-2xl border border-sand-200 bg-white/60 px-5 py-4 text-sm">
        <summary className="flex cursor-pointer list-none items-center gap-2 font-semibold text-brand-800 [&::-webkit-details-marker]:hidden">
          <Info className="size-4 text-saffron-700" aria-hidden /> {labels.pcMethod}
          <ChevronRight className="ml-auto size-4 transition-transform group-open:rotate-90" aria-hidden />
        </summary>
        <p className="mt-3 max-w-3xl leading-relaxed text-sand-700">{labels.pcMethodP}</p>
      </details>
    </div>
  );
}

/* --------------------------------------------------------------- Pieces */

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl border border-sand-300 bg-white text-brand-800 transition-colors hover:border-brand-700 hover:bg-brand-50"
    >
      {children}
    </button>
  );
}

function CardIcon({ icon: Icon }: { icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }> }) {
  return (
    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-50 text-saffron-700 ring-1 ring-saffron-100">
      <Icon className="size-5" aria-hidden />
    </span>
  );
}

function ContextRibbon({ panchang: p, locale, labels, intl }: { panchang: Panchang; locale: Locale; labels: PanchangLabels; intl: string }) {
  const masa = MASA_NAMES[locale][p.masa]!;
  const items = [
    { label: labels.pcSamvat, value: `${SAMVATSARA_NAMES[locale][p.samvatsara]} · ${interpolate(labels.pcShaka, { year: p.shakaYear })}` },
    { label: labels.pcAyana, value: AYANA_NAMES[locale][p.ayana] },
    { label: labels.pcRitu, value: RITU_NAMES[locale][p.ritu] },
    { label: labels.pcMasa, value: p.adhikaMasa ? interpolate(labels.pcAdhika, { name: masa }) : masa },
    { label: labels.tithi, value: PAKSHA_NAMES[locale][p.paksha] },
    { label: labels.pcVaara, value: formatDay(p.date, intl, { weekday: "long" }) },
  ];
  return (
    <dl className="flex gap-2 overflow-x-auto pb-1 scrollbar-thin sm:flex-wrap sm:overflow-visible">
      {items.map((item) => (
        <div key={item.label} className="flex shrink-0 items-baseline gap-1.5 rounded-full border border-gold-200 bg-white px-3.5 py-1.5 text-sm">
          <dt className="text-sand-600">{item.label}</dt>
          <dd className="font-semibold text-brand-900">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

function ProgressBar({ value, className }: { value: number | null; className?: string }) {
  if (value === null) return null;
  return (
    <div className={cn("h-1.5 overflow-hidden rounded-full", className)} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(value * 100)}>
      <div className="h-full rounded-full bg-current" style={{ width: `${(value * 100).toFixed(1)}%` }} />
    </div>
  );
}

interface ElementProps {
  locale: Locale;
  intl: string;
  labels: PanchangLabels;
  timeZone: string;
  now: number | null;
  /** The viewed date, so end times on another day get a weekday */
  day: string;
}

/** "until 4:11 PM · then Revati until 3:59 PM, Sat" */
function Succession({ kind, periods, locale, intl, labels, timeZone, day, className }: ElementProps & { kind: Element; periods: Period[]; className?: string }) {
  return (
    <ul className={cn("space-y-0.5 text-[13px]", className)}>
      <li>{interpolate(labels.pcUntil, { time: formatClockOn(periods[0]!.end, timeZone, day, intl) })}</li>
      {periods.slice(1).map((next) => (
        <li key={next.start} className="opacity-80">
          {interpolate(labels.pcThen, { name: elementName(kind, next.index, locale) })} · {interpolate(labels.pcUntil, { time: formatClockOn(next.end, timeZone, day, intl) })}
        </li>
      ))}
    </ul>
  );
}

function ElementCard({ icon, label, kind, periods, ...rest }: ElementProps & { icon: ComponentType<{ className?: string }>; label: string; kind: Element; periods: Period[] }) {
  return (
    <div className="surface flex gap-3.5 p-5">
      <CardIcon icon={icon} />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-sand-600">{label}</p>
        <p className="mt-0.5 text-lg leading-snug font-bold text-brand-975">{elementName(kind, periods[0]!.index, rest.locale)}</p>
        <Succession kind={kind} periods={periods} {...rest} className="mt-1 text-sand-600" />
        <ProgressBar value={progressOf(periods[0]!, rest.now)} className="mt-3 bg-sand-100 text-saffron-500" />
      </div>
    </div>
  );
}

function TithiCard({ panchang: p, locale, intl, labels, timeZone, now }: Omit<ElementProps, "day"> & { panchang: Panchang }) {
  const current = p.tithis[0]!;
  return (
    <section
      aria-label={labels.tithi}
      className="relative overflow-hidden rounded-3xl bg-brand-900 p-6 text-white shadow-card sm:p-7 lg:col-span-5"
      style={{ backgroundImage: "radial-gradient(circle at 85% 0%, rgb(242 140 40 / 0.35), transparent 60%)" }}
    >
      <div className="flex items-start gap-5">
        <MoonPhase illumination={p.moonIllumination} waxing={p.waxing} className="size-24 shrink-0 sm:size-28" />
        <div className="min-w-0">
          <p className="kicker text-gold-300">{labels.tithi}</p>
          <p className="mt-2 font-display text-4xl leading-tight font-semibold text-balance lang-indic:text-3xl">{tithiName(current.index, locale)}</p>
          <p className="mt-2 text-sm text-sand-200">
            {interpolate(labels.pcLit, { pct: Math.round(p.moonIllumination * 100) })} · {p.waxing ? labels.pcWaxing : labels.pcWaning}
          </p>
        </div>
      </div>
      <div className="mt-6 border-t border-white/15 pt-4 text-sand-100">
        <Succession kind="tithi" periods={p.tithis} locale={locale} intl={intl} labels={labels} timeZone={timeZone} now={now} day={p.date} className="text-sm" />
        <ProgressBar value={progressOf(current, now)} className="mt-3 bg-white/10 text-gold-300" />
      </div>
    </section>
  );
}

function SunCard({ panchang: p, labels, timeZone, now, locale }: { panchang: Panchang; labels: PanchangLabels; timeZone: string; now: number | null; locale: Locale }) {
  const progress = now !== null && now >= p.sunrise && now <= p.sunset ? (now - p.sunrise) / (p.sunset - p.sunrise) : null;
  return (
    <section aria-label={`${labels.sunrise} / ${labels.sunset}`} className="surface flex flex-col p-6 sm:p-7 lg:col-span-7">
      <div className="mx-auto w-full max-w-md">
        <SunArc progress={progress} label={`${labels.sunrise} ${formatClock(p.sunrise, timeZone)}, ${labels.sunset} ${formatClock(p.sunset, timeZone)}`} />
      </div>
      <div className="mt-2 grid grid-cols-3 items-end gap-3">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold text-sand-600">
            <Sunrise className="size-4 text-saffron-600" aria-hidden /> {labels.sunrise}
          </p>
          <p className="mt-1 text-xl font-bold text-brand-975 tabular-nums sm:text-2xl">{formatClock(p.sunrise, timeZone)}</p>
        </div>
        <div className="text-center">
          <p className="text-xs font-semibold text-sand-600">{labels.pcDayLen}</p>
          <p className="mt-1 font-semibold text-brand-900 tabular-nums">{formatDuration(p.sunset - p.sunrise, labels)}</p>
          <p className="text-xs text-sand-500">
            {labels.pcSunSign}: {RASHI_NAMES[locale][p.sunRashi]}
          </p>
        </div>
        <div className="text-right">
          <p className="flex items-center justify-end gap-1.5 text-xs font-semibold text-sand-600">
            {labels.sunset} <Sunset className="size-4 text-brand-700" aria-hidden />
          </p>
          <p className="mt-1 text-xl font-bold text-brand-975 tabular-nums sm:text-2xl">{formatClock(p.sunset, timeZone)}</p>
        </div>
      </div>
    </section>
  );
}

interface TimeItem {
  key: keyof typeof KALAM_STYLES;
  label: string;
  range: { start: number; end: number };
  note?: string;
}

function TimesList({ title, tone, items, now, timeZone, labels }: { title: string; tone: "avoid" | "good"; items: TimeItem[]; now: number | null; timeZone: string; labels: PanchangLabels }) {
  return (
    <div className={cn("rounded-2xl p-4 ring-1", tone === "avoid" ? "bg-danger-50/60 ring-danger-400/25" : "bg-success-50/70 ring-success-700/15")}>
      <h4 className={cn("font-sans text-sm font-bold", tone === "avoid" ? "text-danger-700" : "text-success-700")}>{title}</h4>
      <ul className="mt-2 divide-y divide-black/5">
        {items.map((item) => {
          const active = now !== null && now >= item.range.start && now < item.range.end;
          return (
            <li key={item.key} className="flex items-center gap-3 py-2.5">
              <span className={cn("size-2.5 shrink-0 rounded-full", KALAM_STYLES[item.key].dot)} aria-hidden />
              <span className="min-w-0 flex-1">
                <span className={cn("block text-[15px] font-semibold text-brand-975", item.note && "text-sand-600")}>{item.label}</span>
                {item.note && <span className="block text-xs text-sand-600">{item.note}</span>}
              </span>
              {active && <span className="pill bg-brand-900 text-white">{labels.pcNow}</span>}
              <span className="text-sm font-semibold whitespace-nowrap text-brand-900 tabular-nums">{formatRange(item.range.start, item.range.end, timeZone)}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function UpcomingDay({ day, locale, intl, festivals, isToday, onSelect }: { day: Panchang; locale: Locale; intl: string; festivals: string[]; isToday: boolean; onSelect: () => void }) {
  const observances = observancesOf(day);
  const special = observances.length > 0 || festivals.length > 0;
  return (
    <button
      type="button"
      onClick={onSelect}
      className={cn(
        "flex h-full w-full cursor-pointer flex-col rounded-2xl border p-3.5 text-left transition duration-200 ease-soft hover:-translate-y-0.5 hover:shadow-card-hover",
        special ? "border-gold-300 bg-linear-to-b from-gold-100 to-white" : "border-sand-200 bg-white",
      )}
    >
      <span className="flex items-baseline justify-between gap-2 text-xs font-semibold text-sand-600 uppercase lang-indic:normal-case">
        {formatDay(day.date, intl, { weekday: "short" })}
        {isToday && <span className="h-1.5 w-1.5 rounded-full bg-saffron-500" aria-hidden />}
      </span>
      <span className="mt-0.5 flex items-baseline gap-1.5">
        <span className="font-display text-3xl leading-none font-semibold text-brand-900">{formatDay(day.date, intl, { day: "numeric" })}</span>
        <span className="text-xs text-sand-600">{formatDay(day.date, intl, { month: "short" })}</span>
      </span>
      <span className="mt-2 text-[13px] leading-snug font-semibold text-brand-975">{tithiName(day.tithis[0]!.index, locale)}</span>
      <span className="text-xs text-sand-600">{elementName("nakshatra", day.nakshatras[0]!.index, locale)}</span>
      {special && (
        <span className="mt-2 flex flex-wrap gap-1">
          {[...observances.map((o) => OBSERVANCE_NAMES[o][locale]), ...festivals].map((name) => (
            <span key={name} className="rounded-full bg-saffron-700 px-2 py-0.5 text-[11px] font-semibold text-white">
              {name}
            </span>
          ))}
        </span>
      )}
    </button>
  );
}
