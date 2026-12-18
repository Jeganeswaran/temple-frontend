import { Compass } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import type { I18n } from "@/i18n/get-i18n";
import { googleDirectionsUrl } from "@/lib/geo";
import { getArchitectureLabel, getDeity } from "../../services/temple-repository";
import type { Temple } from "../../types";
import { formatEra, formatMonthRange } from "../../utils/format";

/** Sticky "Quick Facts" sidebar */
export async function TempleFacts({ temple, i18n }: { temple: Temple; i18n: I18n }) {
  const { pick, t, intl } = i18n;
  const [deity, architecture] = await Promise.all([getDeity(temple.deity), getArchitectureLabel(temple.architecture)]);
  const facts: ReadonlyArray<readonly [icon: string, label: string, value: string]> = [
    ["🛕", t("deity"), pick(deity.label)],
    ["🏛️", t("built"), formatEra(temple.era, i18n)],
    ["📐", t("arch"), pick(architecture)],
    ["🌤️", t("best"), formatMonthRange(temple.bestMonths, intl)],
    ["✈️", t("air"), temple.airport],
    ["🚆", t("rail"), temple.railway],
    ["👘", t("dress"), t(temple.dressCode)],
    ["🪔", t("festL"), pick(temple.festivals).join(", ")],
  ];
  return (
    <aside>
      <div className="reveal surface border-t-4 border-t-gold-400 p-6 sm:p-7 lg:sticky lg:top-36">
        <h2 className="mb-2 font-display text-2xl font-semibold text-brand-900 sm:text-[28px]">{t("facts")}</h2>
        <dl>
          {facts.map(([icon, label, value]) => (
            <div key={label} className="flex gap-3.5 border-b border-sand-100 py-3.5 last:border-0">
              <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-saffron-50 text-lg" aria-hidden="true">
                {icon}
              </div>
              <div className="min-w-0">
                <dt className="mb-0.5 block text-xs text-sand-600">{label}</dt>
                <dd className="text-sm leading-normal font-medium text-sand-900">{value}</dd>
              </div>
            </div>
          ))}
        </dl>
        <a className={buttonClass({ className: "mt-5 w-full" })} href={googleDirectionsUrl(temple.coordinates)} target="_blank" rel="noopener noreferrer">
          <Compass className="size-4" aria-hidden="true" /> {t("directions")}
        </a>
      </div>
    </aside>
  );
}
