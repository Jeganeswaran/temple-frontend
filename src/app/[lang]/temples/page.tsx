import type { Metadata } from "next";
import { AdSlot } from "@/components/common/ad-slot";
import { TEMPLE_FEED_AD_AFTER } from "@/config/ads";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/breadcrumbs";
import { ANCHORS, anchor, routes } from "@/config/routes";
import { ALL_DEITIES, TempleDirectory } from "@/features/temples/components/temple-directory";
import { TempleGrid } from "@/features/temples/components/temple-grid";
import { filterTemples, getDeities, getRegions, getTempleGroupById, isDeityId, isRegionId } from "@/features/temples/services/temple-repository";
import { getI18n, resolveLocale } from "@/i18n/get-i18n";
import { pageMetadata } from "@/lib/metadata";

const first = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

export async function generateMetadata({ params }: PageProps<"/[lang]/temples">): Promise<Metadata> {
  const locale = resolveLocale((await params).lang);
  const { t } = getI18n(locale);
  return pageMetadata({ locale, path: "/temples", title: t("tpT"), description: t("tpP") });
}

export default async function TemplesPage({ params, searchParams }: PageProps<"/[lang]/temples">) {
  const locale = resolveLocale((await params).lang);
  const query = await searchParams;
  const i18n = getI18n(locale);
  const { t, pick } = i18n;

  // Unknown values are ignored rather than producing an empty result
  const q = first(query.q)?.slice(0, 100) ?? "";
  const deityParam = first(query.deity);
  const regionParam = first(query.region);
  const [deities, regions, group, deityOk, regionOk] = await Promise.all([
    getDeities(),
    getRegions(),
    getTempleGroupById(first(query.group) ?? ""),
    isDeityId(deityParam),
    isRegionId(regionParam),
  ]);
  const deity = deityOk ? deityParam : undefined;
  const region = regionOk ? regionParam : undefined;
  const temples = await filterTemples({ query: q, deity, region, groupId: group?.id });

  return (
    <TempleDirectory
      initial={{ q, deity: deity ?? ALL_DEITIES, region: region ?? "", group: group?.id ?? "" }}
      deityOptions={[{ value: ALL_DEITIES, label: t("allDeities") }, ...deities.map((d) => ({ value: d.id, label: pick(d.label) }))]}
      regionOptions={[{ value: "", label: t("allRegions") }, ...regions.map((r) => ({ value: r.id, label: pick(r.label) }))]}
      groupLabel={group ? pick(group.name) : undefined}
      labels={{
        search: t("searchNav"),
        searchPlaceholder: t("tpSearchPh"),
        deity: t("fltDeity"),
        region: t("fltRegion"),
        resultCount: `${temples.length} ${t("resultsN")}`,
        removeFilter: t("clear"),
      }}
      intro={
        <>
          <Breadcrumbs tone="light" label={t("breadcrumb")} items={[{ label: t("home"), href: routes.home(locale) }, { label: t("temples") }]} />
          <h1 className="heading-bar mt-4 text-4xl sm:text-5xl lang-indic:text-3xl sm:lang-indic:text-4xl">{t("temples")}</h1>
        </>
      }
      aside={
        <Link
          className="text-sm text-brand-900 underline decoration-sand-400 underline-offset-4 hover:text-brand-700 hover:decoration-brand-700"
          href={anchor(routes.home(locale), ANCHORS.near)}
        >
          {t("nearInstead")}
        </Link>
      }
    >
      <AdSlot placement="templeListTop" label={t("adLabel")} className="mb-8" />
      <TempleGrid
        temples={temples}
        i18n={i18n}
        layout="dense"
        inFeedAfter={TEMPLE_FEED_AD_AFTER}
        inFeed={<AdSlot placement="templeListInFeed" label={t("adLabel")} />}
      />
    </TempleDirectory>
  );
}
