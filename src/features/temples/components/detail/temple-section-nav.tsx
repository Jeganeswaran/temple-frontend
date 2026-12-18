import type { I18n } from "@/i18n/get-i18n";
import { DETAIL_SECTIONS } from "./section";

/** Sticky in-page navigation — plain anchors, smooth scrolling comes from CSS (scroll-smooth + scroll-mt) */
export function TempleSectionNav({ i18n }: { i18n: I18n }) {
  return (
    <nav className="sticky top-18 z-30 border-b border-sand-200 bg-sand-50/95 backdrop-blur-md" aria-label={i18n.t("sectionsNav")}>
      <div className="page-container flex gap-1 overflow-x-auto [scrollbar-width:none]">
        {DETAIL_SECTIONS.map((id) => (
          <a key={id} href={`#${id}`} className="tab-link">
            {i18n.t(id)}
          </a>
        ))}
      </div>
    </nav>
  );
}
