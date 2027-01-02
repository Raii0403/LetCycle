/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT DEFAULT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 CONDITIONAL RENDERING
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { ErrorMessage } from "@/components/ErrorMessage";
import { LocationStatusView } from "@/components/location/LocationStatusView";
import type { NearbyMapHandle } from "@/components/location/nearbyMapProps";
import { NearbyTpsMap } from "@/components/location/NearbyTpsMap";
import { TpsDetailCard } from "@/components/location/TpsDetailCard";
import { TpsListItem } from "@/components/location/TpsListItem";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { useNearestTps } from "@/hooks/useNearestTps";
import { useUserLocation } from "@/hooks/useUserLocation";
import { locationService } from "@/services/LocationService";
import type { RankedTps } from "@/types/location";
import { Ionicons } from "@expo/vector-icons";
import { useRef, useState, type ComponentRef } from "react";
import { Platform, Pressable, RefreshControl, ScrollView, StyleSheet, Text, View } from "react-native";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
  // 2.1 STATE
  const { coordinate, status, canAskAgain, error, refresh } = useUserLocation();
  const { allPoints, rankedPoints, nearest } = useNearestTps(coordinate);
  const homeData = useHomeData(); // tempat pengumpulan yang ditambah admin
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [routeError, setRouteError] = useState("");
  const mapRef = useRef<NearbyMapHandle>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  // 2.2 FUNCTION
  function selectPoint(id: string) {
    const point = allPoints.find((item) => item.id === id);
    if (!point) return;
    setSelectedId(id);
    setRouteError("");
    mapRef.current?.focusOn(point);
    scrollRef.current?.scrollTo({ y: 0, animated: true }); // peta ada di paling atas
  }

  function focusMyLocation() {
    setSelectedId(null);
    if (coordinate) mapRef.current?.focusOn(coordinate);
    else void refresh();
  }

  async function openRoute(point: RankedTps) {
    setRouteError("");
    try {
      await locationService.openRoute(point, coordinate);
    } catch (openError) {
      setRouteError(openError instanceof Error ? openError.message : "Google Maps tidak dapat dibuka.");
    }
  }

  // 2.3 CONDITIONAL RENDERING
  const selected = rankedPoints.find((point) => point.id === selectedId) ?? null;
  const nearestId = nearest?.id ?? null;

  // 2.4 MAIN RENDER
  return (
    <ScrollView
      ref={scrollRef}
      style={styles.screen}
      contentContainerStyle={styles.content}
      refreshControl={
        <RefreshControl
          refreshing={homeData.refreshing}
          onRefresh={() => void homeData.refresh()}
          tintColor={colors.forest}
        />
      }
    >
      <View>
        <NearbyTpsMap
          ref={mapRef}
          points={allPoints}
          userCoordinate={coordinate}
          nearestId={nearestId}
          onSelect={selectPoint}
        />
        {Platform.OS !== "web" ? (
          <Pressable accessibilityRole="button" style={styles.myLocation} onPress={focusMyLocation}>
            <Ionicons name="locate" size={16} color={colors.green} />
            <Text style={styles.myLocationText}>Lokasi Saya</Text>
          </Pressable>
        ) : null}
      </View>

      <LocationStatusView
        status={status}
        error={error}
        canAskAgain={canAskAgain}
        onRetry={() => void refresh()}
      />

      {selected ? (
        <TpsDetailCard
          point={selected}
          onRoute={() => void openRoute(selected)}
          onClose={() => setSelectedId(null)}
        />
      ) : null}
      {routeError ? <Text accessibilityRole="alert" style={styles.error}>{routeError}</Text> : null}

      <Text style={styles.heading}>Bank sampah dan TPS ({rankedPoints.length})</Text>
      {homeData.error ? (
        <ErrorMessage message={homeData.error} onRetry={() => void homeData.retry()} />
      ) : null}
      {rankedPoints.map((point) => (
        <TpsListItem
          key={point.id}
          point={point}
          isNearest={point.id === nearestId}
          isSelected={point.id === selectedId}
          onPress={() => selectPoint(point.id)}
        />
      ))}
      <Text style={styles.note}>TPS bawaan adalah contoh (dummy), sisanya ditambah admin. Jarak dihitung garis lurus, bukan jarak jalan.</Text>
    </ScrollView>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paleMint },
  content: { width: "100%", maxWidth: 760, alignSelf: "center", gap: 12, padding: 16 },
  myLocation: {
    position: "absolute",
    top: 10,
    left: 10,
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: colors.white,
    elevation: 4,
  },
  myLocationText: { color: colors.green, fontSize: 12, fontWeight: "800" },
  heading: { color: colors.ink, fontSize: 15, fontWeight: "800", marginTop: 4 },
  error: { color: "#C0392B", fontSize: 12 },
  note: { color: colors.muted, fontSize: 10, lineHeight: 15 },
});
