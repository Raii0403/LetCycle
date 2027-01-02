/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 */

// 1.1 IMPORT SECTION
import { useHomeData } from "@/context/HomeDataContext";
import type { Coordinate, RankedPoint } from "@/types/location";
import { haversineKm } from "@/utils/distance";
import { useMemo } from "react";

// 1.2 EXPORT FUNCTION
// Hitung jarak Haversine ke tiap tempat setor, lalu urutkan dari yang terdekat.
// Sebelum posisi user diketahui, urutannya sesuai database.
export function useNearestPoints(coordinate: Coordinate | null): RankedPoint[] {
  const { points } = useHomeData();
  return useMemo(
    () =>
      points
        .map((point) => ({
          ...point,
          distanceKm: coordinate ? haversineKm(coordinate, point) : null,
        }))
        .sort((a, b) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0)),
    [coordinate, points],
  );
}
