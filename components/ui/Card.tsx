import { colors } from "@/constants/colors";
import { StyleSheet, View, type ViewProps } from "react-native";

// Kotak putih bersudut bulat.
export function Card({ style, ...props }: ViewProps) {
  return <View {...props} style={[styles.card, style]} />;
}

const styles = StyleSheet.create({
  card: { padding: 18, borderRadius: 24, backgroundColor: colors.card },
});
