import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { Feather, Ionicons } from "@expo/vector-icons";
import { Pressable, StyleSheet } from "react-native";

// Satu baris menu di layar Akun. "store" diambil dari Ionicons karena tidak ada di Feather.
export function MenuItem({
  icon,
  label,
  info,
  danger = false,
  last = false,
  onPress,
}: {
  icon: keyof typeof Feather.glyphMap | "store";
  label: string;
  info?: string; // keterangan kecil di kanan
  danger?: boolean;
  last?: boolean; // baris terakhir tidak memakai garis
  onPress: () => void;
}) {
  const color = danger ? colors.danger : colors.teal;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[styles.item, last && styles.last]}
      onPress={onPress}
    >
      {icon === "store" ? (
        <Ionicons name="storefront-outline" size={21} color={color} />
      ) : (
        <Feather name={icon} size={20} color={color} />
      )}
      <AppText color={danger ? colors.danger : colors.text} style={styles.label}>
        {label}
      </AppText>
      {info ? (
        <AppText variant="small" color={colors.muted}>
          {info}
        </AppText>
      ) : null}
      <Feather name="chevron-right" size={20} color={colors.muted} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    minHeight: 60,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
  last: { borderBottomWidth: 0 },
  label: { flex: 1 },
});
