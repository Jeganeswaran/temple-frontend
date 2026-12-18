import { getDeitiesWithTemples, getRegions, getTempleGroups, getTemples } from "@/features/temples/services/temple-repository";
import type { DictionaryKey } from "@/i18n/dictionaries/en";
import type { I18n } from "@/i18n/get-i18n";

/** Directory size at a glance: temples · deities · regions · sacred groups */
export async function HeroStats({ i18n }: { i18n: I18n }) {
  const [temples, deities, regions, groups] = await Promise.all([getTemples(), getDeitiesWithTemples(), getRegions(), getTempleGroups()]);
  const stats: ReadonlyArray<readonly [number, DictionaryKey]> = [
    [temples.length, "stTemples"],
    [deities.length, "stDeities"],
    [regions.length, "stRegions"],
    [groups.length, "stGroups"],
  ];
  return (
    <dl className="mt-6 flex max-w-xl flex-wrap justify-center divide-x divide-sand-300 sm:justify-start sm:pl-8">
      {stats.map(([value, label]) => (
        <div key={label} className="flex flex-col-reverse px-4 first:pl-0 sm:px-5">
          <dt className="mt-1 text-sm text-sand-700">{i18n.t(label)}</dt>
          <dd className="font-sans text-2xl leading-none font-extrabold text-brand-700 tabular-nums sm:text-[28px]">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
