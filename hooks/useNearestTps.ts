/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.3 RETURN
 */

// 1.1 IMPORT SECTION
import { tpsLocations } from "@/constants/tpsLocations";
import type { Coordinate, RankedTps } from "@/types/location";
import { haversineKm } from "@/utils/distance";
import { useMemo } from "react";

// 1.2 EXPORT FUNCTION
// Hitung jarak Haversine ke tiap TPS lalu urutkan dari yang terdekat.
export function useNearestTps(coordinate: Coordinate | null) {
  // 2.1 STATE
  const rankedPoints = useMemo<RankedTps[]>(
    () =>
      tpsLocations
        .map((point) => ({
          ...point,
          distanceKm: coordinate ? haversineKm(coordinate, point) : null,
        }))
        .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0)),
    [coordinate],
  );

  // 2.3 RETURN
  return { rankedPoints, nearest: coordinate ? rankedPoints[0] : null };
}
