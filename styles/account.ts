// EXTERNAL STYLE untuk layar Akun.
import { colors } from "@/constants/colors";
import { StyleSheet } from "react-native";

export const accountStyles = StyleSheet.create({
  profileCard: { alignItems: "center", gap: 4 },
  name: { color: colors.ink, fontSize: 22, fontWeight: "800" },
  email: { color: colors.muted, fontSize: 14 },
  roleBadge: {
    marginTop: 6,
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: "hidden",
    color: colors.forest,
    backgroundColor: colors.mint,
    fontSize: 12,
    fontWeight: "800",
  },
  roleAdmin: { color: colors.deepForest, backgroundColor: colors.gold },
  photoError: { color: colors.danger, fontSize: 12, textAlign: "center" },
  menuItem: {
    minHeight: 54,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
  },
  menuItemLast: { borderBottomWidth: 0 },
  menuText: { flex: 1, color: colors.ink, fontSize: 15, fontWeight: "600" },
  menuTextDanger: { color: colors.danger },
});
