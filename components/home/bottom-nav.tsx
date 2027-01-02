import { colors } from "@/constants/colors";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Lima tab utama, sama dengan aplikasi utama LetCycle.
const tabs = [
  { label: "Beranda", href: "/", icon: "home-outline" },
  { label: "Lokasi", href: "/location", icon: "map-marker-outline" },
  { label: "Marketplace", href: "/marketplace", icon: "shopping-outline" },
  { label: "Setoran", href: "/deposits", icon: "recycle-variant" },
  { label: "Akun", href: "/account", icon: "account-outline" },
] as const;

// Navigasi utama dipasang di _layout sehingga tetap terlihat di semua halaman.
export function BottomNav() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();
  // Layar sempit: label dikecilkan sedikit agar "Marketplace" muat utuh.
  const narrow = useWindowDimensions().width < 400;

  function openTab(href: (typeof tabs)[number]["href"]) {
    if (pathname === href) return;
    // Tutup dulu halaman yang dibuka dengan push (detail barang, notifikasi), lalu ganti tab.
    if (router.canDismiss()) router.dismissAll();
    router.replace(href);
  }

  return (
    <View accessibilityRole="tablist" style={[styles.bar, { paddingBottom: insets.bottom }]}>
      {tabs.map((tab) => {
        const active = pathname === tab.href;
        const color = active ? colors.navActive : colors.navInactive;
        return (
          <Pressable
            key={tab.href}
            accessibilityRole="tab"
            accessibilityLabel={tab.label}
            accessibilityState={{ selected: active }}
            style={styles.tab}
            onPress={() => openTab(tab.href)}
          >
            <MaterialCommunityIcons name={tab.icon} size={24} color={color} />
            <Text
              numberOfLines={1}
              maxFontSizeMultiplier={1.05}
              style={[styles.label, narrow && styles.labelNarrow, { color }, active && styles.labelActive]}
            >
              {tab.label}
            </Text>
            <View style={[styles.indicator, active && styles.indicatorActive]} />
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: "row",
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  tab: {
    flex: 1,
    height: 76,
    paddingTop: 6,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
  },
  label: { fontSize: 12, fontWeight: "500" },
  labelNarrow: { fontSize: 11, letterSpacing: -0.2 },
  labelActive: { fontWeight: "700" },
  indicator: { width: 18, height: 3, marginTop: 3, borderRadius: 2, backgroundColor: "transparent" },
  indicatorActive: { backgroundColor: colors.navIndicator },
});
