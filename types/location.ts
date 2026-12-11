/*
 * TABLE OF CONTENTS
 * 1.2 EXPORT TYPES
 */

// 1.2 EXPORT TYPES
export interface Coordinate {
  latitude: number;
  longitude: number;
}

export interface TpsLocation extends Coordinate {
  id: string;
  name: string;
  address: string;
  wasteTypes: string[];
  hours: string;
}

export interface RankedTps extends TpsLocation {
  distanceKm: number | null; // null selama posisi user belum diketahui
}

export type LocationStatus = "loading" | "ready" | "denied" | "error";
