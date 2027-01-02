/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { getInitials } from "@/utils/format";
import { Image, StyleSheet, View } from "react-native";

// 1.2 EXPORT FUNCTION
// Foto profil bulat. Jika belum ada foto, tampil inisial nama.
export function ProfileAvatar({
  uri,
  name,
  size,
  background = colors.accent,
  color = colors.teal,
}: {
  uri: string | null;
  name: string;
  size: number;
  background?: string;
  color?: string;
}) {
  // 2.4 MAIN RENDER
  const circle = { width: size, height: size, borderRadius: size / 2 };
  if (uri) return <Image source={{ uri }} accessibilityLabel="Foto profil" style={circle} />;
  return (
    <View style={[styles.circle, circle, { backgroundColor: background }]}>
      <AppText
        variant="h2"
        color={color}
        maxFontSizeMultiplier={1}
        style={{ fontSize: size * 0.38, lineHeight: size * 0.5 }}
      >
        {getInitials(name)}
      </AppText>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  circle: { alignItems: "center", justifyContent: "center" },
});
