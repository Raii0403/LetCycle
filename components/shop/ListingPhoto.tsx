import { colors } from "@/constants/colors";
import { getListingPhotoUrl } from "@/services/photoService";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Image, StyleSheet, View, type ImageStyle, type StyleProp } from "react-native";

// Foto barang dari penjual. Ikon gambar tampil jika foto tidak ada atau gagal dimuat.
export function ListingPhoto({
  path,
  name,
  style,
}: {
  path: string | null;
  name: string;
  style?: StyleProp<ImageStyle>;
}) {
  const [failed, setFailed] = useState(false);
  const url = getListingPhotoUrl(path);
  if (!url || failed) {
    return (
      <View accessibilityLabel={`${name}, tanpa foto`} style={[styles.photo, styles.empty, style]}>
        <Feather name="image" size={28} color={colors.muted} />
      </View>
    );
  }
  return (
    <Image
      source={{ uri: url }}
      accessibilityLabel={name}
      resizeMode="cover"
      onError={() => setFailed(true)}
      style={[styles.photo, style]}
    />
  );
}

const styles = StyleSheet.create({
  photo: { width: 84, height: 84, borderRadius: 18, backgroundColor: colors.soft },
  empty: { alignItems: "center", justifyContent: "center" },
});
