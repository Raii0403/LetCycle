import { ListingPhoto } from "@/components/shop/ListingPhoto";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { useShop } from "@/context/ShopContext";
import type { Listing } from "@/types/shop";
import { showMessage } from "@/utils/confirm";
import { getMessage } from "@/utils/errors";
import { formatRupiah } from "@/utils/format";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

const statusLabels = { tersedia: "", dipesan: "Dipesan", terjual: "Terjual" };

// Label di atas foto untuk barang yang tidak bisa dibeli. Kosong berarti bisa dibeli.
export function getUnavailableLabel(listing: Listing): string {
  return statusLabels[listing.status] || (listing.stores.is_open ? "" : "Toko tutup");
}

// Kartu barang untuk daftar dua kolom: Beranda, Marketplace, Favorit, dan halaman toko.
export function ProductCard({ listing, caption }: { listing: Listing; caption: string }) {
  const router = useRouter();
  const { favoriteIds, toggleFavorite } = useShop();
  const favorite = favoriteIds.includes(listing.id);
  const label = getUnavailableLabel(listing);

  function changeFavorite() {
    toggleFavorite(listing.id).catch((e: unknown) => showMessage("Favorit", getMessage(e)));
  }

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Lihat ${listing.name}`}
        style={styles.body}
        onPress={() => router.push({ pathname: "/product/[id]", params: { id: listing.id } })}
      >
        <ListingPhoto
          path={listing.image_path ?? listing.thumbnail}
          name={listing.name}
          style={[styles.photo, label ? styles.faded : null]}
        />
        <AppText numberOfLines={1} style={styles.name}>
          {listing.name}
        </AppText>
        <AppText variant="price">{formatRupiah(listing.price)}</AppText>
        <AppText variant="small" color={colors.muted} numberOfLines={2}>
          {caption}
        </AppText>
      </Pressable>

      {label ? (
        <View style={styles.label}>
          <AppText variant="caption" color={colors.white}>
            {label}
          </AppText>
        </View>
      ) : null}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${favorite ? "Hapus favorit" : "Jadikan favorit"} ${listing.name}`}
        style={styles.favorite}
        onPress={changeFavorite}
      >
        <View style={styles.favoriteCircle}>
          <Ionicons name={favorite ? "heart" : "heart-outline"} size={18} color={colors.teal} />
        </View>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, maxWidth: "50%" },
  body: { gap: 2 },
  photo: { width: "100%", height: "auto", aspectRatio: 0.88, borderRadius: 26 },
  faded: { opacity: 0.55 },
  name: { marginTop: 8 },
  label: {
    position: "absolute",
    top: 10,
    left: 10,
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 16,
    backgroundColor: colors.text,
  },
  // Area sentuh 44 x 44, lingkaran yang terlihat lebih kecil.
  favorite: {
    position: "absolute",
    top: 4,
    right: 4,
    width: 44,
    height: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  favoriteCircle: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.white,
  },
});
