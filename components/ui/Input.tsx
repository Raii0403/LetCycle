import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";
import { StyleSheet, TextInput, View, type TextInputProps } from "react-native";

// Kolom isian dengan label, keterangan, dan pesan salah.
export function Input({
  label,
  helper,
  error,
  multiline,
  style,
  ...props
}: TextInputProps & { label: string; helper?: string; error?: string }) {
  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <TextInput
        accessibilityLabel={label}
        placeholderTextColor={colors.muted}
        maxFontSizeMultiplier={1.3}
        multiline={multiline}
        {...props}
        style={[styles.input, multiline && styles.multiline, error ? styles.invalid : null, style]}
      />
      {error ? (
        <AppText variant="small" color={colors.danger} accessibilityRole="alert">
          {error}
        </AppText>
      ) : helper ? (
        <AppText variant="small" color={colors.muted}>
          {helper}
        </AppText>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 7 },
  input: {
    minHeight: 54,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#CFD8CC",
    borderRadius: 18,
    color: colors.text,
    backgroundColor: colors.card,
    fontFamily: fonts.regular,
    fontSize: 15,
  },
  multiline: { minHeight: 104, textAlignVertical: "top" },
  invalid: { borderColor: colors.danger },
});
