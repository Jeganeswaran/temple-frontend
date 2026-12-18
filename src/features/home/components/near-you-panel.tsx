import Link from "next/link";
import { MapPin } from "lucide-react";
import { buttonClass } from "@/components/ui/button";
import { ANCHORS, anchor, routes } from "@/config/routes";
import { NearYou } from "@/features/temples/components/near-you";
import { getDeity, getTemples } from "@/features/temples/services/temple-repository";
import { getStatusLabels } from "@/features/temples/utils/status-labels";
import type { I18n } from "@/i18n/get-i18n";

/** "Temples near you" strip in the home hero */
export async function NearYouPanel({ i18n }: { i18n: I18n }) {
  const { t, pick, locale, intl } = i18n;
  const candidates = await Promise.all(
    (await getTemples()).map(async (temple) => ({
      id: temple.id,
      href: routes.temple(locale, temple.id),
      name: pick(temple.name),
      icon: (await getDeity(temple.deity)).icon,
      coordinates: temple.coordinates,
      openHours: temple.openHours,
    })),
  );
  return (
    <section id={ANCHORS.near} aria-labelledby="near-heading" className="reveal mt-4 scroll-mt-24 rounded-2xl border border-sand-200 bg-white p-4 shadow-card sm:p-5">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
        <MapPin className="size-6 shrink-0 text-brand-700" strokeWidth={1.9} aria-hidden="true" />
        <h2 className="font-sans text-xl font-extrabold tracking-tight text-brand-975" id="near-heading">
          {t("nearT")}
        </h2>
        <p className="text-sm text-sand-600">{t("nearP")}</p>
        <NearYou
          candidates={candidates}
          intl={intl}
          statusLabels={getStatusLabels(i18n)}
          labels={{ useLocation: t("useLoc"), locating: t("locBusy"), locationError: t("locErr"), kmAway: t("kmAway") }}
          links={
            <>
              <Link className={buttonClass({ variant: "outline" })} href={anchor(routes.temples(locale), ANCHORS.search)}>
                {t("nearCity")}
              </Link>
              <Link className={buttonClass({ variant: "outline" })} href={routes.temples(locale)}>
                {t("allTemples")}
              </Link>
            </>
          }
        />
      </div>
    </section>
  );
}
