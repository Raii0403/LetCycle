// Keranjang: dikelompokkan per toko. Satu checkout hanya untuk satu toko.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ItemRow } from "@/components/shop/ItemRow";
import { getUnavailableLabel } from "@/components/shop/ProductCard";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useShop } from "@/context/ShopContext";
import { commonStyles } from "@/styles/common";
import type { Listing, Store } from "@/types/shop";
import { confirmAction, showMessage } from "@/utils/confirm";
import { getMessage } from "@/utils/errors";
import { formatRupiah } from "@/utils/format";
import { Feather } from "@expo/vector-icons";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

// Mengelompokkan isi keranjang berdasarkan tokonya.
function groupByStore(listings: Listing[]): { store: Store; listings: Listing[] }[] {
  const groups: { store: Store; listings: Listing[] }[] = [];
  for (const listing of listings) {
    const group = groups.find((g) => g.store.id === listing.store_id);
    if (group) group.listings.push(listing);
    else groups.push({ store: listing.stores, listings: [listing] });
  }
  return groups;
}

export default function CartScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const { cart, loading, error, reload, removeFromCart } = useShop();
  // Barang yang dicentang. Null = belum disentuh, jadi semua barang toko pertama ikut terpilih.
  const [selectedIds, setSelectedIds] = useState<string[] | null>(null);

  // Status barang bisa berubah sewaktu-waktu, jadi dimuat ulang setiap layar dibuka.
  useFocusEffect(
    useCallback(() => {
      void reload();
    }, [reload]),
  );

  const listings = cart.map((row) => row.listings);
  const groups = groupByStore(listings);
  const canBuy = (listing: Listing) =>
    getUnavailableLabel(listing) === "" && listing.user_id !== user?.id;

  const firstGroup = groups.find((group) => group.listings.some(canBuy));
  const wanted = selectedIds ?? firstGroup?.listings.map((listing) => listing.id) ?? [];
  const selected = listings.filter((listing) => wanted.includes(listing.id) && canBuy(listing));
  const total = selected.reduce((sum, listing) => sum + listing.price, 0);

  // Memilih barang dari toko lain otomatis melepas pilihan di toko sebelumnya.
  function toggle(listing: Listing) {
    const sameStore = selected.filter((item) => item.store_id === listing.store_id);
    const isSelected = sameStore.some((item) => item.id === listing.id);
    const next = isSelected
      ? sameStore.filter((item) => item.id !== listing.id)
      : [...sameStore, listing];
    setSelectedIds(next.map((item) => item.id));
  }

  function confirmRemove(listing: Listing) {
    confirmAction("Hapus barang", `Hapus "${listing.name}" dari keranjang?`, "Hapus", async () => {
      try {
        await removeFromCart(listing.id);
      } catch (e) {
        showMessage("Keranjang", getMessage(e));
      }
    });
  }

  const footer =
    listings.length > 0 ? (
      <>
        <View style={commonStyles.flex}>
          <AppText variant="small" color={colors.muted}>
            {selected.length} barang
          </AppText>
          <AppText variant="h2">{formatRupiah(total)}</AppText>
        </View>
        <Button
          label="Checkout"
          disabled={selected.length === 0}
          style={styles.checkout}
          onPress={() =>
            router.push({
              pathname: "/checkout",
              params: { ids: selected.map((listing) => listing.id).join(",") },
            })
          }
        />
      </>
    ) : undefined;

  return (
    <Screen footer={footer}>
      <ScreenHeader title="Keranjang" fallback="/marketplace" />
      {loading ? (
        <Loading message="Memuat keranjang..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void reload()} />
      ) : listings.length === 0 ? (
        <EmptyState
          icon="shopping-cart"
          title="Keranjangmu kosong"
          message="Cari barang hasil daur ulang yang kamu suka."
          actionLabel="Lihat Marketplace"
          onAction={() => router.replace("/marketplace")}
        />
      ) : (
        <>
          {groups.map((group) => (
            <Card key={group.store.id} style={styles.group}>
              <AppText color={colors.muted}>
                Dari <AppText variant="strong">{group.store.name}</AppText>, {group.store.city}
              </AppText>
              {group.listings.map((listing) => {
                const label = getUnavailableLabel(listing);
                const checked = selected.some((item) => item.id === listing.id);
                return (
                  <View key={listing.id} style={label ? styles.unavailable : null}>
                    <ItemRow
                      name={listing.name}
                      price={listing.price}
                      imagePath={listing.image_path ?? listing.thumbnail}
                      caption={label ? `Tidak tersedia: ${label.toLowerCase()}` : `Kondisi ${listing.condition.toLowerCase()}`}
                      right={
                        <View>
                          {canBuy(listing) ? (
                            <Pressable
                              accessibilityRole="checkbox"
                              accessibilityLabel={`Pilih ${listing.name}`}
                              accessibilityState={{ checked }}
                              style={styles.touch}
                              onPress={() => toggle(listing)}
                            >
                              <View style={[styles.check, checked && styles.checked]}>
                                {checked ? <Feather name="check" size={17} color={colors.accent} /> : null}
                              </View>
                            </Pressable>
                          ) : null}
                          <Pressable
                            accessibilityRole="button"
                            accessibilityLabel={`Hapus ${listing.name}`}
                            style={styles.touch}
                            onPress={() => confirmRemove(listing)}
                          >
                            <Feather name="trash-2" size={19} color={colors.danger} />
                          </Pressable>
                        </View>
                      }
                    />
                  </View>
                );
              })}
            </Card>
          ))}
          <AppText color={colors.muted}>
            Barang dari penjual lain dibuat sebagai pesanan terpisah, karena tempat mengambilnya berbeda.
          </AppText>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  checkout: { minWidth: 168 },
  group: { gap: 16 },
  unavailable: { opacity: 0.7 },
  touch: { width: 44, height: 44, alignItems: "center", justifyContent: "center" },
  check: {
    width: 26,
    height: 26,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: colors.muted,
    alignItems: "center",
    justifyContent: "center",
  },
  checked: { borderColor: colors.teal, backgroundColor: colors.teal },
});
