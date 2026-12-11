/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { LocationStatusView } from "@/components/location/LocationStatusView";
import { colors } from "@/constants/colors";
import { useNearestTps } from "@/hooks/useNearestTps";
import { useUserLocation } from "@/hooks/useUserLocation";
import { formatDistance } from "@/utils/distance";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

// 1.2 EXPORT FUNCTION
// Kartu "Lokasi Kamu" di Home: nama tempat, koordinat, dan TPS terdekat.
export function LocationCard() {
  // 2.1 STATE
  const router = useRouter();
  const { location, coordinate, placeName, status, canAskAgain, error, refresh } =
    useUserLocation();
  const { nearest } = useNearestTps(coordinate);

  // 2.4 MAIN RENDER
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Ionicons name="locate-outline" size={18} color={colors.green} />
        <Text style={styles.title}>Lokasi Kamu</Text>
        {status === "ready" ? (
          <Pressable accessibilityRole="button" hitSlop={8} onPress={() => void refresh()}>
            <Text style={styles.refresh}>Perbarui</Text>
          </Pressable>
        ) : null}
      </View>

      <LocationStatusView
        status={status}
        error={error}
        canAskAgain={canAskAgain}
        onRetry={() => void refresh()}
      />

      {location ? (
        <View>
          <Text style={styles.place}>{placeName ?? "Nama tempat tidak tersedia"}</Text>
          <Text style={styles.coordinates}>
            {location.coords.latitude.toFixed(6)}, {location.coords.longitude.toFixed(6)}
          </Text>
        </View>
      ) : null}

      {nearest && nearest.distanceKm !== null ? (
        <View style={styles.nearest}>
          <Text style={styles.nearestLabel}>TPS TERDEKAT</Text>
          <Text style={styles.nearestName}>{nearest.name}</Text>
          <Text style={styles.nearestDistance}>{formatDistance(nearest.distanceKm)}</Text>
        </View>
      ) : null}

      <Pressable
        accessibilityRole="button"
        style={styles.button}
        onPress={() => router.replace("/location")}
      >
        <Text style={styles.buttonText}>Lihat di Peta</Text>
      </Pressable>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  card: {
    gap: 10,
    padding: 14,
    borderRadius: 19,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: "#E9EEE5",
  },
  header: { flexDirection: "row", alignItems: "center", gap: 8 },
  title: { flex: 1, color: colors.ink, fontSize: 15, fontWeight: "800" },
  refresh: { color: colors.green, fontSize: 12, fontWeight: "800" },
  place: { color: colors.ink, fontSize: 14, fontWeight: "700" },
  coordinates: { color: colors.muted, fontSize: 10, marginTop: 2 },
  nearest: { padding: 10, borderRadius: 13, backgroundColor: colors.mint, gap: 2 },
  nearestLabel: { color: colors.green, fontSize: 9, fontWeight: "800", letterSpacing: 1 },
  nearestName: { color: colors.deepForest, fontSize: 13, fontWeight: "800" },
  nearestDistance: { color: colors.ink, fontSize: 11 },
  button: {
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: colors.forest,
  },
  buttonText: { color: colors.white, fontWeight: "800" },
});
