/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 RETURN
 */

// 1.1 IMPORT SECTION
import { locationService } from "@/services/LocationService";
import type { Coordinate, LocationStatus } from "@/types/location";
import type { LocationObject } from "expo-location";
import { useCallback, useEffect, useMemo, useState } from "react";

type LocationResult =
  | { status: "ready"; location: LocationObject; placeName: string | null }
  | { status: "denied"; canAskAgain: boolean }
  | { status: "error"; message: string };

// Minta izin -> cek status -> ambil posisi -> nama tempat. Belum menyentuh state.
// Dengan ask = false, dialog izin tidak dimunculkan; cukup melihat izin yang sudah ada.
async function readLocation(ask: boolean): Promise<LocationResult> {
  try {
    const permission = ask
      ? await locationService.requestPermission()
      : await locationService.getPermission();
    if (permission.status !== "granted") {
      return { status: "denied", canAskAgain: permission.canAskAgain };
    }

    const location = await locationService.getCurrentPosition();
    const placeName = await locationService.getPlaceName(location.coords);
    return { status: "ready", location, placeName };
  } catch (error) {
    // Misalnya GPS dimatikan.
    return {
      status: "error",
      message: error instanceof Error ? error.message : "Lokasi belum bisa diambil.",
    };
  }
}

// 1.2 EXPORT FUNCTION
// Posisi user. Dibaca otomatis jika izinnya sudah ada; selain itu menunggu tombol (`refresh`).
export function useUserLocation() {
  // 2.1 STATE
  const [location, setLocation] = useState<LocationObject | null>(null);
  const [placeName, setPlaceName] = useState<string | null>(null);
  const [status, setStatus] = useState<LocationStatus>("idle");
  const [canAskAgain, setCanAskAgain] = useState(true);
  const [error, setError] = useState("");

  const coordinate = useMemo<Coordinate | null>(
    () =>
      location
        ? { latitude: location.coords.latitude, longitude: location.coords.longitude }
        : null,
    [location],
  );

  // 2.2 FUNCTION
  const applyResult = useCallback((result: LocationResult) => {
    setStatus(result.status);
    if (result.status === "ready") {
      setLocation(result.location);
      setPlaceName(result.placeName);
    } else if (result.status === "denied") {
      setCanAskAgain(result.canAskAgain);
      setLocation(null);
      setPlaceName(null);
    } else {
      setError(result.message); // Posisi lama (bila ada) tetap dipertahankan.
    }
  }, []);

  async function refresh() {
    setStatus("loading");
    applyResult(await readLocation(true));
  }

  useEffect(() => {
    let isMounted = true;
    async function loadOnOpen() {
      const result = await readLocation(false); // try/catch ada di dalam readLocation
      if (isMounted && result.status === "ready") applyResult(result);
    }
    void loadOnOpen();
    return () => {
      isMounted = false;
    };
  }, [applyResult]);

  // 2.3 RETURN
  return { coordinate, placeName, status, canAskAgain, error, refresh };
}
