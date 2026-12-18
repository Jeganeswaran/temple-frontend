import type { ReactNode } from "react";

export const DETAIL_SECTIONS = ["overview", "timings", "history", "gallery", "location"] as const;
export type DetailSectionId = (typeof DETAIL_SECTIONS)[number];

/** A titled block of the temple detail page; the id is the in-page anchor used by the section nav */
export function DetailSection({ id, kicker, children }: { id: DetailSectionId; kicker: string; children: ReactNode }) {
  return (
    <section id={id} aria-label={kicker} className="reveal mb-16 scroll-mt-40 lg:mb-20">
      <div className="kicker">{kicker}</div>
      {children}
    </section>
  );
}
