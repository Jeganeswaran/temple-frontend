import type { I18n } from "@/i18n/get-i18n";
import type { TempleEra } from "../types";

const ERA_TEMPLATES = {
  en: (year: number, circa: boolean) => `${circa ? "c. " : ""}${year} CE`,
  hi: (year: number, circa: boolean) => `${circa ? "लगभग " : ""}${year} ई.`,
  te: (year: number, circa: boolean) => `${circa ? "సుమారు " : ""}క్రీ.శ. ${year}`,
  ta: (year: number, circa: boolean) => `${circa ? "சுமார் " : ""}கி.பி. ${year}`,
} as const;

export function formatEra(era: TempleEra, i18n: I18n): string {
  return era.kind === "ancient" ? i18n.t("ancient") : ERA_TEMPLATES[i18n.locale](era.year, era.circa);
}

export function formatMonthRange([from, to]: readonly [number, number], intl: string): string {
  const month = (m: number) => new Date(Date.UTC(2026, m - 1, 1)).toLocaleDateString(intl, { month: "long", timeZone: "UTC" });
  return `${month(from)} – ${month(to)}`;
}

export function formatDistanceKm(km: number, intl: string): string {
  return Math.round(km).toLocaleString(intl);
}
