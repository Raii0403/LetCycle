// EXTERNAL STYLE untuk Panel Admin.
import { colors } from "@/constants/colors";
import { StyleSheet } from "react-native";

export const adminStyles = StyleSheet.create({
  intro: { padding: 14, gap: 4, borderRadius: 16, backgroundColor: colors.forest },
  introTitle: { color: colors.white, fontSize: 17, fontWeight: "800" },
  introText: { color: "#D8E7D8", fontSize: 12, lineHeight: 17 },
  list: { borderRadius: 13, overflow: "hidden" },
  total: { marginBottom: 8, color: colors.green, fontSize: 12, fontWeight: "700" },
});
