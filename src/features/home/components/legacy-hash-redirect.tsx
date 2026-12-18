"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { routes } from "@/config/routes";
import type { Locale } from "@/i18n/types";

const LEGACY_TEMPLE_HASH = /^#\/temple\/([\w-]+)/;

/** Old single-page links (/#/temple/<id>) carry the id in the hash, which only the browser can see */
export function LegacyHashRedirect({ locale }: { locale: Locale }) {
  const router = useRouter();
  useEffect(() => {
    const id = window.location.hash.match(LEGACY_TEMPLE_HASH)?.[1];
    if (id) router.replace(routes.temple(locale, id));
  }, [locale, router]);
  return null;
}
