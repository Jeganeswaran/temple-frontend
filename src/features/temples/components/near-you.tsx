"use client";

import Link from "next/link";
import { useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/providers/toast-provider";
import { distanceKm } from "@/lib/geo";
import type { Coordinates, OpeningWindow } from "../types";
import type { StatusLabels } from "../utils/status-labels";
import { OpenStatus } from "./open-status";

const NEAR_COUNT = 3;
const GEOLOCATION_OPTIONS: PositionOptions = { timeout: 10_000, maximumAge: 600_000 };

/** Minimal, serialisable temple info needed to rank by distance in the browser */
export interface NearbyCandidate {
  id: string;
  href: string;
  name: string;
  icon: string;
  coordinates: Coordinates;
  openHours: readonly OpeningWindow[];
}

interface NearYouProps {
  candidates: readonly NearbyCandidate[];
  intl: string;
  statusLabels: StatusLabels;
  labels: { useLocation: string; locating: string; locationError: string; kmAway: string };
  /** Secondary links shown next to the button (server-rendered) */
  links: ReactNode;
}

/** "Use my location" → the three closest temples, computed entirely in the browser */
export function NearYou({ candidates, intl, statusLabels, labels, links }: NearYouProps) {
  const toast = useToast();
  const [origin, setOrigin] = useState<Coordinates | null>(null);
  const [locating, setLocating] = useState(false);

  const locate = () => {
    if (!navigator.geolocation) return toast(labels.locationError);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        setOrigin({ lat: coords.latitude, lng: coords.longitude });
        setLocating(false);
      },
      () => {
        setLocating(false);
        toast(labels.locationError);
      },
      GEOLOCATION_OPTIONS,
    );
  };

  const nearest = origin
    ? candidates
        .map((c) => ({ ...c, km: distanceKm(origin, c.coordinates) }))
        .sort((a, b) => a.km - b.km)
        .slice(0, NEAR_COUNT)
    : [];

  return (
    <>
      <div className="flex flex-wrap gap-2 lg:ml-auto">
        <Button variant="gold" onClick={locate} disabled={locating}>
          {locating ? labels.locating : labels.useLocation}
        </Button>
        {links}
      </div>
      <div className="mt-1 grid w-full gap-3 empty:hidden sm:grid-cols-3" aria-live="polite">
        {nearest.map((t) => (
          <Link
            key={t.id}
            href={t.href}
            className="group flex items-center gap-3 rounded-xl border border-sand-200 bg-sand-50 p-3 transition-colors hover:border-saffron-300 hover:bg-saffron-50"
          >
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-white text-xl shadow-card" aria-hidden="true">
              {t.icon}
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold text-brand-900">{t.name}</span>
              <OpenStatus variant="inline" openHours={t.openHours} labels={statusLabels} suffix={` · ${Math.round(t.km).toLocaleString(intl)} ${labels.kmAway}`} />
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
