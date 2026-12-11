/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT TYPES
 */

// 1.1 IMPORT SECTION
import type { Coordinate, TpsLocation } from "@/types/location";
import type { Ref } from "react";

// 1.2 EXPORT TYPES
export interface NearbyMapHandle {
  focusOn: (coordinate: Coordinate) => void; // geser dan perbesar peta ke satu titik
}

export interface NearbyMapProps {
  ref?: Ref<NearbyMapHandle>;
  points: TpsLocation[];
  userCoordinate: Coordinate | null;
  nearestId: string | null;
  onSelect: (id: string) => void;
}
