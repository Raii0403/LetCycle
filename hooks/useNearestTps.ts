/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.3 RETURN
 */

// 1.1 IMPORT SECTION
import { tpsLocations } from "@/constants/tpsLocations";
import { useHomeData } from "@/context/HomeDataContext";
import type { CollectionPointRow } from "@/types/home";
import type { Coordinate, RankedTps, TpsLocation } from "@/types/location";
import { haversineKm } from "@/utils/distance";
import { useMemo } from "react";

// Mengubah baris Supabase (ditambah admin) menjadi bentuk TpsLocation.
function toTpsLocation(row: CollectionPointRow): TpsLocation {
  return {
    id: row.id,
    name: row.name,
    address: row.address,
    latitude: row.latitude,
    longitude: row.longitude,
    wasteTypes: [],
    hours: "",
  };
}

// 1.2 EXPORT FUNCTION
// Gabungkan TPS contoh dengan tempat yang ditambah admin, hitung jarak Haversine ke tiap TPS lalu urutkan dari yang terdekat.
export function useNearestTps(coordinate: Coordinate | null) {
  // 2.1 STATE
  const { points } = useHomeData();
  const allPoints = useMemo<TpsLocation[]>(
    () => [...tpsLocations, ...points.map(toTpsLocation)],
    [points],
  );
  const rankedPoints = useMemo<RankedTps[]>(
    () =>
      allPoints
        .map((point) => ({
          ...point,
          distanceKm: coordinate ? haversineKm(coordinate, point) : null,
        }))
        .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0)),
    [coordinate, allPoints],
  );

  // 2.3 RETURN
  return { allPoints, rankedPoints, nearest: coordinate ? rankedPoints[0] : null };
}
