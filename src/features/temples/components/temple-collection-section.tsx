import Link from "next/link";
import type { ReactNode } from "react";
import type { I18n } from "@/i18n/get-i18n";
import type { TempleSummary } from "../types";
import { TempleGrid } from "./temple-grid";

interface TempleCollectionSectionProps {
  id: string;
  /** Heading block (title, icon, count) — varies between the deity and region pages */
  heading: ReactNode;
  headingId: string;
  viewAllHref: string;
  temples: readonly TempleSummary[];
  i18n: I18n;
}

/** One titled group of temple cards on the Deities / Regions pages */
export function TempleCollectionSection({ id, heading, headingId, viewAllHref, temples, i18n }: TempleCollectionSectionProps) {
  return (
    <section id={id} aria-labelledby={headingId} className="reveal scroll-mt-24 border-t border-sand-200 py-14 first:border-0 lg:py-16">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        {heading}
        <Link className="font-semibold text-brand-700 transition-colors hover:text-saffron-700" href={viewAllHref}>
          {i18n.t("viewTemples")} →
        </Link>
      </div>
      <TempleGrid temples={temples} i18n={i18n} />
    </section>
  );
}
