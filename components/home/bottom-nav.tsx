import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";
import { Feather } from "@expo/vector-icons";
import { usePathname, useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Lima tab utama.
const tabs = [
  { label: "Beranda", href: "/", icon: "home" },
  { label: "Lokasi", href: "/location", icon: "map-pin" },
  { label: "Marketplace", href: "/marketplace", icon: "shopping-bag" },
  { label: "Setoran", href: "/deposits", icon: "refresh-ccw" },
  { label: "Akun", href: "/account", icon: "user" },
] as const;

// Navigasi bawah, dipasang di _layout. Hanya tampil di lima layar tab;
// layar lain (form, keranjang, detail) memakai tombol kembali.
export function BottomNav() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const pathname = usePathname();

  if (!tabs.some((tab) => tab.href === pathname)) return null;

  function openTab(href: (typeof tabs)[number]["href"]) {
    if (pathname === href) return;
    // Tutup dulu halaman yang dibuka dengan push, lalu ganti tab.
    if (router.canDismiss()) router.dismissAll();
    router.replace(href);
  }

  return (
    <View style={styles.background}>
      <View
        accessibilityRole="tablist"
        style={[styles.bar, { paddingBottom: Math.max(insets.bottom, 8) }]}
      >
        {tabs.map((tab) => {
          const active = pathname === tab.href;
          return (
            <Pressable
              key={tab.href}
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: active }}
              style={styles.tab}
              onPress={() => openTab(tab.href)}
            >
              <View style={[styles.pill, active && styles.pillActive]}>
                <Feather name={tab.icon} size={20} color={active ? colors.accent : colors.muted} />
              </View>
              <AppText
                numberOfLines={1}
                maxFontSizeMultiplier={1.05}
                color={active ? colors.teal : colors.muted}
                style={[styles.label, active && styles.labelActive]}
              >
                {tab.label}
              </AppText>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  background: { backgroundColor: colors.background },
  bar: {
    flexDirection: "row",
    paddingTop: 12,
    paddingHorizontal: 4,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.card,
  },
  tab: { flex: 1, minHeight: 56, alignItems: "center", gap: 4 },
  pill: { width: 54, height: 34, borderRadius: 17, alignItems: "center", justifyContent: "center" },
  pillActive: { backgroundColor: colors.teal },
  label: { fontFamily: fonts.medium, fontSize: 11, lineHeight: 16 },
  labelActive: { fontFamily: fonts.bold },
});
