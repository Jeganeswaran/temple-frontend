import type { I18n } from "@/i18n/get-i18n";

/** Translated strings the client-side OpenStatus needs (keeps the dictionary on the server) */
export interface StatusLabels {
  openNow: string;
  closedNow: string;
  closesAt: string;
  opensAt: string;
}

export const getStatusLabels = ({ t }: I18n): StatusLabels => ({
  openNow: t("openNow"),
  closedNow: t("closedNow"),
  closesAt: t("closesAt"),
  opensAt: t("opensAt"),
});
