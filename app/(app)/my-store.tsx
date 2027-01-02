// Toko saya: hasil penjualan, daftar barang, dan pesanan masuk.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ListingPhoto } from "@/components/shop/ListingPhoto";
import { StoreOrderCard } from "@/components/shop/StoreOrderCard";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { colors } from "@/constants/colors";
import { useShop } from "@/context/ShopContext";
import { useLoad } from "@/hooks/useLoad";
import { deleteListing, fetchListings } from "@/services/listingService";
import { fetchStoreOrders } from "@/services/orderService";
import { commonStyles } from "@/styles/common";
import type { Listing, OrderStatus, Store } from "@/types/shop";
import { confirmAction, showMessage } from "@/utils/confirm";
import { getMessage } from "@/utils/errors";
import { formatRupiah } from "@/utils/format";
import { Redirect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

// Yang perlu disetujui di atas, lalu yang siap diambil, lalu riwayat.
const orderRank: Record<OrderStatus, number> = {
  menunggu: 0,
  siap_diambil: 1,
  selesai: 2,
  ditolak: 2,
  dibatalkan: 2,
};

export default function MyStoreScreen() {
  const { myStore, loading, error, reload } = useShop();
  if (myStore) return <StoreDashboard store={myStore} />;
  if (loading || error) {
    return (
      <Screen>
        <ScreenHeader title="Toko saya" fallback="/account" />
        {error ? (
          <ErrorMessage message={error} onRetry={() => void reload()} />
        ) : (
          <Loading message="Memuat tokomu..." />
        )}
      </Screen>
    );
  }
  return <Redirect href="/store-form" />; // belum punya toko
}

function StoreDashboard({ store }: { store: Store }) {
  const router = useRouter();
  const load = useCallback(
    () => Promise.all([fetchListings(store.id), fetchStoreOrders(store.id)]),
    [store.id],
  );
  const { data, loading, error, refreshing, refresh, retry, reload } = useLoad(load);
  const [listings, unsortedOrders] = data ?? [[], []];
  const [pickedTab, setPickedTab] = useState<"items" | "orders" | null>(null);

  const orders = [...unsortedOrders].sort((a, b) => orderRank[a.status] - orderRank[b.status]);
  const newOrders = orders.filter((order) => order.status === "menunggu").length;
  // Selama pengguna belum memilih tab, pesanan baru langsung ditampilkan.
  const tab = pickedTab ?? (newOrders > 0 ? "orders" : "items");

  const income = orders
    .filter((order) => order.status === "selesai")
    .reduce((sum, order) => sum + order.total, 0);
  const sold = listings.filter((listing) => listing.status === "terjual").length;
  const reserved = listings.filter((listing) => listing.status === "dipesan").length;

  function confirmDelete(listing: Listing) {
    confirmAction("Hapus barang", `Hapus "${listing.name}" dari tokomu?`, "Hapus", async () => {
      try {
        await deleteListing(listing.id);
      } catch (e) {
        showMessage("Gagal", getMessage(e));
      }
      await reload();
    });
  }

  const tabs = [
    { key: "items", label: "Barang" },
    { key: "orders", label: newOrders > 0 ? `Pesanan baru (${newOrders})` : "Pesanan masuk" },
  ] as const;

  return (
    <Screen
      topColor={colors.teal}
      refreshing={refreshing}
      onRefresh={() => void refresh()}
      hero={
        <View style={[commonStyles.hero, styles.hero]}>
          <ScreenHeader
            title={store.name}
            color={colors.white}
            fallback="/account"
            right={
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Atur toko"
                style={commonStyles.link}
                onPress={() => router.push("/store-form")}
              >
                <AppText variant="label" color={colors.accent}>
                  Atur toko
                </AppText>
              </Pressable>
            }
          />
          <View style={[commonStyles.spread, styles.income]}>
            <View style={commonStyles.flex}>
              <AppText variant="small" color={colors.onTeal}>
                Hasil penjualan{store.is_open ? "" : ", toko sedang tutup"}
              </AppText>
              <AppText variant="number" color={colors.white} numberOfLines={1} adjustsFontSizeToFit>
                {formatRupiah(income)}
              </AppText>
            </View>
            <View style={styles.counts}>
              <AppText variant="label" color={colors.onTeal}>
                {sold} terjual
              </AppText>
              <AppText variant="label" color={colors.onTeal}>
                {reserved} dipesan
              </AppText>
            </View>
          </View>
          <Button
            kind="outlineAccent"
            label="Lihat toko sebagai pembeli"
            onPress={() => router.push({ pathname: "/store/[id]", params: { id: store.id } })}
          />
        </View>
      }
    >
      <View accessibilityRole="tablist" style={styles.segment}>
        {tabs.map(({ key, label }) => (
          <Pressable
            key={key}
            accessibilityRole="tab"
            accessibilityLabel={label}
            accessibilityState={{ selected: tab === key }}
            style={[styles.segmentItem, tab === key && styles.segmentActive]}
            onPress={() => setPickedTab(key)}
          >
            <AppText variant="strong" color={colors.teal} numberOfLines={1} adjustsFontSizeToFit>
              {label}
            </AppText>
          </Pressable>
        ))}
      </View>

      {loading ? (
        <Loading message="Memuat isi toko..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void retry()} />
      ) : tab === "orders" ? (
        orders.length === 0 ? (
          <EmptyState
            icon="package"
            title="Belum ada pesanan masuk"
            message="Pesanan dari pembeli akan tampil di sini untuk kamu setujui."
          />
        ) : (
          orders.map((order) => <StoreOrderCard key={order.id} order={order} onChanged={reload} />)
        )
      ) : (
        <View style={commonStyles.column}>
          <Button
            kind="accent"
            icon="plus"
            label="Tambah barang"
            onPress={() => router.push("/sell")}
          />
          {listings.length === 0 ? (
            <EmptyState
              icon="shopping-bag"
              title="Tokomu masih kosong"
              message="Foto barang hasil daur ulangmu, beri harga, lalu tayangkan."
            />
          ) : null}
          {listings.map((listing) => (
            <Card key={listing.id} style={[commonStyles.row, styles.item]}>
              <ListingPhoto
                path={listing.image_path ?? listing.thumbnail}
                name={listing.name}
                style={styles.itemPhoto}
              />
              <View style={[commonStyles.flex, styles.itemText]}>
                <AppText numberOfLines={1}>{listing.name}</AppText>
                <AppText variant="strong">{formatRupiah(listing.price)}</AppText>
                <StatusBadge status={listing.status} />
              </View>
              {/* Barang yang dipesan atau terjual tidak bisa diubah, jadi tombolnya tidak ada. */}
              {listing.status === "tersedia" ? (
                <View>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Ubah ${listing.name}`}
                    style={commonStyles.link}
                    onPress={() => router.push({ pathname: "/sell", params: { id: listing.id } })}
                  >
                    <AppText variant="label" color={colors.teal}>
                      Ubah
                    </AppText>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel={`Hapus ${listing.name}`}
                    style={commonStyles.link}
                    onPress={() => confirmDelete(listing)}
                  >
                    <AppText variant="label" color={colors.danger}>
                      Hapus
                    </AppText>
                  </Pressable>
                </View>
              ) : null}
            </Card>
          ))}
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.teal },
  income: { marginTop: 8, marginBottom: 14, alignItems: "flex-end" },
  counts: { alignItems: "flex-end", paddingBottom: 6 },
  segment: { flexDirection: "row", padding: 4, borderRadius: 28, backgroundColor: colors.soft },
  segmentItem: {
    flex: 1,
    minHeight: 46,
    paddingHorizontal: 6,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 23,
  },
  segmentActive: { backgroundColor: colors.white },
  item: { padding: 12, paddingRight: 18 },
  itemPhoto: { width: 92, height: 92, borderRadius: 20 },
  itemText: { gap: 3 },
});
