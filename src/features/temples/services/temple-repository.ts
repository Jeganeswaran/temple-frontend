/*
 * Read access to the temple directory, backed by the OurTemples API. Pages depend on these
 * functions, not on the API shapes, so snake_case payloads are mapped to the UI types here.
 *
 * Reference lists (deities, regions, groups, architecture styles, the temple listing) are
 * wrapped in React cache(), so a render fetches each once however many components ask; the
 * underlying fetches are also kept in the Next.js data cache (see lib/api/client.ts).
 */
import { cache } from "react";
import { apiGet, apiList } from "@/lib/api/client";
import type { Localized, LocalizedList } from "@/i18n/types";
import type {
  ArchitectureStyle,
  Coordinates,
  Deity,
  DeityId,
  DressCode,
  OpeningWindow,
  Region,
  RegionId,
  ScheduleEntry,
  SilhouetteVariant,
  Temple,
  TempleEra,
  TempleFilters,
  TempleGroup,
  TempleSummary,
  Tint,
} from "../types";

/* ---------- API shapes ---------- */

interface ApiTempleSummary {
  slug: string;
  name: Localized;
  tag: Localized | null;
  location: Localized;
  description: Localized;
  deity: string;
  region: string;
  coordinates: Coordinates;
  wiki_titles: string[];
  cover_image: string | null;
  tint: [string, string];
  silhouette: number;
  open_hours: [string, string][];
  distance_km: number | null;
}

interface ApiTemple extends ApiTempleSummary {
  history: Localized;
  festivals: LocalizedList;
  architecture: string;
  era: TempleEra;
  best_months: [number, number];
  airport: string;
  railway: string;
  dress_code: string;
  website: string | null;
  schedule: ScheduleEntry[];
  groups: string[];
}

interface ApiDeity {
  code: string;
  icon: string;
  label: Localized;
  temple_count: number;
}

interface ApiRegion {
  code: string;
  label: Localized;
  representative_temple: string;
  temple_count: number;
}

interface ApiArchitectureStyle {
  code: string;
  label: Localized;
}

interface ApiTempleGroup {
  slug: string;
  name: Localized;
  total: number;
  wiki_titles: string[];
  tint: [string, string];
  /** Slugs in the list endpoint; full temple objects in the detail endpoint */
  members: Array<string | { slug: string }>;
}

/* ---------- mapping ---------- */

const toSilhouette = (n: number): SilhouetteVariant => (n === 1 || n === 2 ? n : 0);
const toDressCode = (code: string): DressCode => (code === "strict" ? "strict" : "modest");

function toSummary(t: ApiTempleSummary): TempleSummary {
  return {
    id: t.slug,
    deity: t.deity,
    region: t.region,
    coordinates: t.coordinates,
    wikiTitles: t.wiki_titles,
    ...(t.cover_image ? { coverImage: t.cover_image } : {}),
    tint: t.tint as Tint,
    silhouette: toSilhouette(t.silhouette),
    openHours: t.open_hours as OpeningWindow[],
    ...(t.tag ? { tag: t.tag } : {}),
    name: t.name,
    location: t.location,
    description: t.description,
  };
}

function toTemple(t: ApiTemple): Temple {
  return {
    ...toSummary(t),
    era: t.era,
    architecture: t.architecture,
    bestMonths: t.best_months,
    airport: t.airport,
    railway: t.railway,
    dressCode: toDressCode(t.dress_code),
    ...(t.website ? { website: t.website } : {}),
    schedule: t.schedule,
    history: t.history,
    festivals: t.festivals,
    groups: t.groups,
  };
}

const toGroup = (g: ApiTempleGroup): TempleGroup => ({
  id: g.slug,
  name: g.name,
  total: g.total,
  wikiTitles: g.wiki_titles,
  tint: g.tint as Tint,
  members: g.members.map((m) => (typeof m === "string" ? m : m.slug)),
});

/* ---------- temples ---------- */

/** Every published temple, in the API's default order */
export const getTemples = cache(async (): Promise<TempleSummary[]> => (await apiList<ApiTempleSummary>("temples/")).map(toSummary));

/** Full detail for one temple; undefined if it does not exist (or is unpublished) */
export const getTempleById = cache(async (id: string): Promise<Temple | undefined> => {
  const temple = await apiGet<ApiTemple>(`temples/${encodeURIComponent(id)}/`);
  return temple ? toTemple(temple) : undefined;
});

