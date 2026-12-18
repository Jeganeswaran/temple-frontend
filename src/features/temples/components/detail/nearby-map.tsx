"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import type { Coordinates } from "../../types";

export interface MapPoint {
  coordinates: Coordinates;
  name: string;
  href: string;
  /** Popup subtitle, e.g. "≈ 420 km away" */
  caption: string;
}

const TILE_URL = "https://tile.openstreetmap.org/{z}/{x}/{y}.png";
const ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>';
const MAX_ZOOM = 18;
const FIT_PADDING: L.PointExpression = [40, 40];
const PIN_SIZE = 34;

const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

const pin = (label: string, current: boolean) =>
  L.divIcon({
    className: "",
    iconSize: [PIN_SIZE, PIN_SIZE],
    iconAnchor: [PIN_SIZE / 2, PIN_SIZE / 2],
    popupAnchor: [0, -16],
    html: `<span class="grid size-[34px] place-items-center rounded-full text-sm font-bold shadow-card ring-[3px] ring-white ${current ? "bg-gold-400 text-brand-975" : "bg-brand-700 text-white"}">${label}</span>`,
  });

const latLng = ({ lat, lng }: Coordinates): L.LatLngTuple => [lat, lng];

/** Leaflet + OpenStreetMap: the current temple (★) and numbered nearby temples */
export function NearbyMap({ origin, points, activeIndex }: { origin: MapPoint; points: readonly MapPoint[]; activeIndex: number | null }) {
  const container = useRef<HTMLDivElement>(null);
  const markers = useRef<L.Marker[]>([]);

  useEffect(() => {
    if (!container.current) return;
    const map = L.map(container.current, { scrollWheelZoom: false });
    L.tileLayer(TILE_URL, { maxZoom: MAX_ZOOM, attribution: ATTRIBUTION }).addTo(map);
    const here = L.marker(latLng(origin.coordinates), { icon: pin("★", true), zIndexOffset: 1000, title: origin.name })
      .addTo(map)
      .bindPopup(`<b>${escapeHtml(origin.name)}</b><br>${escapeHtml(origin.caption)}`);
    markers.current = points.map((p, i) =>
      L.marker(latLng(p.coordinates), { icon: pin(String(i + 1), false), title: p.name })
        .addTo(map)
        .bindPopup(`<a href="${p.href}"><b>${escapeHtml(p.name)}</b></a><br>${escapeHtml(p.caption)}`),
    );
    map.fitBounds(L.latLngBounds([here.getLatLng(), ...markers.current.map((m) => m.getLatLng())]), { padding: FIT_PADDING });
    return () => {
      map.remove();
      markers.current = [];
    };
  }, [origin, points]);

  useEffect(() => {
    if (activeIndex !== null) markers.current[activeIndex]?.openPopup();
  }, [activeIndex]);

  return <div ref={container} className="size-full" />;
}
