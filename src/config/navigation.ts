import type { ComponentType } from "react";
import { CalendarDays, CirclePlus, Clock, LayoutGrid, Map as MapIcon, MapPin, Search, Sun } from "lucide-react";
import type { DictionaryKey } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";
import { DiyaIcon, TempleIcon } from "@/components/icons";
import { ANCHORS, anchor, routes } from "./routes";

export type NavMatch = "exact" | "prefix";

export interface NavItem {
  label: DictionaryKey;
  href: (l: Locale) => string;
  match: NavMatch;
  /** Shows the Temples mega-menu next to this link on desktop */
  hasMegaMenu?: boolean;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "home", href: routes.home, match: "exact" },
  { label: "temples", href: (l) => routes.temples(l), match: "prefix", hasMegaMenu: true },
  { label: "deities", href: routes.deities, match: "prefix" },
  { label: "regions", href: routes.regions, match: "prefix" },
  { label: "festivals", href: routes.festivals, match: "prefix" },
  { label: "blog", href: (l) => routes.blog(l), match: "prefix" },
  { label: "about", href: routes.about, match: "prefix" },
  { label: "contact", href: routes.contact, match: "prefix" },
];

export interface MegaLink {
  icon: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
  title: DictionaryKey;
  description: DictionaryKey;
  href: (l: Locale) => string;
}

export interface MegaSection {
  heading: DictionaryKey;
  subheading?: DictionaryKey;
  links: readonly MegaLink[];
}

export const MEGA_MENU: readonly MegaSection[] = [
  {
    heading: "mDisc",
    subheading: "mDiscP",
    links: [
      { icon: TempleIcon, title: "allTemples", description: "dAll", href: (l) => routes.temples(l) },
      { icon: DiyaIcon, title: "byDeity", description: "dDeity", href: routes.deities },
      { icon: MapIcon, title: "byRegion", description: "dRegion", href: routes.regions },
      { icon: Search, title: "searchNav", description: "dSearch", href: (l) => anchor(routes.temples(l), ANCHORS.search) },
      { icon: MapPin, title: "nearPlace", description: "dNear", href: (l) => anchor(routes.home(l), ANCHORS.near) },
    ],
  },
  {
    heading: "mExp",
    subheading: "mExpP",
    links: [
      { icon: LayoutGrid, title: "stGroups", description: "dGroups", href: (l) => anchor(routes.home(l), ANCHORS.groups) },
      { icon: DiyaIcon, title: "byFest", description: "dFest", href: routes.festivals },
    ],
  },
  {
    heading: "mPlan",
    links: [
      { icon: Clock, title: "timingsL", description: "dTimings", href: (l) => routes.temples(l) },
      { icon: CirclePlus, title: "submit", description: "dSubmit", href: routes.submit },
    ],
  },
  {
    heading: "mDaily",
    links: [
      { icon: Sun, title: "panchangL", description: "dPanchang", href: routes.today },
      { icon: CalendarDays, title: "festCal", description: "dFestCal", href: routes.festivals },
    ],
  },
];

export const FOOTER_COLUMNS: ReadonlyArray<{ heading: DictionaryKey; links: ReadonlyArray<{ label: DictionaryKey; href: (l: Locale) => string }> }> = [
  {
    heading: "fExplore",
    links: [
      { label: "temples", href: (l) => routes.temples(l) },
      { label: "deities", href: routes.deities },
      { label: "regions", href: routes.regions },
      { label: "festCal", href: routes.festivals },
      { label: "blog", href: (l) => routes.blog(l) },
      { label: "searchNav", href: (l) => anchor(routes.temples(l), ANCHORS.search) },
    ],
  },
  {
    heading: "fRes",
    links: [
      { label: "about", href: routes.about },
      { label: "contact", href: routes.contact },
      { label: "submit", href: routes.submit },
      { label: "panchangL", href: routes.today },
    ],
  },
];

export type NavVariant = "light" | "solid" | "transparent";

/**
 * Header style per route: light on the home page, directory and blog list (light heroes),
 * solid over the temple detail photo, transparent over the dark inner-page heroes.
 */
export function navVariantFor(pathname: string): NavVariant {
  const segments = pathname.split("/").filter(Boolean); // [locale, ...rest]
  if (segments.length <= 1) return "light";
  if (segments[1] === "temples") return segments.length === 2 ? "light" : "solid";
  if (segments[1] === "blog" && segments.length === 2) return "light";
  return "transparent";
}

/** Whether `pathname` is the active section for a nav link */
export function isNavActive(pathname: string, href: string, match: NavMatch): boolean {
  return match === "exact" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

/** Same page in another language: swap the locale segment */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const [, , ...rest] = pathname.split("/");
  return `/${[locale, ...rest].join("/")}`.replace(/\/$/, "");
}
