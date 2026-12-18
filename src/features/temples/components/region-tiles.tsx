import Link from "next/link";
import { FadeImage } from "@/components/ui/fade-image";
import { routes } from "@/config/routes";
import type { I18n } from "@/i18n/get-i18n";
import { cn } from "@/lib/cn";
import { getRegions, getTemples } from "../services/temple-repository";
import { getTempleCover } from "../services/temple-photos";
import type { Region, TempleSummary } from "../types";
import { tintStyle } from "../utils/tint";

const TILE = "group relative flex flex-col justify-end overflow-hidden rounded-2xl p-5 text-white sm:p-6";
const TITLE = "relative z-10 font-display text-2xl leading-tight font-semibold sm:text-3xl lang-south:text-xl sm:lang-south:text-2xl";

function TileArrow() {
  return (
    <div className="absolute top-4 right-4 z-10 grid size-10 place-items-center rounded-full bg-white/20 backdrop-blur-sm transition-colors group-hover:bg-white group-hover:text-brand-700" aria-hidden="true">
      ↗
    </div>
  );
}

interface RegionTileProps {
  region: Region;
  representative: TempleSummary | undefined;
  i18n: I18n;
  featured: boolean;
}

async function RegionTile({ region, representative, i18n, featured }: RegionTileProps) {
  const { pick, t, locale } = i18n;
  const cover = representative ? await getTempleCover(representative) : null;
  return (
    <Link
      href={routes.temples(locale, { region: region.id })}
      className={cn(TILE, "tint-linear", featured && "col-span-2 lg:row-span-2")}
      style={representative ? tintStyle(representative.tint) : undefined}
    >
      {cover && (
        <FadeImage src={cover} alt="" sizes={featured ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"} className="group-hover:scale-110 motion-reduce:group-hover:scale-100" />
      )}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-brand-975/85 via-brand-975/25 to-brand-975/5" />
      <TileArrow />
      <h3 className={cn(TITLE, featured && "lg:text-5xl lg:lang-south:text-4xl")}>{pick(region.label)}</h3>
      <span className="relative z-10 mt-1 text-sm text-white/85">
        {region.templeCount} {t("featuredN")}
      </span>
    </Link>
  );
}

/** Bento grid of regions (first one large) plus an "All temples" tile */
export async function RegionTiles({ i18n }: { i18n: I18n }) {
  const { t, locale } = i18n;
  const [regions, temples] = await Promise.all([getRegions(), getTemples()]);
  return (
    <div className="reveal grid auto-rows-[180px] grid-cols-2 gap-4 sm:auto-rows-[210px] lg:grid-cols-4 lg:gap-5">
      {regions.map((region, index) => (
        <RegionTile
          key={region.id}
          region={region}
          representative={temples.find((t) => t.id === region.representativeTempleId)}
          i18n={i18n}
          featured={index === 0}
        />
      ))}
      <Link href={routes.temples(locale)} className={cn(TILE, "bg-brand-700")}>
        <TileArrow />
        <h3 className={TITLE}>{t("allTemples")}</h3>
        <span className="relative z-10 mt-1 text-sm text-white/85">
          {temples.length} {t("featuredN")}
        </span>
      </Link>
    </div>
  );
}
