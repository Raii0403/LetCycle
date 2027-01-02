/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { colors } from "@/constants/colors";
import type { RankedTps } from "@/types/location";
import { formatDistance } from "@/utils/distance";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

// 1.2 EXPORT FUNCTION
// Detail TPS yang dipilih dari marker atau daftar.
export function TpsDetailCard({
  point,
  onRoute,
  onClose,
}: {
  point: RankedTps;
  onRoute: () => void;
  onClose: () => void;
}) {
  // 2.4 MAIN RENDER
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>{point.name}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel="Tutup detail" hitSlop={10} onPress={onClose}>
          <Ionicons name="close" size={20} color={colors.muted} />
        </Pressable>
      </View>
      <Text style={styles.text}>{point.address}</Text>
      {point.wasteTypes.length > 0 ? (
        <Text style={styles.text}>Menerima: {point.wasteTypes.join(", ")}</Text>
      ) : null}
      {point.hours ? <Text style={styles.text}>Jam buka {point.hours}</Text> : null}
      {point.distanceKm !== null ? (
        <Text style={styles.text}>Jarak {formatDistance(point.distanceKm)}</Text>
      ) : null}
      <Pressable accessibilityRole="button" style={styles.button} onPress={onRoute}>
        <Ionicons name="navigate" size={16} color={colors.white} />
        <Text style={styles.buttonText}>Rute</Text>
      </Pressable>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  card: {
    gap: 4,
    padding: 14,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: colors.green,
    backgroundColor: colors.white,
  },
  header: { flexDirection: "row", alignItems: "center", gap: 10 },
  name: { flex: 1, color: colors.deepForest, fontSize: 15, fontWeight: "800" },
  text: { color: colors.ink, fontSize: 12 },
  button: {
    marginTop: 8,
    minHeight: 44,
    flexDirection: "row",
    gap: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
    backgroundColor: colors.forest,
  },
  buttonText: { color: colors.white, fontWeight: "800" },
});
