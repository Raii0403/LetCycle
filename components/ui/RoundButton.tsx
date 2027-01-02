import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { useShop } from "@/context/ShopContext";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

// Tombol bulat berisi ikon. Angka (badge) tampil jika lebih dari 0.
export function RoundButton({
  icon,
  label,
  onPress,
  size = 48,
  background = colors.white,
  color = colors.teal,
  outlined = false,
  disabled = false,
  badge = 0,
}: {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
  size?: number;
  background?: string;
  color?: string;
  outlined?: boolean;
  disabled?: boolean;
  badge?: number;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => [
        styles.button,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: background },
        outlined && styles.outlined,
        (pressed || disabled) && { opacity: 0.6 },
      ]}
    >
      <Feather name={icon} size={size * 0.42} color={color} />
      {badge > 0 ? (
        <View style={styles.badge}>
          <AppText variant="caption" color={colors.teal} maxFontSizeMultiplier={1}>
            {badge > 99 ? "99+" : badge}
          </AppText>
        </View>
      ) : null}
    </Pressable>
  );
}

// Ikon keranjang dengan jumlah barang, dipakai di Marketplace, detail barang, dan halaman toko.
export function CartButton() {
  const router = useRouter();
  const { cart } = useShop();
  return (
    <RoundButton
      icon="shopping-cart"
      label={`Keranjang, ${cart.length} barang`}
      badge={cart.length}
      onPress={() => router.push("/cart")}
    />
  );
}

const styles = StyleSheet.create({
  button: { alignItems: "center", justifyContent: "center" },
  outlined: { borderWidth: 1.5, borderColor: colors.teal },
  badge: {
    position: "absolute",
    top: -3,
    right: -3,
    minWidth: 23,
    height: 23,
    paddingHorizontal: 5,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
  },
});
