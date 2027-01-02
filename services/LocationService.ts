/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT CLASS
 *     2.2 FUNCTION
 */

// 1.1 IMPORT SECTION
import type { Coordinate } from "@/types/location";
import { routeUrl } from "@/utils/distance";
import * as Location from "expo-location";
import { Linking, Platform } from "react-native";

// 1.2 EXPORT CLASS
// Semua akses expo-location dan Google Maps. Tidak menyimpan state; state ada di hook.
export class LocationService {
  // 2.2 FUNCTION
  async requestPermission(): Promise<Location.LocationPermissionResponse> {
    try {
      return await Location.requestForegroundPermissionsAsync();
    } catch (error) {
      throw new Error("Izin lokasi tidak dapat diminta.", { cause: error });
    }
  }

  // Melihat izin tanpa memunculkan dialog.
  getPermission(): Promise<Location.LocationPermissionResponse> {
    return Location.getForegroundPermissionsAsync();
  }

  async getCurrentPosition(): Promise<Location.LocationObject> {
    try {
      return await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
    } catch (error) {
      throw new Error("Lokasi belum bisa diambil. Pastikan GPS aktif lalu coba lagi.", {
        cause: error,
      });
    }
  }

  // Koordinat -> "kelurahan, kecamatan, kota". Null bila tidak tersedia (mis. di web atau offline).
  async getPlaceName({ latitude, longitude }: Coordinate): Promise<string | null> {
    if (Platform.OS === "web") return null; // reverse geocoding tidak tersedia di web
    try {
      const [address] = await Location.reverseGeocodeAsync({ latitude, longitude });
      if (!address) return null;

      const parts = [address.district, address.city, address.subregion].filter(
        (part): part is string => !!part,
      );
      const uniqueParts = [...new Set(parts)];
      return uniqueParts.length > 0 ? uniqueParts.join(", ") : (address.region ?? address.name);
    } catch (error) {
      console.warn("Nama tempat tidak tersedia:", error);
      return null;
    }
  }

  async openRoute(destination: Coordinate, origin: Coordinate | null): Promise<void> {
    try {
      await Linking.openURL(routeUrl(destination, origin));
    } catch (error) {
      throw new Error("Google Maps tidak dapat dibuka.", { cause: error });
    }
  }
}

export const locationService = new LocationService();
