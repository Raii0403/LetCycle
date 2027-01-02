// Dynamic route: /product/<id>. Dibuka dari Marketplace dengan router.push().
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ListingPhoto } from "@/components/shop/ListingPhoto";
import { getUnavailableLabel } from "@/components/shop/ProductCard";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { CartButton, RoundButton } from "@/components/ui/RoundButton";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader, useGoBack } from "@/components/ui/ScreenHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useShop } from "@/context/ShopContext";
import { useLoad } from "@/hooks/useLoad";
import { useSubmit } from "@/hooks/useSubmit";
import { deleteListing, fetchListing } from "@/services/listingService";
import { commonStyles } from "@/styles/common";
import type { Listing } from "@/types/shop";
import { confirmAction, showMessage } from "@/utils/confirm";
import { getMessage } from "@/utils/errors";
import { formatRupiah } from "@/utils/format";
import { Feather, Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // diambil dari nama file [id].tsx
  const load = useCallback(() => fetchListing(id), [id]);
  const { data: listing, loading, error, refreshing, refresh, retry } = useLoad(load);

  if (!listing) {
    return (
      <Screen>
        <ScreenHeader title="Detail barang" fallback="/marketplace" />
        {loading ? (
          <Loading message="Memuat detail barang..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => void retry()} />
        ) : (
          <EmptyState title="Barang tidak ditemukan" message="Barang ini sudah dihapus penjualnya." />
        )}
      </Screen>
    );
  }
  return <ProductDetail listing={listing} refreshing={refreshing} onRefresh={() => void refresh()} />;
}

function ProductDetail({
  listing,
  refreshing,
  onRefresh,
}: {
  listing: Listing;
  refreshing: boolean;
  onRefresh: () => void;
}) {
  const router = useRouter();
  const goBack = useGoBack("/marketplace");
  const { user, isAdmin } = useAuth();
  const { favoriteIds, toggleFavorite, cart, addToCart } = useShop();
  const { submitting, error, submit } = useSubmit();

  const isMine = listing.user_id === user?.id;
  const favorite = favoriteIds.includes(listing.id);
  const inCart = cart.some((row) => row.listing_id === listing.id);
  const unavailable = getUnavailableLabel(listing); // kosong berarti bisa dibeli

  function confirmDelete() {
    confirmAction("Hapus barang", `Hapus "${listing.name}" dari Marketplace?`, "Hapus", async () => {
      try {
        await deleteListing(listing.id);
        goBack();
      } catch (e) {
        showMessage("Gagal", getMessage(e));
        onRefresh();
      }
    });
  }

  const buyerBar = (
    <>
      <RoundButton
        outlined
        icon={inCart ? "check" : "shopping-cart"}
        label={inCart ? "Sudah di keranjang" : "Tambah ke keranjang"}
        size={54}
        disabled={unavailable !== "" || submitting}
        onPress={() => (inCart ? router.push("/cart") : void submit(() => addToCart(listing.id)))}
      />
      <Button
        label={unavailable || "Beli sekarang"}
        right={unavailable ? undefined : formatRupiah(listing.price)}
        disabled={unavailable !== ""}
        style={commonStyles.flex}
        onPress={() => router.push({ pathname: "/checkout", params: { ids: listing.id } })}
      />
    </>
  );
  // Barang milik sendiri: hanya bisa diubah atau dihapus selama masih tersedia.
  const ownerBar =
    listing.status === "tersedia" ? (
      <>
        <Button kind="danger" label="Hapus" style={commonStyles.flex} onPress={confirmDelete} />
        <Button
          label="Ubah"
          style={commonStyles.flex}
          onPress={() => router.push({ pathname: "/sell", params: { id: listing.id } })}
        />
      </>
    ) : (
      <AppText color={colors.muted} style={commonStyles.flex}>
        Barang yang {listing.status} tidak bisa diubah atau dihapus.
      </AppText>
    );

  return (
    <Screen
      topColor={colors.soft}
      refreshing={refreshing}
      onRefresh={onRefresh}
      footer={isMine ? ownerBar : buyerBar}
      hero={
        <View>
          <ListingPhoto
            path={listing.image_path ?? listing.thumbnail}
            name={listing.name}
            style={styles.photo}
          />
          <View style={styles.photoButtons}>
            <RoundButton icon="chevron-left" label="Kembali" onPress={goBack} />
            <CartButton />
          </View>
        </View>
      }
    >
      <View style={commonStyles.spread}>
        <View style={commonStyles.flex}>
          <AppText variant="h1" style={styles.name}>
            {listing.name}
          </AppText>
          <AppText color={colors.muted}>
            {listing.category}, kondisi {listing.condition.toLowerCase()}
          </AppText>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={favorite ? "Hapus dari favorit" : "Jadikan favorit"}
          style={styles.favorite}
          onPress={() => void submit(() => toggleFavorite(listing.id))}
        >
          <Ionicons name={favorite ? "heart" : "heart-outline"} size={24} color={colors.teal} />
        </Pressable>
      </View>

      <View style={commonStyles.spread}>
        <AppText variant="h2">{formatRupiah(listing.price)}</AppText>
        {listing.status !== "tersedia" ? <StatusBadge status={listing.status} /> : null}
      </View>
      {listing.description ? <AppText>{listing.description}</AppText> : null}
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Buka ${listing.stores.name}`}
        style={[commonStyles.softCard, commonStyles.row]}
        onPress={() => router.push({ pathname: "/store/[id]", params: { id: listing.store_id } })}
      >
        <View style={styles.storeIcon}>
          <Ionicons name="storefront-outline" size={22} color={colors.accent} />
        </View>
        <View style={commonStyles.flex}>
          <AppText variant="strong">{listing.stores.name}</AppText>
          <AppText variant="small" color={colors.muted}>
            {listing.stores.is_open ? `Ambil di ${listing.stores.city}` : "Toko sedang tutup"}
          </AppText>
        </View>
        <Feather name="chevron-right" size={22} color={colors.text} />
      </Pressable>

      {/* Moderasi: admin boleh menghapus barang siapa pun, kecuali yang sedang dipesan. */}
      {isAdmin && !isMine && listing.status !== "dipesan" ? (
        <Button kind="danger" icon="trash-2" label="Hapus sebagai admin" onPress={confirmDelete} />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  photo: {
    width: "100%",
    height: "auto",
    aspectRatio: 0.95,
    maxHeight: 560,
    borderRadius: 0,
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
  },
  photoButtons: {
    position: "absolute",
    top: 12,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  name: { fontSize: 28, lineHeight: 34 },
  favorite: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.soft,
  },
  storeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.teal,
  },
});
