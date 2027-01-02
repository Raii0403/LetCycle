// EXTERNAL STYLE untuk layar Marketplace.
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";
import { StyleSheet } from "react-native";

export const marketplaceStyles = StyleSheet.create({
  list: { width: "100%", maxWidth: 1000, alignSelf: "center", paddingHorizontal: 20, paddingBottom: 24 },
  header: { gap: 18, paddingTop: 12, paddingBottom: 6 },
  searchBox: {
    minHeight: 54,
    paddingHorizontal: 18,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 27,
    borderWidth: 1,
    borderColor: "#CFD8CC",
    backgroundColor: colors.card,
  },
  searchInput: { flex: 1, minHeight: 50, color: colors.text, fontFamily: fonts.regular, fontSize: 15 },
  banner: {
    minHeight: 132,
    paddingLeft: 20,
    paddingRight: 16,
    paddingTop: 16,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 26,
    overflow: "hidden",
    backgroundColor: colors.accent,
  },
  sort: { gap: 8 },
  row: { gap: 12, marginBottom: 22 },
});
