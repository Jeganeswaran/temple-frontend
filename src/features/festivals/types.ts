import type { Localized } from "@/i18n/types";

export interface Festival {
  /** ISO date, "YYYY-MM-DD" */
  date: string;
  /** Temple most associated with the festival */
  templeId: string;
  name: Localized;
  place: Localized;
}
