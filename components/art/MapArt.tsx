import { colors } from "@/constants/colors";
import { StyleSheet, View } from "react-native";
import Svg, { Circle, Path, Rect } from "react-native-svg";

// Gambar peta: pengganti saat Google Maps tidak tersedia (web, atau APK tanpa API key).
export function MapArt() {
  return (
    <View accessibilityElementsHidden style={styles.box}>
      <Svg width="100%" height="100%" viewBox="0 0 390 300" preserveAspectRatio="xMidYMid slice">
        <Rect width={390} height={300} fill="#DFE8D5" />
        <Path d="M10 66H64L74 104H10ZM130 30H230V80H134ZM270 30H370V76H282Z" fill={colors.accent} />
        <Path
          d="M0 160C60 130 70 210 140 222C230 236 240 130 390 128"
          stroke="#9CCAC6"
          strokeWidth={34}
          fill="none"
        />
        <Path
          d="M0 42L390 4M0 114L390 86M0 268L390 250M95 8L118 300M188 90L200 300M258 20L294 300"
          stroke={colors.white}
          strokeWidth={14}
        />
        <Path
          d="M206 184C178 148 156 128 156 102A50 50 0 0 1 256 102C256 128 234 148 206 184Z"
          fill={colors.teal}
        />
        <Circle cx={206} cy={100} r={26} fill={colors.accent} />
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({ box: { flex: 1 } });
