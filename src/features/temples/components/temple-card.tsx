import Link from "next/link";
import { FadeImage } from "@/components/ui/fade-image";
import { routes } from "@/config/routes";
import type { I18n } from "@/i18n/get-i18n";
import { getDeity, getRegion } from "../services/temple-repository";
import { getTempleCover } from "../services/temple-photos";
import type { TempleSummary } from "../types";
import { formatDistanceKm } from "../utils/format";
import { getStatusLabels } from "../utils/status-labels";
import { tintStyle } from "../utils/tint";
import { FavoriteButton } from "./favorite-button";
import { OpenStatus } from "./open-status";
import { TempleSilhouette } from "./temple-silhouette";

export const CARD_IMAGE_SIZES = "(min-width: 1280px) 300px, (min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw";

interface TempleCardProps {
  temple: TempleSummary;
  i18n: I18n;
  /** Number badge (nearby lists) */
  badge?: number;
  /** Distance badge in km */
  distanceKm?: number;
  /** Heading level inside the surrounding section */
  headingLevel?: "h2" | "h3";
}

/** Temple summary card. The whole card is clickable via a stretched title link. */
export async function TempleCard({ temple, i18n, badge, distanceKm, headingLevel: Heading = "h3" }: TempleCardProps) {
  const { pick, t, locale, intl } = i18n;
  const [cover, deity, region] = await Promise.all([getTempleCover(temple), getDeity(temple.deity), getRegion(temple.region)]);
  const name = pick(temple.name);

  return (
    <article className="card group relative has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-saffron-500">
      <div className="tint-radial relative h-48 shrink-0 overflow-hidden" style={tintStyle(temple.tint)}>
        <TempleSilhouette variant={temple.silhouette} />
        {cover && <FadeImage src={cover} alt={name} sizes={CARD_IMAGE_SIZES} className="group-hover:scale-105 motion-reduce:group-hover:scale-100" />}
        {badge !== undefined && (
          <span className="pointer-events-none absolute top-3 left-3 z-10 grid size-7 place-items-center rounded-full bg-brand-700 text-xs font-bold text-white ring-2 ring-white">
            {badge}
          </span>
        )}
        <div className="absolute top-3 right-3 z-10">
          <OpenStatus openHours={temple.openHours} labels={getStatusLabels(i18n)} variant="chip" />
        </div>
        {distanceKm !== undefined && (
          <span className="pointer-events-none absolute bottom-3 left-3 z-10 rounded-full bg-brand-975/80 px-2.5 py-1 text-xs font-semibold text-white backdrop-blur-sm">
            ≈ {formatDistanceKm(distanceKm, intl)} km
          </span>
        )}
        <FavoriteButton label={t("favourite")} />
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <Heading className="font-sans text-[17px] leading-snug font-bold text-brand-975 group-hover:text-brand-700">
          <Link href={routes.temple(locale, temple.id)} className="after:absolute after:inset-0 focus-visible:outline-none">
            {name}
          </Link>
        </Heading>
        <div className="mt-1.5 text-sm text-sand-600">{pick(temple.location)}</div>
        <div className="mt-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-gold-100 px-2.5 py-1 text-xs font-semibold text-brand-900">
            {deity.icon} {pick(deity.label)}
          </span>
          <span className="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-sand-700">{pick(region.label)}</span>
        </div>
      </div>
    </article>
  );
}
