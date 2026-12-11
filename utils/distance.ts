/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 */

// 1.1 IMPORT SECTION
import type { Coordinate } from "@/types/location";

const EARTH_RADIUS_KM = 6371;
const toRadians = (degrees: number) => (degrees * Math.PI) / 180;

// 1.2 EXPORT FUNCTION
// Rumus Haversine: jarak garis lurus (km) antara dua titik di permukaan bumi.
export function haversineKm(from: Coordinate, to: Coordinate): number {
  const dLat = toRadians(to.latitude - from.latitude);
  const dLon = toRadians(to.longitude - from.longitude);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(from.latitude)) *
      Math.cos(toRadians(to.latitude)) *
      Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

// Jarak dalam km dengan koma desimal, mis. "0,45 km".
export function formatDistance(km: number): string {
  return `${km.toFixed(2).replace(".", ",")} km`;
}

// URL rute Google Maps. Tanpa `origin`, Google Maps memakai posisi perangkat.
export function routeUrl(destination: Coordinate, origin: Coordinate | null): string {
  const from = origin ? `&origin=${origin.latitude},${origin.longitude}` : "";
  return `https://www.google.com/maps/dir/?api=1${from}&destination=${destination.latitude},${destination.longitude}&travelmode=driving`;
}
