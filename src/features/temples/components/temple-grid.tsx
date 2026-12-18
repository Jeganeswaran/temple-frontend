import { Fragment, type ReactNode } from "react";
import type { I18n } from "@/i18n/get-i18n";
import { cn } from "@/lib/cn";
import type { TempleSummary } from "../types";
import { TempleCard } from "./temple-card";

const LAYOUTS = {
  /** Home / deity / region sections */
  comfortable: "grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8",
  /** Directory listing */
  dense: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4",
} as const;

interface TempleGridProps {
  temples: readonly TempleSummary[];
  i18n: I18n;
  layout?: keyof typeof LAYOUTS;
  /** Full-row content (e.g. an in-feed ad) placed after `inFeedAfter` cards, only if more cards follow */
  inFeed?: ReactNode;
  inFeedAfter?: number;
}

export function TempleGrid({ temples, i18n, layout = "comfortable", inFeed, inFeedAfter = 8 }: TempleGridProps) {
  return (
    <div className={cn(LAYOUTS[layout])}>
      {temples.length ? (
        temples.map((temple, i) => (
          <Fragment key={temple.id}>
            {inFeed && i === inFeedAfter && <div className="col-span-full">{inFeed}</div>}
            <TempleCard temple={temple} i18n={i18n} />
          </Fragment>
        ))
      ) : (
        <div className="col-span-full rounded-2xl border border-dashed border-sand-300 bg-white/70 p-10 text-center text-sand-600">🙏 {i18n.t("none")}</div>
      )}
    </div>
  );
}
