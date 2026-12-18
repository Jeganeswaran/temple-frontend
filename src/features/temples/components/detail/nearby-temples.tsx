import { routes } from "@/config/routes";
import type { I18n } from "@/i18n/get-i18n";
import { getNearbyTemples } from "../../services/temple-repository";
import type { Temple } from "../../types";
import { formatDistanceKm } from "../../utils/format";
import { TempleCard } from "../temple-card";
import { NearbyExplorer } from "./nearby-explorer";

const NEARBY_COUNT = 6;

export async function NearbyTemples({ temple, i18n }: { temple: Temple; i18n: I18n }) {
  const { pick, t, locale, intl } = i18n;
  const nearby = await getNearbyTemples(temple.id, NEARBY_COUNT);
  return (
    <section className="bg-sand-100 pt-16 pb-24 lg:pt-20 lg:pb-28" aria-labelledby="nearby-heading">
      <div className="page-container">
        <h2 className="heading-bar" id="nearby-heading">
          {t("nearbyT")}
        </h2>
        <p className="mt-4 mb-6 text-sm text-sand-600">{t("nearbyP")}</p>
        <NearbyExplorer
          mapLabel={`${t("nearbyT")} – map`}
          origin={{ coordinates: temple.coordinates, name: pick(temple.name), href: routes.temple(locale, temple.id), caption: t("thisTemple") }}
          points={nearby.map(({ temple: x, km }) => ({
            coordinates: x.coordinates,
            name: pick(x.name),
            href: routes.temple(locale, x.id),
            caption: `≈ ${formatDistanceKm(km, intl)} ${t("kmAway")}`,
          }))}
          cards={nearby.map(({ temple: x, km }, i) => (
            <TempleCard key={x.id} temple={x} i18n={i18n} badge={i + 1} distanceKm={km} />
          ))}
        />
      </div>
    </section>
  );
}
