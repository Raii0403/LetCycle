import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { Feather } from "@expo/vector-icons";
import { useRouter, type Href } from "expo-router";
import type { ReactNode } from "react";
import { Pressable, StyleSheet, View } from "react-native";

// Halaman bisa dibuka langsung dari tautan atau notifikasi, jadi belum tentu ada layar sebelumnya.
export function useGoBack(fallback: Href = "/") {
  const router = useRouter();
  return () => {
    if (router.canGoBack()) router.back();
    else router.replace(fallback);
  };
}

// Judul halaman dengan tombol kembali.
export function ScreenHeader({
  title,
  color = colors.text,
  large = false,
  fallback,
  right,
}: {
  title: string;
  large?: boolean; // judul besar di atas ilustrasi
  color?: string;
  fallback?: Href; // tujuan jika tidak ada layar sebelumnya
  right?: ReactNode;
}) {
  const goBack = useGoBack(fallback);
  return (
    <View style={styles.row}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Kembali"
        style={styles.back}
        onPress={goBack}
      >
        <Feather name="chevron-left" size={26} color={color} />
      </Pressable>
      <AppText variant={large ? "h1" : "h2"} color={color} accessibilityRole="header" style={styles.title}>
        {title}
      </AppText>
      {right}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { minHeight: 48, flexDirection: "row", alignItems: "center", marginLeft: -10 },
  back: { width: 48, height: 48, alignItems: "center", justifyContent: "center" },
  title: { flex: 1 },
});
