import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors } from "@/constants/colors";
import { StyleSheet, View } from "react-native";

// Pesan gagal dengan tombol coba lagi.
export function ErrorMessage({ message, onRetry }: { message: string; onRetry: () => void }) {
  return (
    <View accessibilityRole="alert" style={styles.box}>
      <AppText color={colors.danger} style={styles.text}>
        {message}
      </AppText>
      <Button kind="outline" icon="refresh-cw" label="Coba lagi" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({
  box: { gap: 14, paddingVertical: 20 },
  text: { textAlign: "center" },
});
