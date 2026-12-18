import Link from "next/link";
import { Compass, Globe } from "lucide-react";
import { ShareButton } from "@/components/common/share-button";
import { buttonClass } from "@/components/ui/button";
import { FadeImage } from "@/components/ui/fade-image";
import { routes } from "@/config/routes";
import type { I18n } from "@/i18n/get-i18n";
import { googleDirectionsUrl } from "@/lib/geo";
import { getDeity, getRegion } from "../../services/temple-repository";
import type { Temple } from "../../types";
import { getStatusLabels } from "../../utils/status-labels";
import { tintStyle } from "../../utils/tint";
import { OpenStatus } from "../open-status";
import { TempleSilhouette } from "../temple-silhouette";

export async function TempleHero({ temple, cover, i18n }: { temple: Temple; cover: string | null; i18n: I18n }) {
  const { pick, t, locale } = i18n;
  const [deity, region] = await Promise.all([getDeity(temple.deity), getRegion(temple.region)]);
  const name = pick(temple.name);
  return (
    <div className="tint-radial relative flex h-[72vh] min-h-[520px] items-end overflow-hidden text-white" style={tintStyle(temple.tint)}>
      <TempleSilhouette variant={temple.silhouette} placement="right" />
      {cover && <FadeImage src={cover} alt={name} sizes="100vw" preload />}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-975 via-brand-975/55 to-brand-975/20" />
      <div className="page-container relative z-10 pb-12 sm:pb-16">
        <Link className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-gold-200 transition hover:-translate-x-1 hover:text-gold-100" href={routes.temples(locale)}>
          ← {t("back")}
        </Link>
        <div className="mb-4 flex flex-wrap gap-2">
          <span className="pill pill-gold">
            {deity.icon} {pick(deity.label)}
          </span>
          <span className="pill pill-glass">{pick(region.label)}</span>
          <OpenStatus variant="glass" openHours={temple.openHours} labels={getStatusLabels(i18n)} />
        </div>
        <h1 className="heading-display max-w-4xl">{name}</h1>
        <div className="mt-3 mb-7 text-base text-sand-200 sm:text-lg">📍 {pick(temple.location)}</div>
        <div className="flex flex-wrap gap-3">
          <a className={buttonClass()} href={googleDirectionsUrl(temple.coordinates)} target="_blank" rel="noopener noreferrer">
            <Compass className="size-4" aria-hidden="true" /> {t("directions")}
          </a>
          {temple.website && (
            <a className={buttonClass({ variant: "ghost" })} href={temple.website} target="_blank" rel="noopener noreferrer">
              <Globe className="size-4" aria-hidden="true" /> {t("official")}
            </a>
          )}
          <ShareButton label={t("shareBtn")} copiedMessage={t("copied")} />
        </div>
      </div>
    </div>
  );
}
