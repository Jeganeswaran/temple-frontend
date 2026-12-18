import Link from "next/link";
import { routes } from "@/config/routes";
import { getDeity, getTemples, getTemplesByIds } from "@/features/temples/services/temple-repository";
import type { I18n } from "@/i18n/get-i18n";

/** Each temple with the festivals it is known for */
export async function FestivalsByTemple({ i18n }: { i18n: I18n }) {
  const { pick, locale } = i18n;
  // Festival lists are detail-only fields, so this needs each temple's full record
  const temples = await getTemplesByIds((await getTemples()).map((t) => t.id));
  const icons = await Promise.all(temples.map(async (t) => (await getDeity(t.deity)).icon));
  return (
    <div className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {temples.map((temple, i) => (
        <Link
          key={temple.id}
          href={routes.temple(locale, temple.id)}
          className="surface group flex items-start gap-4 p-5 transition hover:-translate-y-0.5 hover:shadow-card-hover motion-reduce:hover:translate-y-0"
        >
          <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-saffron-50 text-2xl" aria-hidden="true">
            {icons[i]}
          </span>
          <span className="min-w-0">
            <span className="block font-display text-xl leading-snug font-semibold text-brand-900 group-hover:text-saffron-700 lang-indic:text-lg">{pick(temple.name)}</span>
            <span className="mt-0.5 block text-xs text-sand-600">📍 {pick(temple.location)}</span>
            <span className="mt-3 flex flex-wrap gap-1.5">
              {pick(temple.festivals).map((f) => (
                <span key={f} className="chip px-2.5 py-1 text-xs">
                  🪔 {f}
                </span>
              ))}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
