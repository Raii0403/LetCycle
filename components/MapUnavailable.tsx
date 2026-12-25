import { colors } from "@/constants/colors";
import { StyleSheet, Text, View } from "react-native";

// Pengganti peta saat API key Google Maps belum dipasang di APK.
export function MapUnavailable({ height = 120 }: { height?: number }) {
  return (
    <View style={[styles.box, { minHeight: height }]}>
      <Text style={styles.text}>
        Peta belum aktif di versi APK ini. Gunakan tombol arah pada daftar TPS untuk membuka Google Maps.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  box: { borderRadius: 16, padding: 16, justifyContent: "center", backgroundColor: colors.mint },
  text: { color: colors.muted, fontSize: 12, textAlign: "center" },
});
