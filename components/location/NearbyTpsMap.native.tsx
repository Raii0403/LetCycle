/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import type { NearbyMapProps } from "@/components/location/nearbyMapProps";
import { colors } from "@/constants/colors";
import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { StyleSheet, View } from "react-native";
import MapView, { Marker } from "react-native-maps";
import { MapUnavailable } from "@/components/MapUnavailable";
import { canShowNativeMap } from "@/utils/mapsAvailable";

// Area awal peta (Kota Malang) sebelum posisi user diketahui.
const INITIAL_REGION = { latitude: -7.96, longitude: 112.628, latitudeDelta: 0.1, longitudeDelta: 0.1 };
// Di Android pinColor hanya memakai rona warna, jadi tiga warna ini dipilih berbeda rona.
const USER_PIN = "#174A4A";

// 1.2 EXPORT FUNCTION
// Peta Android/iOS. Versi web ada di NearbyTpsMap.tsx.
export function NearbyTpsMap(props: NearbyMapProps) {
  // APK tanpa API key Google Maps: tampilkan pengganti agar tidak crash.
  if (!canShowNativeMap) return <MapUnavailable />;
  return <NativeNearbyMap {...props} />;
}

function NativeNearbyMap({ ref, points, userCoordinate, nearestId, onSelect }: NearbyMapProps) {
  // 2.1 STATE
  const mapRef = useRef<MapView>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // 2.2 FUNCTION
  useImperativeHandle(
    ref,
    () => ({
      focusOn({ latitude, longitude }) {
        mapRef.current?.animateToRegion(
          { latitude, longitude, latitudeDelta: 0.012, longitudeDelta: 0.012 },
          500,
        );
      },
    }),
    [],
  );

  // Setelah posisi user didapat, zoom peta agar posisi user dan semua TPS terlihat.
  useEffect(() => {
    if (!isMapReady || !userCoordinate) return;
    mapRef.current?.fitToCoordinates([userCoordinate, ...points], {
      edgePadding: { top: 60, right: 40, bottom: 40, left: 40 },
      animated: true,
    });
  }, [isMapReady, points, userCoordinate]);

  // 2.4 MAIN RENDER
  return (
    <View style={styles.container}>
      <MapView
        ref={mapRef}
        style={styles.map}
        initialRegion={INITIAL_REGION}
        toolbarEnabled={false}
        onMapReady={() => setIsMapReady(true)}
      >
        {points.map((point) => {
          const color = point.id === nearestId ? colors.gold : colors.green;
          return (
            <Marker
              // Warna ikut di key agar marker dipasang ulang saat TPS terdekat berganti.
              key={`${point.id}-${color}`}
              coordinate={{ latitude: point.latitude, longitude: point.longitude }}
              title={point.name}
              description={point.address}
              pinColor={color}
              onPress={() => onSelect(point.id)}
            />
          );
        })}
        {userCoordinate ? (
          <Marker coordinate={userCoordinate} title="Posisi kamu" pinColor={USER_PIN} />
        ) : null}
      </MapView>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: { height: 280, borderRadius: 16, overflow: "hidden", backgroundColor: colors.mint },
  map: { flex: 1 },
});
