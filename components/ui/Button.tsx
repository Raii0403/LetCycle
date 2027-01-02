import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { Feather } from "@expo/vector-icons";
import { ActivityIndicator, Pressable, StyleSheet, type StyleProp, type ViewStyle } from "react-native";

// Warna latar, tulisan, dan garis untuk tiap jenis tombol.
const kinds = {
  primary: { bg: colors.teal, text: colors.white, border: colors.teal },
  accent: { bg: colors.accent, text: colors.teal, border: colors.accent },
  white: { bg: colors.white, text: colors.teal, border: colors.white },
  outline: { bg: "transparent", text: colors.teal, border: colors.teal },
  outlineAccent: { bg: "transparent", text: colors.accent, border: colors.accent },
  danger: { bg: "transparent", text: colors.danger, border: colors.danger },
} as const;

export function Button({
  label,
  onPress,
  kind = "primary",
  icon,
  right,
  loading = false,
  disabled = false,
  style,
}: {
  label: string;
  onPress: () => void;
  kind?: keyof typeof kinds;
  icon?: keyof typeof Feather.glyphMap;
  right?: string; // tulisan di sisi kanan, misalnya harga
  loading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const { bg, text, border } = kinds[kind];
  const blocked = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: blocked, busy: loading }}
      disabled={blocked}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: bg, borderColor: border },
        right ? styles.spread : null,
        (pressed || blocked) && styles.faded,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={text} />
      ) : (
        <>
          {icon ? <Feather name={icon} size={20} color={text} /> : null}
          <AppText variant="strong" color={text} style={styles.label}>
            {label}
          </AppText>
          {right ? (
            <AppText variant="strong" color={colors.accent}>
              {right}
            </AppText>
          ) : null}
        </>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 54,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 27,
    borderWidth: 1.5,
  },
  spread: { justifyContent: "space-between" },
  faded: { opacity: 0.6 },
  label: { textAlign: "center", flexShrink: 1 },
});
