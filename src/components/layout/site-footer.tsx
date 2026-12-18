import Link from "next/link";
import { ToastForm } from "@/components/common/toast-form";
import { Button } from "@/components/ui/button";
import { FOOTER_COLUMNS } from "@/config/navigation";
import { routes } from "@/config/routes";
import { COPYRIGHT_YEAR, SITE_NAME, SOCIAL_LINKS } from "@/config/site";
import type { I18n } from "@/i18n/get-i18n";
import { Logo } from "./logo";

export function SiteFooter({ i18n }: { i18n: I18n }) {
  const { t, locale } = i18n;
  return (
    <footer className="bg-brand-975 pt-16 pb-8 text-sand-300 lg:pt-20">
      <div className="page-container">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.4fr] lg:gap-12">
          <div>
            <Logo href={routes.home(locale)} />
            <p className="mt-4 max-w-sm text-sm leading-relaxed">{t("footAbout")}</p>
            <ul className="mt-6 flex gap-2">
              {SOCIAL_LINKS.map(({ name, glyph, href }) => (
                <li key={name}>
                  <a href={href} aria-label={name} className="grid size-10 place-items-center rounded-full bg-white/5 text-sm font-semibold transition-colors hover:bg-gold-300 hover:text-brand-950">
                    {glyph}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((column) => (
            <nav key={column.heading} aria-labelledby={`footer-${column.heading}`}>
              <h2 id={`footer-${column.heading}`} className="mb-4 text-xl font-semibold text-white">
                {t(column.heading)}
              </h2>
              <ul className="flex flex-col gap-2.5 text-sm">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link className="transition-colors hover:text-gold-200" href={link.href(locale)}>
                      {t(link.label)}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <h2 className="mb-4 text-xl font-semibold text-white">{t("fNews")}</h2>
            <p className="text-sm leading-relaxed">{t("newsP")}</p>
            <ToastForm successMessage={t("subscribed")} className="mt-4 flex rounded-full border border-white/10 bg-white/5 p-1 transition-colors focus-within:border-gold-300/60">
              <label className="sr-only" htmlFor="newsletter-email">
                {t("email")}
              </label>
              <input id="newsletter-email" name="email" type="email" required autoComplete="email" placeholder={t("email")} className="field px-4 text-sm text-white placeholder:text-sand-400" />
              <Button type="submit" className="shrink-0 px-4 py-2">
                {t("subscribe")}
              </Button>
            </ToastForm>
          </div>
        </div>
        <p className="mt-12 text-xs leading-relaxed text-sand-400">{t("photosNote")}</p>
        <div className="mt-6 flex flex-wrap justify-between gap-2 border-t border-white/10 pt-6 text-[13px]">
          <span>
            © {COPYRIGHT_YEAR} {SITE_NAME}. {t("rights")}
          </span>
          <span>{t("made")}</span>
        </div>
      </div>
    </footer>
  );
}
