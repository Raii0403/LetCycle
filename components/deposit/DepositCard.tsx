import { MaterialArt, materialColor } from "@/components/art/MaterialArt";
import { AppText } from "@/components/ui/AppText";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { colors } from "@/constants/colors";
import { commonStyles } from "@/styles/common";
import type { DepositRow } from "@/types/home";
import { formatDate, formatKg, formatRupiah } from "@/utils/format";
import { Pressable, StyleSheet, View } from "react-native";

// Satu kartu setoran. Diketuk untuk melihat rinciannya.
export function DepositCard({
  deposit,
  depositor,
  onPress,
}: {
  deposit: DepositRow;
  depositor?: string; // nama penyetor, hanya di Panel Admin
  onPress: () => void;
}) {
  const waiting = deposit.status === "menunggu";
  // Setoran yang ditolak menampilkan alasannya, yang lain menampilkan tanggal.
  const caption =
    deposit.status === "ditolak" && deposit.admin_note
      ? deposit.admin_note
      : formatDate(deposit.created_at);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Setoran ${deposit.category_name} ${formatKg(deposit.weight_kg)}`}
      style={styles.card}
      onPress={onPress}
    >
      <View style={[styles.art, { backgroundColor: materialColor(deposit.category_name) }]}>
        <MaterialArt name={deposit.category_name} size={60} />
      </View>
      <View style={styles.body}>
        <View style={commonStyles.spread}>
          <AppText variant="h3">{formatKg(deposit.weight_kg)}</AppText>
          <AppText variant="strong">
            {waiting ? "± " : ""}
            {formatRupiah(deposit.amount)}
          </AppText>
        </View>
        <AppText variant="label" numberOfLines={1}>
          {deposit.category_name}
          {depositor ? ` dari ${depositor}` : ""}
        </AppText>
        <View style={commonStyles.spread}>
          <AppText variant="small" color={colors.muted} numberOfLines={2} style={commonStyles.flex}>
            {caption}
          </AppText>
          <StatusBadge status={deposit.status} />
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: "row", borderRadius: 24, overflow: "hidden", backgroundColor: colors.card },
  art: { width: 92, minHeight: 108, alignItems: "center", justifyContent: "center" },
  body: { flex: 1, minWidth: 0, gap: 2, paddingHorizontal: 16, paddingVertical: 12, justifyContent: "center" },
});
