"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { switchLocalePath } from "@/config/navigation";
import { LOCALES, LOCALE_META } from "@/i18n/config";
import type { Locale } from "@/i18n/types";
import { cn } from "@/lib/cn";

interface LanguageSwitcherProps {
  current: Locale;
  label: string;
}

function LanguageLinks({ current, label, search }: LanguageSwitcherProps & { search: string }) {
  const pathname = usePathname();
  return (
    <div className="lang-switch flex rounded-full border border-gold-200/30 bg-white/10 p-0.5" role="group" aria-label={label}>
      {LOCALES.map((locale) => {
        const meta = LOCALE_META[locale];
        return (
          <Link
            key={locale}
            // No prefetch: following a language link stores it as the visitor's preference
            prefetch={false}
            href={`${switchLocalePath(pathname, locale)}${search ? `?${search}` : ""}`}
            hrefLang={locale}
            lang={locale}
            aria-label={meta.name}
            aria-current={locale === current ? "true" : undefined}
            className={cn("lang-btn text-center", locale === current && "active")}
          >
            {meta.short}
          </Link>
        );
      })}
    </div>
  );
}

function LanguageLinksWithQuery(props: LanguageSwitcherProps) {
  return <LanguageLinks {...props} search={useSearchParams().toString()} />;
}

/** Same page in another language (keeps directory filters in the query string) */
export function LanguageSwitcher(props: LanguageSwitcherProps) {
  return (
    <Suspense fallback={<LanguageLinks {...props} search="" />}>
      <LanguageLinksWithQuery {...props} />
    </Suspense>
  );
}
