import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import type { DepositStatus } from "@/types/home";
import type { ListingStatus, OrderStatus } from "@/types/shop";
import { StyleSheet, View } from "react-native";

const gray = { bg: colors.text, text: colors.white };
const yellow = { bg: colors.yellowStrong, text: colors.yellowText };
const green = { bg: colors.greenSoft, text: "#1F5A2B" };
const red = { bg: colors.dangerSoft, text: colors.danger };

// Satu tabel untuk semua status di aplikasi: barang, pesanan, dan setoran.
const statuses: Record<ListingStatus | OrderStatus | DepositStatus, { label: string; bg: string; text: string }> = {
  tersedia: { label: "Tersedia", ...green },
  dipesan: { label: "Dipesan", ...yellow },
  terjual: { label: "Terjual", ...gray },
  menunggu: { label: "Menunggu", ...yellow },
  siap_diambil: { label: "Siap diambil", bg: colors.accent, text: colors.teal },
  selesai: { label: "Selesai", ...green },
  ditolak: { label: "Ditolak", ...red },
  dibatalkan: { label: "Dibatalkan", ...gray },
};

export function StatusBadge({ status }: { status: keyof typeof statuses }) {
  const { label, bg, text } = statuses[status];
  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      <AppText variant="caption" color={text}>
        {label}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 14 },
});
