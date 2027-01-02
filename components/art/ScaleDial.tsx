import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, Line, Path } from "react-native-svg";

const CENTER = 125;
const SCALES = [10, 50, 100, 500, 1000]; // angka terbesar di timbangan

// Skala terkecil yang masih cukup untuk beratnya.
export function getScaleMax(weight: number): number {
  return SCALES.find((max) => weight <= max) ?? SCALES[SCALES.length - 1];
}

// Titik pada jarak r dari pusat. Bagian 0 = kiri, 1 = kanan.
function point(part: number, r: number) {
  const angle = Math.PI * (1 - part);
  return { x: CENTER + r * Math.cos(angle), y: CENTER - r * Math.sin(angle) };
}

// Timbangan setengah lingkaran. Jarum bergerak mengikuti berat.
export function ScaleDial({ weight }: { weight: number }) {
  const max = getScaleMax(weight);
  const needle = point(Math.min(Math.max(weight / max, 0), 1), 96);
  return (
    <View style={styles.box}>
      <Svg width="100%" height="100%" viewBox="0 0 250 138">
        <Path d="M0 125A125 125 0 0 1 250 125Z" fill={colors.white} />
        {Array.from({ length: 11 }, (_, i) => {
          const major = i % 5 === 0; // garis 0, tengah, dan paling kanan lebih tebal
          const from = point(i / 10, major ? 92 : 100);
          const to = point(i / 10, 114);
          return (
            <Line
              key={i}
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={colors.teal}
              strokeWidth={major ? 5 : 3}
              strokeLinecap="round"
            />
          );
        })}
        <Line
          x1={CENTER}
          y1={CENTER}
          x2={needle.x}
          y2={needle.y}
          stroke={colors.danger}
          strokeWidth={6}
          strokeLinecap="round"
        />
        <Circle cx={CENTER} cy={CENTER} r={12.5} fill={colors.teal} />
      </Svg>
      <View style={styles.labels}>
        <AppText variant="caption" color={colors.muted}>0</AppText>
        <AppText variant="caption" color={colors.muted}>{max} kg</AppText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { width: "100%", maxWidth: 250, aspectRatio: 250 / 138, alignSelf: "center", marginBottom: 14 },
  labels: {
    position: "absolute",
    bottom: -12,
    left: 0,
    right: 0,
    flexDirection: "row",
    justifyContent: "space-between",
  },
});
