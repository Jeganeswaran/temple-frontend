import type { ComponentType } from "react";
import { Landmark, Route, Search } from "lucide-react";
import { DiyaIcon } from "@/components/icons";
import { ANCHORS, anchor, routes } from "@/config/routes";
import type { DictionaryKey } from "@/i18n/dictionaries/en";
import type { Locale } from "@/i18n/types";

export interface QuickLinkCard {
  icon: ComponentType<{ className?: string }>;
  title: DictionaryKey;
  description: DictionaryKey;
  href: (l: Locale) => string;
  links: ReadonlyArray<{ label: DictionaryKey; href: (l: Locale) => string }>;
}

const onHome = (id: string) => (l: Locale) => anchor(routes.home(l), id);

/** The four entry-point cards in the home hero */
export const QUICK_LINKS: readonly QuickLinkCard[] = [
  {
    icon: Search,
    title: "c1T",
    description: "c1P",
    href: (l) => routes.temples(l),
    links: [
      { label: "allTemples", href: (l) => routes.temples(l) },
      { label: "byDeity", href: routes.deities },
      { label: "byRegion", href: routes.regions },
      { label: "searchNav", href: (l) => anchor(routes.temples(l), ANCHORS.search) },
      { label: "nearPlace", href: onHome(ANCHORS.near) },
    ],
  },
  {
    icon: Landmark,
    title: "c2T",
    description: "c2P",
    href: onHome(ANCHORS.groups),
    links: [
      { label: "stGroups", href: onHome(ANCHORS.groups) },
      { label: "byFest", href: routes.festivals },
      { label: "ourStory", href: routes.about },
    ],
  },
  {
    icon: Route,
    title: "c3T",
    description: "c3P",
    href: onHome(ANCHORS.groups),
    links: [
      { label: "yatras", href: onHome(ANCHORS.groups) },
      { label: "timingsL", href: (l) => routes.temples(l) },
      { label: "submit", href: routes.submit },
    ],
  },
  {
    icon: DiyaIcon,
    title: "c4T",
    description: "c4P",
    href: routes.festivals,
    links: [
      { label: "panchangL", href: onHome(ANCHORS.panchang) },
      { label: "festCal", href: routes.festivals },
      { label: "upcoming", href: onHome(ANCHORS.festivals) },
    ],
  },
];
