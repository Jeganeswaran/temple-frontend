import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { RevealObserver } from "@/components/common/reveal-observer";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { ToastProvider } from "@/components/providers/toast-provider";
import { fontVariables } from "@/config/fonts";
import { SITE_NAME, SITE_URL, THEME_COLOR } from "@/config/site";
import { LOCALES, LOCALE_META, isLocale } from "@/i18n/config";
import { getI18n } from "@/i18n/get-i18n";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const viewport: Viewport = { themeColor: THEME_COLOR };

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { t } = getI18n(lang);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${SITE_NAME} – ${t("eyebrow")}`, template: `%s – ${SITE_NAME}` },
    description: t("heroP"),
    applicationName: SITE_NAME,
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const i18n = getI18n(lang);

  return (
    <html lang={lang} className={fontVariables}>
      <body className={LOCALE_META[lang].className}>
        {/* Without JS nothing would ever be revealed — show it all */}
        <noscript>
          <style>{".reveal{opacity:1!important;transform:none!important}.ph{opacity:1!important}"}</style>
        </noscript>
        <ToastProvider>
          <SiteHeader i18n={i18n} />
          <main id="main">{children}</main>
          <SiteFooter i18n={i18n} />
        </ToastProvider>
        <RevealObserver />
      </body>
    </html>
  );
}
