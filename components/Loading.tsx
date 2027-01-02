import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { ActivityIndicator, StyleSheet, View } from "react-native";

export function Loading({ message = "Memuat..." }: { message?: string }) {
  return (
    <View accessibilityRole="progressbar" style={styles.box}>
      <ActivityIndicator size="large" color={colors.teal} />
      <AppText color={colors.muted}>{message}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", justifyContent: "center", gap: 12, paddingVertical: 32 },
});
