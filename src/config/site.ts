export const SITE_NAME = "OurTemples";
/** Public origin used for canonical URLs, Open Graph and the sitemap. Set NEXT_PUBLIC_SITE_URL in production. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const THEME_COLOR = "#2a050b";
/** Inbox shown on the contact page. TODO: replace with the real address. */
export const CONTACT_EMAIL = "hello@example.com";
export const COPYRIGHT_YEAR = 2026;

/** Footer social links. TODO: point these at the real profiles. */
export const SOCIAL_LINKS = [
  { name: "Facebook", glyph: "f", href: "#" },
  { name: "X", glyph: "𝕏", href: "#" },
  { name: "LinkedIn", glyph: "in", href: "#" },
  { name: "YouTube", glyph: "▶", href: "#" },
] as const;

