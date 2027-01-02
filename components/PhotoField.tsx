import { PhotoSourceModal } from "@/components/profile/PhotoSourceModal";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { useImagePicker } from "@/hooks/useImagePicker";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";

// Kotak pemilih foto di form. large = kartu besar (Jual Barang), selain itu satu baris (Setoran).
export function PhotoField({
  uri,
  title,
  subtitle,
  large = false,
  onChange,
}: {
  uri: string | null;
  title: string;
  subtitle: string;
  large?: boolean;
  onChange: (uri: string) => void;
}) {
  const [open, setOpen] = useState(false);
  const { error, pickImage } = useImagePicker();

  async function pick(source: "camera" | "gallery") {
    const picked = await pickImage(source);
    if (picked) onChange(picked);
  }

  const shownTitle = uri ? "Ganti foto" : title;
  return (
    <View style={styles.field}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={shownTitle}
        style={[styles.box, large && styles.large]}
        onPress={() => setOpen(true)}
      >
        {uri ? (
          <Image source={{ uri }} style={large ? styles.largePhoto : styles.smallPhoto} />
        ) : (
          <View style={[styles.icon, large && styles.round]}>
            <Feather name="camera" size={24} color={colors.accent} />
          </View>
        )}
        <View style={[styles.text, large && uri ? styles.onPhoto : null]}>
          <AppText variant={large ? "h2" : "strong"} color={large ? colors.teal : colors.text}>
            {shownTitle}
          </AppText>
          <AppText variant="small" color={large ? colors.teal : colors.muted}>
            {subtitle}
          </AppText>
        </View>
      </Pressable>
      {error ? (
        <AppText variant="small" color={colors.danger} accessibilityRole="alert">
          {error}
        </AppText>
      ) : null}

      <PhotoSourceModal
        visible={open}
        title={title}
        onClose={() => setOpen(false)}
        onTakePhoto={() => void pick("camera")}
        onPickFromGallery={() => void pick("gallery")}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  field: { gap: 7 },
  box: {
    minHeight: 84,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderRadius: 24,
    overflow: "hidden",
    backgroundColor: colors.soft,
  },
  large: {
    minHeight: 190,
    padding: 20,
    flexDirection: "column",
    alignItems: "flex-start",
    justifyContent: "space-between",
    backgroundColor: colors.accent,
  },
  icon: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.teal,
  },
  round: { borderRadius: 28 },
  smallPhoto: { width: 56, height: 56, borderRadius: 18 },
  largePhoto: { width: "100%", aspectRatio: 1, borderRadius: 18 },
  text: { flexShrink: 1 },
  onPhoto: { marginTop: 12 },
});
