import Link from "next/link";
import type { I18n } from "@/i18n/get-i18n";
import { QUICK_LINKS } from "../quick-links";

export function QuickLinkCards({ i18n }: { i18n: I18n }) {
  const { t, locale } = i18n;
  return (
    <div className="reveal mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {QUICK_LINKS.map(({ icon: Icon, title, description, href, links }) => (
        <div key={title} className="flex flex-col rounded-2xl border border-sand-200 border-t-4 border-t-gold-400 bg-white p-5 shadow-card">
          <Link className="group flex items-center gap-3" href={href(locale)}>
            <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-brand-700 text-gold-200">
              <Icon className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block font-sans text-lg leading-tight font-bold text-brand-975 group-hover:text-brand-700">{t(title)}</span>
              <span className="mt-0.5 block text-sm text-sand-600">{t(description)}</span>
            </span>
            <span className="text-xl text-saffron-500 transition-transform group-hover:translate-x-1" aria-hidden="true">
              ›
            </span>
          </Link>
          <div className="mt-4 flex flex-wrap gap-2">
            {links.map((link) => (
              <Link key={link.label} className="home-chip" href={link.href(locale)}>
                {t(link.label)}
              </Link>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
