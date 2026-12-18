import { Compass } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import type { I18n } from "@/i18n/get-i18n";
import { googleDirectionsUrl, osmEmbedUrl } from "@/lib/geo";
import { SCHEDULE_EVENTS } from "../../data/schedule-events";
import type { KnownScheduleEvent, Temple } from "../../types";
import { getStatusLabels } from "../../utils/status-labels";
import { OpenStatus } from "../open-status";
import { DetailSection } from "./section";

interface SectionProps {
  temple: Temple;
  i18n: I18n;
}

export function TempleOverview({ temple, i18n: { pick, t } }: SectionProps) {
  return (
    <DetailSection id="overview" kicker={t("overview")}>
      <p className="my-5 border-l-[3px] border-gold-400 pl-5 font-display text-2xl leading-snug text-brand-700 sm:text-[28px] lang-indic:text-xl lang-indic:leading-relaxed sm:lang-indic:text-2xl">
        {pick(temple.description)}
      </p>
      <ul className="flex flex-wrap gap-2">
        {pick(temple.festivals).map((festival) => (
          <li key={festival} className="chip">
            🪔 {festival}
          </li>
        ))}
      </ul>
    </DetailSection>
  );
}

export function TempleTimings({ temple, i18n }: SectionProps) {
  const { pick, t } = i18n;
  return (
    <DetailSection id="timings" kicker={t("timings")}>
      <h2 className="heading-sub">{t("todaySched")}</h2>
      <OpenStatus variant="banner" openHours={temple.openHours} labels={getStatusLabels(i18n)} />
      <dl className="surface px-5 py-2 sm:px-7">
        {temple.schedule.map(({ event, time }) => (
          <div key={event} className="grid grid-cols-[12px_1fr_auto] items-center gap-4 border-b border-dashed border-sand-200 py-4 text-sm last:border-0 sm:text-[15px]">
            <span className="size-2.5 rounded-full bg-saffron-500 ring-4 ring-saffron-100" aria-hidden="true" />
            <dt>{event in SCHEDULE_EVENTS ? pick(SCHEDULE_EVENTS[event as KnownScheduleEvent]) : event}</dt>
            <dd className="text-right font-semibold text-brand-700 tabular-nums">{time}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-4 text-sm leading-relaxed text-sand-600">ⓘ {t("tNote")}</p>
    </DetailSection>
  );
}

export function TempleHistory({ temple, i18n: { pick, t } }: SectionProps) {
  return (
    <DetailSection id="history" kicker={t("history")}>
      <h2 className="heading-sub">{pick(temple.name)}</h2>
      <p className="prose-history">{pick(temple.history)}</p>
    </DetailSection>
  );
}

export function TempleLocation({ temple, i18n: { pick, t } }: SectionProps) {
  const name = pick(temple.name);
  const { lat, lng } = temple.coordinates;
  return (
    <DetailSection id="location" kicker={t("location")}>
      <h2 className="heading-sub mb-2">{t("location")}</h2>
      <p className="mb-5 text-sm text-sand-600">{t("mapP")}</p>
      <div className="relative h-72 overflow-hidden rounded-2xl border border-sand-200 bg-sand-100 shadow-card sm:h-96">
        <iframe className="size-full border-0" title={`${name} – map`} loading="lazy" src={osmEmbedUrl(temple.coordinates)} />
      </div>
      <div className="surface mt-3 flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0">
          <b className="font-semibold text-brand-900">{name}</b>
          <br />
          <small className="text-sand-600">
            📍 {pick(temple.location)} · {lat.toFixed(4)}, {lng.toFixed(4)}
          </small>
        </div>
        <a className={buttonClass()} href={googleDirectionsUrl(temple.coordinates)} target="_blank" rel="noopener noreferrer">
          <Compass className="size-4" aria-hidden="true" /> {t("directions")}
        </a>
      </div>
    </DetailSection>
  );
}
