import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { Pressable, StyleSheet, View } from "react-native";

export function Chip({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ selected }}
      style={[styles.chip, selected && styles.selected]}
      onPress={onPress}
    >
      <AppText variant="label" color={selected ? colors.white : colors.text}>
        {label}
      </AppText>
    </Pressable>
  );
}

// Deretan chip dari sebuah array. Pindah baris sendiri jika layarnya sempit.
export function ChipRow<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <View style={styles.row}>
      {options.map((option) => (
        <Chip key={option} label={option} selected={option === value} onPress={() => onChange(option)} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", flexWrap: "wrap", columnGap: 6, rowGap: 8 },
  chip: {
    minHeight: 44,
    minWidth: 48,
    alignItems: "center",
    paddingHorizontal: 13,
    justifyContent: "center",
    borderRadius: 22,
    backgroundColor: colors.soft,
  },
  selected: { backgroundColor: colors.teal },
});
