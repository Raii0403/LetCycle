// Halaman toko yang dilihat pembeli: /store/<id>. Hanya menampilkan barang yang tersedia.
import { StoreAwning } from "@/components/art/StoreAwning";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ListingPhoto } from "@/components/shop/ListingPhoto";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { AppText } from "@/components/ui/AppText";
import { EmptyState } from "@/components/ui/EmptyState";
import { CartButton, RoundButton } from "@/components/ui/RoundButton";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader, useGoBack } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useLoad } from "@/hooks/useLoad";
import { fetchListings } from "@/services/listingService";
import { fetchStore } from "@/services/storeService";
import { commonStyles } from "@/styles/common";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import { StyleSheet, useWindowDimensions, View } from "react-native";

export default function StoreScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const goBack = useGoBack("/marketplace");
  const load = useCallback(() => Promise.all([fetchStore(id), fetchListings(id)]), [id]);
  const { data, loading, error, refreshing, refresh, retry } = useLoad(load);
  const [store, listings] = data ?? [null, []];

  if (!store) {
    return (
      <Screen>
        <ScreenHeader title="Toko" fallback="/marketplace" />
        {loading ? (
          <Loading message="Memuat toko..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => void retry()} />
        ) : (
          <EmptyState title="Toko tidak ditemukan" />
        )}
      </Screen>
    );
  }

  const available = listings.filter((listing) => listing.status === "tersedia");
  return (
    <Screen
      topColor={colors.darkGreen}
      refreshing={refreshing}
      onRefresh={() => void refresh()}
      hero={
        <View style={styles.front}>
          <StoreAwning width={width} />
          {/* Rak toko: foto dua barang terbaru */}
          <View style={styles.shelf}>
            {available.slice(0, 2).map((listing) => (
              <ListingPhoto
                key={listing.id}
                path={listing.image_path ?? listing.thumbnail}
                name={listing.name}
                style={styles.shelfPhoto}
              />
            ))}
          </View>
          <View style={styles.board} />
          <View style={styles.buttons}>
            <RoundButton outlined icon="chevron-left" label="Kembali" onPress={goBack} />
            <CartButton />
          </View>
        </View>
      }
    >
      <View style={styles.info}>
        <AppText variant="h1">{store.name}</AppText>
        {store.description ? <AppText>{store.description}</AppText> : null}
        <View style={[commonStyles.row, styles.city]}>
          <Feather name="map-pin" size={18} color={colors.muted} />
          <AppText color={colors.muted}>Ambil di {store.city}</AppText>
        </View>
      </View>

      {!store.is_open ? (
        <View style={commonStyles.yellowCard}>
          <AppText variant="strong">Toko sedang tutup</AppText>
          <AppText variant="small" color={colors.yellowText}>
            Barangnya masih bisa dilihat, tetapi belum bisa dibeli.
          </AppText>
        </View>
      ) : null}

      <AppText variant="h3">{available.length} barang tersedia</AppText>
      {available.length === 0 ? (
        <AppText color={colors.muted}>Semua barang toko ini sudah dipesan atau terjual.</AppText>
      ) : (
        <ProductGrid
          listings={available}
          getCaption={(listing) => `Kondisi ${listing.condition.toLowerCase()}`}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  front: { backgroundColor: colors.accent },
  shelf: {
    minHeight: 158,
    paddingTop: 20,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "center",
    gap: 24,
  },
  shelfPhoto: { width: 124, height: 124, borderRadius: 0, borderTopLeftRadius: 18, borderTopRightRadius: 18 },
  board: { height: 12, backgroundColor: "#A66E3A" },
  buttons: {
    position: "absolute",
    top: 16,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  info: { gap: 4 },
  city: { gap: 8, marginTop: 4 },
});
