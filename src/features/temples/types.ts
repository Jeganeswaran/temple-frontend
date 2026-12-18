import type { DictionaryKey } from "@/i18n/dictionaries/en";
import type { Localized, LocalizedList } from "@/i18n/types";

/** Codes defined by the API (e.g. "Shiva", "south", "dravidian") */
export type DeityId = string;
export type RegionId = string;
export type ArchitectureStyle = string;
/** Schedule events with built-in labels; the API may send others, shown as-is */
export type KnownScheduleEvent =
  | "open" | "suprabhatam" | "mangala" | "darshan" | "morningDarshan" | "eveningDarshan"
  | "break" | "aarti" | "eveningAarti" | "shayan" | "close" | "allday";
export type DressCode = Extract<DictionaryKey, "strict" | "modest">;
/** Index of the fallback silhouette drawn until the photo loads */
export type SilhouetteVariant = 0 | 1 | 2;

/** "HH:MM" in IST; "24:00" marks midnight at the end of the day */
export type ClockTime = string;
export type OpeningWindow = readonly [open: ClockTime, close: ClockTime];
/** Two colours for the art gradient shown behind/without photos */
export type Tint = readonly [from: string, to: string];

export interface Coordinates {
  lat: number;
  lng: number;
}

export type TempleEra = { kind: "ancient" } | { kind: "dated"; year: number; circa: boolean };

export interface ScheduleEntry {
  event: KnownScheduleEvent | (string & {});
  /** Display text, e.g. "05:00 – 12:30" */
  time: string;
}

/** What the directory listing returns — enough for cards, maps and filters */
export interface TempleSummary {
  id: string;
  deity: DeityId;
  region: RegionId;
  coordinates: Coordinates;
  /** Wikipedia article titles, tried in order when looking up photos */
  wikiTitles: readonly string[];
  /** Optional photo URL that overrides the Wikipedia lookup */
  coverImage?: string;
  tint: Tint;
  silhouette: SilhouetteVariant;
  openHours: readonly OpeningWindow[];
  /** Short popular name (e.g. the town) */
  tag?: Localized;
  name: Localized;
  location: Localized;
  description: Localized;
}

/** A temple with its full detail page content */
export interface Temple extends TempleSummary {
  era: TempleEra;
  architecture: ArchitectureStyle;
  /** [fromMonth, toMonth], 1-based */
  bestMonths: readonly [number, number];
  airport: string;
  railway: string;
  dressCode: DressCode;
  website?: string;
  schedule: readonly ScheduleEntry[];
  history: Localized;
  festivals: LocalizedList;
  /** Slugs of the sacred groups the temple belongs to */
  groups: readonly string[];
}

export interface Deity {
  id: DeityId;
  icon: string;
  /** Published temples of this deity */
  templeCount: number;
  label: Localized;
}

export interface Region {
  id: RegionId;
  label: Localized;
  /** Published temples in this region */
  templeCount: number;
  /** Temple whose photo represents the region */
  representativeTempleId: string;
}

export interface TempleGroup {
  id: string;
  wikiTitles: readonly string[];
  /** Number of temples in the traditional group */
  total: number;
  /** Ids of member temples listed in the directory */
  members: readonly string[];
  tint: Tint;
  name: Localized;
}

export interface TempleFilters {
  query?: string;
  deity?: DeityId;
  region?: RegionId;
  groupId?: string;
}
