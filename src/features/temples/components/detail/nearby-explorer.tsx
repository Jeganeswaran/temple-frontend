"use client";

import dynamic from "next/dynamic";
import { useState, type ReactNode } from "react";
import type { MapPoint } from "./nearby-map";

// Leaflet touches `window` on import, so the map is client-only and loaded on demand
const NearbyMap = dynamic(() => import("./nearby-map").then((m) => m.NearbyMap), {
  ssr: false,
  loading: () => <div className="size-full animate-pulse bg-sand-200" />,
});

interface NearbyExplorerProps {
  origin: MapPoint;
  points: readonly MapPoint[];
  /** Server-rendered temple cards, in the same order as `points` */
  cards: readonly ReactNode[];
  mapLabel: string;
}

/** Nearby temple cards beside a map; hovering or focusing a card opens its marker */
export function NearbyExplorer({ origin, points, cards, mapLabel }: NearbyExplorerProps) {
  const [active, setActive] = useState<number | null>(null);
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="grid content-start gap-5 sm:grid-cols-2">
        {cards.map((card, i) => (
          <div key={points[i]?.href ?? i} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)}>
            {card}
          </div>
        ))}
      </div>
      <div className="relative z-0 h-[420px] overflow-hidden rounded-3xl border border-sand-200 bg-sand-200 shadow-card lg:sticky lg:top-36 lg:h-[600px]" role="region" aria-label={mapLabel}>
        <NearbyMap origin={origin} points={points} activeIndex={active} />
      </div>
    </div>
  );
}
