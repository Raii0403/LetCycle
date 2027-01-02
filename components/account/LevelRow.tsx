import { LevelPlant } from "@/components/art/LevelPlant";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { getLevelIndex, levels } from "@/constants/levels";
import { formatNumber } from "@/utils/format";
import { StyleSheet, View } from "react-native";

// Empat level dengan gambar tanaman. Level saat ini diberi kotak hijau terang.
export function LevelRow({ points }: { points: number }) {
  const current = getLevelIndex(points);
  return (
    <View style={styles.row}>
      {levels.map((level, index) => {
        const active = index === current;
        return (
          <View
            key={level.name}
            accessibilityLabel={`Level ${level.name}, mulai ${level.minPoints} poin${active ? ", level kamu" : ""}`}
            style={[styles.level, active && styles.active]}
          >
            <LevelPlant level={index} />
            <AppText
              variant="caption"
              color={active ? colors.teal : colors.onTeal}
              maxFontSizeMultiplier={1.1}
              style={styles.name}
            >
              {level.name}
            </AppText>
            <AppText variant="caption" color={active ? colors.teal : colors.onTeal}>
              {formatNumber(level.minPoints)}
            </AppText>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: 4, marginTop: 18 },
  level: { flex: 1, alignItems: "center", paddingVertical: 10, borderRadius: 22 },
  active: { backgroundColor: colors.accent },
  name: { marginTop: 8, marginBottom: 4 },
});
