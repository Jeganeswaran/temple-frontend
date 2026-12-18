import Link from "next/link";
import { routes } from "@/config/routes";
import type { I18n } from "@/i18n/get-i18n";
import { cn } from "@/lib/cn";
import { formatCalendarDate } from "@/lib/time";
import type { FestivalOccurrence } from "../services/festival-service";

function FestivalItem({ festival, i18n }: { festival: FestivalOccurrence; i18n: I18n }) {
  const { pick, t, locale, intl } = i18n;
  return (
    <li>
      <Link
        href={routes.temple(locale, festival.templeId)}
        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-gold-300/60 hover:bg-white/10 sm:gap-5 sm:px-6 sm:py-5"
      >
        <time dateTime={festival.date} className="w-16 shrink-0 rounded-xl bg-gold-300 py-2.5 text-center text-brand-950 sm:w-18">
          <b className="block font-display text-3xl leading-none font-bold lining-nums">{formatCalendarDate(festival.date, intl, { day: "numeric" })}</b>
          <small className="text-[11px] font-semibold">{formatCalendarDate(festival.date, intl, { month: "short" })}</small>
        </time>
        <div className="min-w-0 flex-1">
          <h3 className="font-display text-xl leading-snug font-semibold sm:text-2xl lang-south:text-lg">
            {pick(festival.name)}
            {festival.isPast && <span className="pill ml-1 bg-white/10 align-middle font-sans text-[11px] text-sand-300">{t("past")}</span>}
          </h3>
          <p className="mt-0.5 text-sm text-sand-300">{pick(festival.place)}</p>
        </div>
        <span className="hidden text-gold-300 transition-transform group-hover:translate-x-1 sm:block" aria-hidden="true">
          →
        </span>
      </Link>
    </li>
  );
}

/** Festival rows on the dark festival band */
export function FestivalList({ festivals, i18n, className }: { festivals: readonly FestivalOccurrence[]; i18n: I18n; className?: string }) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {festivals.map((f) => (
        <FestivalItem key={`${f.date}-${f.templeId}`} festival={f} i18n={i18n} />
      ))}
    </ul>
  );
}
