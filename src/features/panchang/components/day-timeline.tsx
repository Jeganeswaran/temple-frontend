import type { Panchang, TimeRange } from "@/lib/panchang";
import { cn } from "@/lib/cn";
import { formatClock } from "../format";
import type { PanchangLabels } from "../labels";

export const KALAM_STYLES = {
  rahu: { bar: "bg-danger-500 text-white", dot: "bg-danger-500" },
  yama: { bar: "bg-saffron-600 text-white", dot: "bg-saffron-600" },
  gulika: { bar: "bg-gold-400 text-brand-975", dot: "bg-gold-400" },
  abhijit: { bar: "bg-success-700", dot: "bg-success-700" },
  brahma: { bar: "bg-brand-700", dot: "bg-brand-700" },
} as const;

interface DayTimelineProps {
  panchang: Panchang;
  timeZone: string;
  now: number | null;
  labels: PanchangLabels;
}

/** Sunrise → sunset as eight equal kalams, with the inauspicious ones coloured and Abhijit on its own lane */
export function DayTimeline({ panchang: p, timeZone, now, labels }: DayTimelineProps) {
  const day = p.sunset - p.sunrise;
  const pct = (ms: number) => `${(((ms - p.sunrise) / day) * 100).toFixed(3)}%`;
  const kalams: Array<{ range: TimeRange; key: "rahu" | "yama" | "gulika"; label: string }> = [
    { range: p.rahuKalam, key: "rahu", label: labels.rahu },
    { range: p.yamagandam, key: "yama", label: labels.pcYama },
    { range: p.gulikaKalam, key: "gulika", label: labels.pcGulika },
  ];
  const parts = Array.from({ length: 8 }, (_, i) => {
    const start = p.sunrise + (i * day) / 8;
    return kalams.find((k) => Math.abs(k.range.start - start) < 60_000) ?? null;
  });
  const showNow = now !== null && now >= p.sunrise && now <= p.sunset;
  const wednesday = p.weekday === 3;

  return (
    <div className="relative pt-7">
      {showNow && (
        <div className="pointer-events-none absolute top-0 bottom-6 z-10 -translate-x-1/2" style={{ left: pct(now) }}>
          <span className="block rounded-full bg-brand-900 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white shadow-sm">{labels.pcNow}</span>
          <span className="mx-auto block h-[calc(100%-1.25rem)] w-0.5 bg-brand-900" />
        </div>
      )}

      <div className="flex h-12 overflow-hidden rounded-xl ring-1 ring-sand-200">
        {parts.map((kalam, i) => (
          <div
            key={i}
            className={cn(
              "flex min-w-0 flex-1 items-center justify-center border-r border-white/70 px-1 last:border-0",
              kalam ? KALAM_STYLES[kalam.key].bar : i % 2 ? "bg-sand-100" : "bg-sand-50",
            )}
            title={kalam ? `${kalam.label} · ${formatClock(kalam.range.start, timeZone)} – ${formatClock(kalam.range.end, timeZone)}` : undefined}
          >
            {kalam && <span className="hidden truncate text-[11px] font-semibold sm:block">{kalam.label}</span>}
          </div>
        ))}
      </div>

      <div className="relative mt-1.5 h-2.5">
        <div
          className={cn("absolute inset-y-0 rounded-full", wednesday ? "bg-success-700/30" : KALAM_STYLES.abhijit.bar)}
          style={{ left: pct(p.abhijit.start), width: `${(((p.abhijit.end - p.abhijit.start) / day) * 100).toFixed(3)}%` }}
          title={`${labels.abhijit} · ${formatClock(p.abhijit.start, timeZone)} – ${formatClock(p.abhijit.end, timeZone)}`}
        />
      </div>

      <div className="mt-2 flex justify-between text-xs font-medium text-sand-600 tabular-nums">
        <span>{formatClock(p.sunrise, timeZone)}</span>
        <span>
          {labels.pcMidday} · {formatClock((p.sunrise + p.sunset) / 2, timeZone)}
        </span>
        <span>{formatClock(p.sunset, timeZone)}</span>
      </div>
    </div>
  );
}
