import { AppText } from "@/components/ui/AppText";
import { Sheet } from "@/components/ui/Sheet";
import { colors } from "@/constants/colors";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

// Kolom pilihan: diketuk, lalu daftar pilihannya muncul dari bawah.
export function Select({
  label,
  value,
  options,
  placeholder = "Pilih",
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  const [open, setOpen] = useState(false);
  return (
    <View style={styles.field}>
      <AppText variant="label">{label}</AppText>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${label}: ${value || placeholder}`}
        style={styles.box}
        onPress={() => setOpen(true)}
      >
        <AppText numberOfLines={1} style={styles.value} color={value ? colors.text : colors.muted}>
          {value || placeholder}
        </AppText>
        <Feather name="chevron-down" size={18} color={colors.text} />
      </Pressable>

      <Sheet visible={open} title={label} onClose={() => setOpen(false)}>
        <View>
          {options.map((option) => (
            <Pressable
              key={option}
              accessibilityRole="button"
              accessibilityState={{ selected: option === value }}
              style={styles.option}
              onPress={() => {
                onChange(option);
                setOpen(false);
              }}
            >
              <AppText variant={option === value ? "strong" : "body"} style={styles.value}>
                {option}
              </AppText>
              {option === value ? <Feather name="check" size={20} color={colors.green} /> : null}
            </Pressable>
          ))}
        </View>
      </Sheet>
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 7 },
  box: {
    minHeight: 54,
    paddingHorizontal: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderWidth: 1,
    borderColor: "#CFD8CC",
    borderRadius: 18,
    backgroundColor: colors.card,
  },
  value: { flex: 1 },
  option: {
    minHeight: 52,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderBottomWidth: 1,
    borderBottomColor: colors.line,
  },
});
