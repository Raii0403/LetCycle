/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { colors } from "@/constants/colors";
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, StyleSheet, View } from "react-native";

const SIZE = 96;

// 1.2 EXPORT FUNCTION
// Foto profil bulat (atau ikon bila belum ada) dengan ikon kamera kecil di pojok.
export function ProfileAvatar({
  uri,
  disabled,
  onPress,
}: {
  uri: string | null;
  disabled?: boolean;
  onPress: () => void;
}) {
  // 2.4 MAIN RENDER
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Ganti foto profil"
      disabled={disabled}
      onPress={onPress}
      style={styles.button}
    >
      {uri ? (
        <Image source={{ uri }} style={styles.circle} />
      ) : (
        <View style={styles.circle}>
          <Ionicons name="person" size={46} color={colors.forest} />
        </View>
      )}
      <View style={styles.badge}>
        <Ionicons name="camera" size={16} color={colors.white} />
      </View>
    </Pressable>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  button: { alignSelf: "flex-start", marginBottom: 16 },
  circle: {
    width: SIZE,
    height: SIZE,
    borderRadius: SIZE / 2,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.mint,
  },
  badge: {
    position: "absolute",
    right: 0,
    bottom: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.green,
    borderWidth: 2,
    borderColor: colors.white,
  },
});
