import { AppText } from "@/components/ui/AppText";
import { RoundButton } from "@/components/ui/RoundButton";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";
import { formatDecimal, parseDecimal } from "@/utils/format";
import { StyleSheet, TextInput, View } from "react-native";

const STEP = 0.5;
export const MAX_WEIGHT = 1000; // sama dengan batas di database

// Pesan salah untuk isian berat. Kosong berarti benar.
export function checkWeight(text: string): string {
  const weight = parseDecimal(text);
  if (!text.trim() || !Number.isFinite(weight) || weight <= 0) return "Berat harus lebih dari 0 kg.";
  if (weight > MAX_WEIGHT) return "Berat paling banyak 1.000 kg.";
  return "";
}

// Berat dengan tombol kurang dan tambah 0,5 kg. Angkanya juga bisa diketik.
export function WeightStepper({
  value,
  onChange,
  color,
}: {
  value: string;
  onChange: (value: string) => void;
  color: string;
}) {
  const weight = parseDecimal(value) || 0;

  function change(step: number) {
    const next = Math.min(Math.max(weight + step, STEP), MAX_WEIGHT);
    onChange(formatDecimal(next));
  }

  return (
    <View style={styles.row}>
      <RoundButton
        icon="minus"
        label="Kurangi berat"
        size={56}
        background={colors.accent}
        disabled={weight <= STEP}
        onPress={() => change(-STEP)}
      />
      <View style={styles.middle}>
        <TextInput
          accessibilityLabel="Berat dalam kilogram"
          value={value}
          onChangeText={onChange}
          keyboardType="decimal-pad"
          maxLength={6}
          selectTextOnFocus
          maxFontSizeMultiplier={1.1}
          style={[styles.input, { color, width: 18 + Math.max(value.replace(",", "").length, 1) * 26 + (value.includes(",") ? 12 : 0) }]}
        />
        <AppText variant="h3" color={color}>
          kg
        </AppText>
      </View>
      <RoundButton
        icon="plus"
        label="Tambah berat"
        size={56}
        background={colors.accent}
        disabled={weight >= MAX_WEIGHT}
        onPress={() => change(STEP)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  middle: { flexShrink: 1, flexDirection: "row", alignItems: "center", justifyContent: "center" },
  input: {
    flexShrink: 1,
    minHeight: 60,
    padding: 0,
    textAlign: "center",
    fontFamily: fonts.display,
    fontSize: 42,
  },
});
