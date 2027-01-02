import { colors } from "@/constants/colors";
import type { DepositRow } from "@/types/home";
import { formatDate, formatKg, formatNumber } from "@/utils/format";
import { Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Satu baris setoran, dipakai di Beranda, Setoran, dan Panel Admin.
// Tombol ubah dan hapus hanya tampil jika fungsinya diberikan.
export function DepositItem({
  deposit: d,
  owner,
  onEdit,
  onDelete,
}: {
  deposit: DepositRow;
  owner?: string; // nama penyetor, dipakai di Panel Admin
  onEdit?: () => void;
  onDelete?: () => void;
}) {
  return (
    <View style={styles.item}>
      <View style={styles.icon}>
        <Ionicons name="repeat-outline" size={17} color={colors.green} />
      </View>
      <View style={styles.details}>
        {owner ? <Text style={styles.owner}>{owner}</Text> : null}
        <Text style={styles.name}>
          {d.category_name} · {formatKg(Number(d.weight_kg))}
        </Text>
        <Text style={styles.meta}>
          Rp {formatNumber(d.amount)} · {formatNumber(d.points)} poin
          {d.bottle_count > 0 ? ` · ${d.bottle_count} botol` : ""}
        </Text>
        <Text style={styles.meta}>{formatDate(d.created_at)}</Text>
      </View>
      {onEdit ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Ubah setoran" style={styles.action} onPress={onEdit}>
          <Ionicons name="create-outline" size={18} color={colors.forest} />
        </Pressable>
      ) : null}
      {onDelete ? (
        <Pressable accessibilityRole="button" accessibilityLabel="Hapus setoran" style={styles.action} onPress={onDelete}>
          <Ionicons name="trash-outline" size={18} color={colors.danger} />
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    minHeight: 64,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: "#F5F8F1",
  },
  icon: {
    width: 32,
    height: 32,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#E4F0E2",
  },
  details: { flex: 1, gap: 3 },
  owner: { color: colors.green, fontSize: 11, fontWeight: "800" },
  name: { color: colors.deepForest, fontSize: 13, fontWeight: "700" },
  meta: { color: colors.muted, fontSize: 11 },
  action: { width: 40, height: 44, alignItems: "center", justifyContent: "center" },
});
