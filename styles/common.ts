// EXTERNAL STYLE: gaya bersama yang diimpor oleh banyak layar.
import { colors } from "@/constants/colors";
import { StyleSheet } from "react-native";

export const commonStyles = StyleSheet.create({
  // Kerangka layar
  screen: { flex: 1, backgroundColor: colors.paleMint },
  content: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    gap: 14,
    padding: 16,
  },

  // Kartu dan judul bagian
  card: {
    padding: 14,
    borderRadius: 19,
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
  },
  sectionHeader: {
    minHeight: 38,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 7,
  },
  sectionTitle: { flexShrink: 1, color: colors.ink, fontSize: 15, fontWeight: "800" },

  // Tombol
  button: {
    minHeight: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: colors.forest,
  },
  buttonText: { color: colors.white, fontSize: 14, fontWeight: "800" },

  // Kolom isian
  input: {
    minHeight: 46,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#D4E0D3",
    borderRadius: 12,
    color: colors.ink,
    backgroundColor: colors.paleMint,
  },

  // Teks kecil
  note: { color: colors.muted, fontSize: 12, lineHeight: 17 },
  empty: { color: colors.muted, textAlign: "center", paddingVertical: 16 },
});
