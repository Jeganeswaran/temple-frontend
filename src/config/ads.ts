/*
 * Google AdSense configuration.
 *
 * Until NEXT_PUBLIC_ADSENSE_CLIENT is set, every <AdSlot> renders a labelled placeholder that reserves
 * the ad's space (no layout shift when real ads arrive) and no Google script is loaded.
 *
 * Going live:
 *   1. NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
 *   2. Create one ad unit per placement in AdSense and set its slot id below (or via the env vars)
 *   3. Publish /ads.txt (public/ads.txt) with the line AdSense gives you
 */

/** Publisher id ("ca-pub-…"); empty = placeholders only */
export const ADSENSE_CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "";
export const ADSENSE_SCRIPT_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js";

export type AdFormat = "banner" | "in-feed" | "in-article";

export interface AdPlacement {
  /** AdSense ad-unit slot id */
  slot: string;
  format: AdFormat;
}

/** Every ad position on the site. Slot ids are placeholders until the AdSense units are created. */
export const AD_PLACEMENTS = {
  blogListTop: { slot: process.env.NEXT_PUBLIC_AD_SLOT_BLOG_LIST_TOP ?? "0000000001", format: "banner" },
  blogListInFeed: { slot: process.env.NEXT_PUBLIC_AD_SLOT_BLOG_LIST_FEED ?? "0000000002", format: "in-feed" },
  blogPostInArticle: { slot: process.env.NEXT_PUBLIC_AD_SLOT_BLOG_POST_ARTICLE ?? "0000000003", format: "in-article" },
  blogPostEnd: { slot: process.env.NEXT_PUBLIC_AD_SLOT_BLOG_POST_END ?? "0000000004", format: "banner" },
  homeMid: { slot: process.env.NEXT_PUBLIC_AD_SLOT_HOME_MID ?? "0000000005", format: "banner" },
  templeListTop: { slot: process.env.NEXT_PUBLIC_AD_SLOT_TEMPLE_LIST_TOP ?? "0000000006", format: "banner" },
  templeListInFeed: { slot: process.env.NEXT_PUBLIC_AD_SLOT_TEMPLE_LIST_FEED ?? "0000000007", format: "in-feed" },
  templeDetailInArticle: { slot: process.env.NEXT_PUBLIC_AD_SLOT_TEMPLE_DETAIL_ARTICLE ?? "0000000008", format: "in-article" },
  templeDetailEnd: { slot: process.env.NEXT_PUBLIC_AD_SLOT_TEMPLE_DETAIL_END ?? "0000000009", format: "banner" },
  festivalsMid: { slot: process.env.NEXT_PUBLIC_AD_SLOT_FESTIVALS_MID ?? "0000000010", format: "banner" },
  panchangEnd: { slot: process.env.NEXT_PUBLIC_AD_SLOT_PANCHANG_END ?? "0000000011", format: "banner" },
  deitiesMid: { slot: process.env.NEXT_PUBLIC_AD_SLOT_DEITIES_MID ?? "0000000012", format: "banner" },
  regionsMid: { slot: process.env.NEXT_PUBLIC_AD_SLOT_REGIONS_MID ?? "0000000013", format: "banner" },
} as const satisfies Record<string, AdPlacement>;

export type AdPlacementId = keyof typeof AD_PLACEMENTS;

/** Show an in-feed ad after this many cards on the blog list */
export const BLOG_FEED_AD_AFTER = 4;

/** Show an in-feed ad after this many cards on the temple directory */
export const TEMPLE_FEED_AD_AFTER = 8;