/** Full detail for several temples, skipping ids that are not (or no longer) in the directory */
export async function getTemplesByIds(ids: readonly string[]): Promise<Temple[]> {
  const temples = await Promise.all(ids.map(getTempleById));
  return temples.filter((t): t is Temple => t !== undefined);
}

export const getTemplesByDeity = async (deity: DeityId) => (await getTemples()).filter((t) => t.deity === deity);
export const getTemplesByRegion = async (region: RegionId) => (await getTemples()).filter((t) => t.region === region);

/** Directory search — text matching (every language, deity and region names) happens in the API */
export async function filterTemples({ query, deity, region, groupId }: TempleFilters): Promise<TempleSummary[]> {
  const temples = await apiList<ApiTempleSummary>("temples/", { q: query?.trim(), deity, region, group: groupId });
  return temples.map(toSummary);
}

export interface TempleWithDistance {
  temple: TempleSummary;
  km: number;
}

/** Closest temples to the given one, nearest first */
export async function getNearbyTemples(id: string, count: number): Promise<TempleWithDistance[]> {
  const temples = await apiList<ApiTempleSummary>(`temples/${encodeURIComponent(id)}/nearby/`, { limit: count });
  return temples.slice(0, count).map((t) => ({ temple: toSummary(t), km: t.distance_km ?? 0 }));
}

/* ---------- deities, regions, groups, architecture ---------- */

const getDeityMap = cache(async (): Promise<Map<DeityId, Deity>> => {
  const deities = await apiList<ApiDeity>("deities/");
  return new Map(deities.map((d) => [d.code, { id: d.code, icon: d.icon, label: d.label, templeCount: d.temple_count }]));
});

const getRegionMap = cache(async (): Promise<Map<RegionId, Region>> => {
  const regions = await apiList<ApiRegion>("regions/");
  return new Map(
    regions.map((r) => [r.code, { id: r.code, label: r.label, templeCount: r.temple_count, representativeTempleId: r.representative_temple }]),
  );
});

const getArchitectureMap = cache(async (): Promise<Map<ArchitectureStyle, Localized>> => {
  const styles = await apiList<ApiArchitectureStyle>("architecture-styles/");
  return new Map(styles.map((s) => [s.code, s.label]));
});

/** Placeholder for codes the API no longer lists, so a stale reference never crashes a page */
const unknownLabel = (code: string): Localized => ({ en: code, hi: code, te: code, ta: code });

export const getDeities = async (): Promise<Deity[]> => [...(await getDeityMap()).values()];
export const getRegions = async (): Promise<Region[]> => [...(await getRegionMap()).values()];
export const getDeityIds = async (): Promise<DeityId[]> => [...(await getDeityMap()).keys()];
export const getRegionIds = async (): Promise<RegionId[]> => [...(await getRegionMap()).keys()];

export const getDeity = async (id: DeityId): Promise<Deity> =>
  (await getDeityMap()).get(id) ?? { id, icon: "🛕", label: unknownLabel(id), templeCount: 0 };
export const getRegion = async (id: RegionId): Promise<Region> =>
  (await getRegionMap()).get(id) ?? { id, label: unknownLabel(id), templeCount: 0, representativeTempleId: "" };
export const getArchitectureLabel = async (code: ArchitectureStyle): Promise<Localized> =>
  (await getArchitectureMap()).get(code) ?? unknownLabel(code);

export const isDeityId = async (value: unknown): Promise<boolean> => typeof value === "string" && (await getDeityMap()).has(value);
export const isRegionId = async (value: unknown): Promise<boolean> => typeof value === "string" && (await getRegionMap()).has(value);

/** Deities / regions that have at least one listed temple */
export const getDeitiesWithTemples = async (): Promise<Deity[]> => (await getDeities()).filter((d) => d.templeCount > 0);
export const getRegionsWithTemples = async (): Promise<Region[]> => (await getRegions()).filter((r) => r.templeCount > 0);

export const getTempleGroups = cache(async (): Promise<TempleGroup[]> => (await apiList<ApiTempleGroup>("temple-groups/")).map(toGroup));
export const getTempleGroupById = async (id: string): Promise<TempleGroup | undefined> => (await getTempleGroups()).find((g) => g.id === id);
