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
export function TpsListItem({
  point,
  isNearest,
  isSelected,
  onPress,
}: {
  point: RankedTps;
  isNearest: boolean;
  isSelected: boolean;
  onPress: () => void;
}) {
  // 2.4 MAIN RENDER
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: isSelected }}
      accessibilityLabel={`Lihat ${point.name} di peta`}
      onPress={onPress}
      style={[styles.item, isNearest && styles.nearest, isSelected && styles.selected]}
    >
      <Ionicons name="location-outline" size={20} color={colors.green} />
      <View style={styles.details}>
        {isNearest ? <Text style={styles.badge}>TERDEKAT</Text> : null}
        <Text style={styles.name}>{point.name}</Text>
        <Text style={styles.text}>{point.address}</Text>
        {point.wasteTypes.length > 0 ? (
          <Text style={styles.text}>Menerima: {point.wasteTypes.join(", ")}</Text>
        ) : null}
        {point.hours ? <Text style={styles.hours}>{point.hours}</Text> : null}
      </View>
      {point.distanceKm !== null ? (
        <Text style={styles.distance}>{formatDistance(point.distanceKm)}</Text>
      ) : null}
    </Pressable>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "transparent",
    backgroundColor: colors.white,
  },
  nearest: { backgroundColor: colors.mint },
  selected: { borderColor: colors.green },
  details: { flex: 1, gap: 3 },
  badge: {
    alignSelf: "flex-start",
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
    overflow: "hidden",
    backgroundColor: colors.gold,
    color: colors.deepForest,
    fontSize: 9,
    fontWeight: "800",
  },
  name: { color: colors.deepForest, fontSize: 13, fontWeight: "800" },
  text: { color: colors.muted, fontSize: 11 },
  hours: { color: colors.green, fontSize: 11, fontWeight: "700" },
  distance: { color: colors.forest, fontSize: 12, fontWeight: "800" },
});
