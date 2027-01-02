// EXTERNAL STYLE: gaya bersama yang diimpor oleh banyak layar.
import { colors } from "@/constants/colors";
import { StyleSheet } from "react-native";

export const commonStyles = StyleSheet.create({
  flex: { flex: 1, minWidth: 0 },
  row: { flexDirection: "row", alignItems: "center", gap: 12 },
  spread: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 12 },
  column: { gap: 12 },
  center: { textAlign: "center" },

  // Bagian atas selebar layar dengan sudut bawah membulat
  hero: {
    paddingHorizontal: 20,
    paddingTop: 12,
    paddingBottom: 26,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: "hidden",
  },

  // Kotak berwarna
  softCard: { padding: 18, borderRadius: 24, backgroundColor: colors.soft },
  yellowCard: { padding: 18, borderRadius: 24, backgroundColor: colors.yellow },
  tealCard: { padding: 20, borderRadius: 26, backgroundColor: colors.teal },

  // Tulisan yang bisa diketuk
  link: { minHeight: 44, minWidth: 44, justifyContent: "center", alignItems: "flex-end" },
  divider: { height: 1, backgroundColor: colors.line },
});
