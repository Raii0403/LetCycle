/*
 * TABLE OF CONTENTS
 * 1.2 EXPORT TYPES
 */

// 1.2 EXPORT TYPES
import type { CollectionPointRow } from "@/types/home";

export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface RankedPoint extends CollectionPointRow {
  distanceKm: number | null; // null selama posisi user belum diketahui
}

// idle = lokasi belum diminta
export type LocationStatus = "idle" | "loading" | "ready" | "denied" | "error";
