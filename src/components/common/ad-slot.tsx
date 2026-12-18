"use client";

import Script from "next/script";
import { useEffect, useRef } from "react";
import { ADSENSE_CLIENT, ADSENSE_SCRIPT_SRC, AD_PLACEMENTS, type AdFormat, type AdPlacementId } from "@/config/ads";
import { cn } from "@/lib/cn";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** Reserved height per format, so the page doesn't jump when an ad (or nothing) loads */
const FORMAT_BOX: Record<AdFormat, string> = {
  banner: "min-h-[100px] sm:min-h-[90px]",
  "in-feed": "min-h-[250px] sm:min-h-[200px]",
  "in-article": "min-h-[280px] sm:min-h-[250px]",
};

/** AdSense attributes per format */
const FORMAT_ATTRS: Record<AdFormat, Record<string, string>> = {
  banner: { "data-ad-format": "horizontal", "data-full-width-responsive": "true" },
  "in-feed": { "data-ad-format": "fluid", "data-full-width-responsive": "true" },
  "in-article": { "data-ad-format": "fluid", "data-ad-layout": "in-article" },
};

interface AdSlotProps {
  placement: AdPlacementId;
  /** "Advertisement" in the page language */
  label: string;
  className?: string;
}

/**
 * One Google AdSense unit. Without NEXT_PUBLIC_ADSENSE_CLIENT it renders a labelled placeholder
 * of the same size instead, and the AdSense script is never requested.
 */
export function AdSlot({ placement, label, className }: AdSlotProps) {
  const { slot, format } = AD_PLACEMENTS[placement];
  const ins = useRef<HTMLModElement>(null);

  useEffect(() => {
    const el = ins.current;
    // Strict mode / client navigation can run this twice — AdSense errors if a unit is filled twice
    if (!ADSENSE_CLIENT || !el || el.dataset.adsbygoogleStatus) return;
    try {
      (window.adsbygoogle = window.adsbygoogle ?? []).push({});
    } catch {
      // Ad blockers and unfilled inventory are expected; the reserved box simply stays empty
    }
  }, []);

  return (
    <aside aria-label={label} className={className}>
      <div className="mb-1.5 text-center text-[10px] font-semibold tracking-[0.18em] text-sand-500 uppercase">{label}</div>
      {ADSENSE_CLIENT ? (
        <>
          {/* next/script loads the library once, however many slots are on the page */}
          <Script id="adsbygoogle-js" src={`${ADSENSE_SCRIPT_SRC}?client=${ADSENSE_CLIENT}`} strategy="afterInteractive" crossOrigin="anonymous" />
          <ins
            ref={ins}
            className={cn("adsbygoogle block w-full overflow-hidden", FORMAT_BOX[format])}
            data-ad-client={ADSENSE_CLIENT}
            data-ad-slot={slot}
            {...FORMAT_ATTRS[format]}
          />
        </>
      ) : (
        <div
          data-ad-placeholder={placement}
          className={cn(
            "grid w-full place-items-center rounded-2xl border border-dashed border-sand-300 bg-sand-50/80 text-center text-xs text-sand-500",
            FORMAT_BOX[format],
          )}
        >
          <span>
            Google Ads · {placement} · {format}
          </span>
        </div>
      )}
    </aside>
  );
}
