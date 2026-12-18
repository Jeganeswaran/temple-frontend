import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, LOCALE_COOKIE, isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/types";

/*
 * 1. Redirects the old static-site URLs (temple.html?id=…, search.html?q=…) to their new routes.
 * 2. Prefixes every other path with the visitor's locale (cookie → Accept-Language → default).
 * 3. Remembers the locale of the last visited page in a cookie.
 */

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365;

/** Legacy page → new path (without locale). temple.html and search.html are handled below. */
const LEGACY_PAGES: Readonly<Record<string, string>> = {
  "/index.html": "",
  "/temples.html": "/temples",
  "/deities.html": "/deities",
  "/regions.html": "/regions",
  "/festivals.html": "/festivals",
  "/about.html": "/about",
  "/contact.html": "/contact",
  "/submit.html": "/submit",
};

function preferredLocale(request: NextRequest): Locale {
  const fromCookie = request.cookies.get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  const accepted = (request.headers.get("accept-language") ?? "")
    .split(",")
    .map((part) => {
      const [tag = "", q = "q=1"] = part.trim().split(";");
      return { lang: tag.split("-")[0]?.toLowerCase(), weight: Number(q.replace("q=", "")) || 0 };
    })
    .sort((a, b) => b.weight - a.weight);
  return accepted.map((a) => a.lang).find(isLocale) ?? DEFAULT_LOCALE;
}

/** Map a legacy .html URL to its new path + query, or null if it isn't one */
function legacyRedirect(pathname: string, search: URLSearchParams): { path: string; query: URLSearchParams } | null {
  if (pathname === "/temple.html") {
    const id = search.get("id");
    return { path: id ? `/temples/${encodeURIComponent(id)}` : "/temples", query: new URLSearchParams() };
  }
  if (pathname === "/search.html") {
    const query = new URLSearchParams();
    const q = search.get("q"), deity = search.get("d"), region = search.get("r");
    if (q) query.set("q", q);
    if (deity && deity !== "All") query.set("deity", deity);
    if (region) query.set("region", region);
    return { path: "/temples", query };
  }
  const path = LEGACY_PAGES[pathname];
  return path === undefined ? null : { path, query: search };
}

export function proxy(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const firstSegment = pathname.split("/")[1];

  if (isLocale(firstSegment)) {
    const response = NextResponse.next();
    if (request.cookies.get(LOCALE_COOKIE)?.value !== firstSegment) {
      response.cookies.set(LOCALE_COOKIE, firstSegment, { path: "/", maxAge: ONE_YEAR_SECONDS, sameSite: "lax" });
    }
    return response;
  }

  const locale = preferredLocale(request);
  const url = request.nextUrl.clone();
  const legacy = legacyRedirect(pathname, searchParams);
  if (legacy) {
    url.pathname = `/${locale}${legacy.path}`;
    url.search = legacy.query.toString();
    return NextResponse.redirect(url, 301);
  }
  url.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Everything except Next internals, metadata files and static assets
  matcher: ["/((?!_next/|api/|icon\\.svg|robots\\.txt|sitemap\\.xml|.*\\.(?:svg|png|jpe?g|webp|avif|ico|woff2?|txt|xml)$).*)"],
};
