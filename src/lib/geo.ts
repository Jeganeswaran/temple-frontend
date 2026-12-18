import type { Coordinates } from "@/features/temples/types";

const EARTH_DIAMETER_KM = 12_742;
const DEG_TO_RAD = Math.PI / 180;

/** Straight-line ("as the crow flies") distance in km — haversine formula */
export function distanceKm(a: Coordinates, b: Coordinates): number {
  const dLat = (b.lat - a.lat) * DEG_TO_RAD;
  const dLng = (b.lng - a.lng) * DEG_TO_RAD;
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * DEG_TO_RAD) * Math.cos(b.lat * DEG_TO_RAD) * Math.sin(dLng / 2) ** 2;
  return EARTH_DIAMETER_KM * Math.asin(Math.sqrt(h));
}

export function googleDirectionsUrl({ lat, lng }: Coordinates): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
}

/** OpenStreetMap embed centred on a point */
export function osmEmbedUrl({ lat, lng }: Coordinates): string {
  const bbox = [lng - 0.012, lat - 0.008, lng + 0.012, lat + 0.008].join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
}
