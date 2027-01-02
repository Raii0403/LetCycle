import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors } from "@/constants/colors";
import { Feather } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

// Ditampilkan saat daftar kosong: penjelasan singkat dan ajakan.
export function EmptyState({
  icon = "inbox",
  title,
  message,
  actionLabel,
  onAction,
}: {
  icon?: keyof typeof Feather.glyphMap;
  title: string;
  message?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <View style={styles.box}>
      <View style={styles.icon}>
        <Feather name={icon} size={26} color={colors.teal} />
      </View>
      <AppText variant="h3" style={styles.text}>
        {title}
      </AppText>
      {message ? (
        <AppText color={colors.muted} style={styles.text}>
          {message}
        </AppText>
      ) : null}
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} style={styles.button} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  box: { alignItems: "center", gap: 8, paddingVertical: 28, paddingHorizontal: 12 },
  icon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginBottom: 4,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.soft,
  },
  text: { textAlign: "center" },
  button: { marginTop: 8, alignSelf: "stretch" },
});
