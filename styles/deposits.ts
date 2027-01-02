// EXTERNAL STYLE untuk layar Setoran.
import { colors } from "@/constants/colors";
import { StyleSheet } from "react-native";

export const depositStyles = StyleSheet.create({
  summaryRow: { flexDirection: "row", gap: 8 },
  summaryBox: {
    flex: 1,
    gap: 4,
    paddingHorizontal: 6,
    paddingVertical: 12,
    borderRadius: 13,
    alignItems: "center",
    backgroundColor: colors.mint,
  },
  summaryValue: { color: colors.deepForest, fontSize: 15, fontWeight: "800" },
  summaryLabel: { color: colors.muted, fontSize: 11 },
});
