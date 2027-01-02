/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 */

// 1.1 IMPORT SECTION
import { MapArt } from "@/components/art/MapArt";
import type { NearbyMapProps } from "@/components/location/nearbyMapProps";

// 1.2 EXPORT FUNCTION
// Versi web: react-native-maps tidak mendukung web, jadi yang tampil gambar peta.
export function NearbyTpsMap(_props: NearbyMapProps) {
  return <MapArt />;
}
