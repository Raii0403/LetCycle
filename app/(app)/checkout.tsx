// Checkout: barang diambil sendiri dan dibayar tunai. Parameter ids berisi id barang dipisah koma.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ItemRow } from "@/components/shop/ItemRow";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useShop } from "@/context/ShopContext";
import { useLoad } from "@/hooks/useLoad";
import { useSubmit } from "@/hooks/useSubmit";
import { fetchListingsByIds } from "@/services/listingService";
import { createOrder } from "@/services/orderService";
import { commonStyles } from "@/styles/common";
import { formatRupiah, getPickupDays } from "@/utils/format";
import { Feather } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useCallback, useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

export default function CheckoutScreen() {
  const { ids = "" } = useLocalSearchParams<{ ids?: string }>();
  const router = useRouter();
  const { reload: reloadShop } = useShop();
  const load = useCallback(() => fetchListingsByIds(ids.split(",").filter(Boolean)), [ids]);
  const { data, loading, error, retry } = useLoad(load);
  const { submitting, error: orderError, submit } = useSubmit();

  const [days] = useState(getPickupDays);
  const [pickupDate, setPickupDate] = useState(days[0].value);
  const [note, setNote] = useState("");

  const listings = data ?? [];
  const store = listings[0]?.stores;
  const total = listings.reduce((sum, listing) => sum + listing.price, 0);

  // useSubmit mengabaikan ketukan kedua. Jika barang keburu dipesan orang lain,
  // create_order menolak dan pesannya tampil di atas tombol.
  async function placeOrder() {
    const orderId = await createOrder(listings.map((listing) => listing.id), pickupDate, note);
    await reloadShop(); // barang yang dipesan sudah keluar dari keranjang
    router.replace({ pathname: "/order/[id]", params: { id: orderId } });
  }

  return (
    <Screen
      footer={
        store ? (
          <View style={styles.footer}>
            {orderError ? (
              <AppText accessibilityRole="alert" color={colors.danger}>
                {orderError}
              </AppText>
            ) : null}
            <View style={commonStyles.spread}>
              <View style={commonStyles.flex}>
                <AppText variant="small" color={colors.muted}>
                  Total
                </AppText>
                <AppText variant="h2">{formatRupiah(total)}</AppText>
              </View>
              <Button
                label="Buat pesanan"
                loading={submitting}
                style={styles.orderButton}
                onPress={() => void submit(placeOrder)}
              />
            </View>
          </View>
        ) : undefined
      }
    >
      <ScreenHeader title="Checkout" fallback="/cart" />
      {loading ? (
        <Loading message="Memuat barang..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void retry()} />
      ) : !store ? (
        <EmptyState
          title="Barang tidak ditemukan"
          message="Barangnya sudah dihapus penjual."
          actionLabel="Lihat Marketplace"
          onAction={() => router.replace("/marketplace")}
        />
      ) : (
        <>
          <View style={[commonStyles.tealCard, commonStyles.row, styles.store]}>
            <View style={commonStyles.flex}>
              <AppText variant="small" color={colors.onTeal}>
                Ambil sendiri di
              </AppText>
              <AppText variant="h2" color={colors.white}>
                {store.name}
              </AppText>
              <AppText variant="small" color={colors.onTeal}>
                {store.city}. Alamat lengkap muncul setelah penjual setuju.
              </AppText>
            </View>
            <View style={styles.pin}>
              <Feather name="map-pin" size={24} color={colors.teal} />
            </View>
          </View>

          <AppText variant="h3">Kapan diambil?</AppText>
          <View style={styles.days}>
            {days.map((day) => {
              const selected = day.value === pickupDate;
              return (
                <Pressable
                  key={day.value}
                  accessibilityRole="button"
                  accessibilityLabel={`${day.dayName} ${day.label}`}
                  accessibilityState={{ selected }}
                  style={[styles.day, selected && styles.daySelected]}
                  onPress={() => setPickupDate(day.value)}
                >
                  <AppText variant="caption" color={colors.teal}>
                    {day.dayName}
                  </AppText>
                  <AppText variant="h3" color={colors.teal}>
                    {day.label}
                  </AppText>
                </Pressable>
              );
            })}
          </View>

          <AppText variant="h3">Barang</AppText>
          {listings.map((listing) => (
            <ItemRow
              key={listing.id}
              name={listing.name}
              price={listing.price}
              imagePath={listing.image_path ?? listing.thumbnail}
              caption={`Kondisi ${listing.condition.toLowerCase()}`}
            />
          ))}

          <View style={commonStyles.yellowCard}>
            <AppText variant="strong">Bayar tunai saat mengambil</AppText>
            <AppText variant="small" color={colors.yellowText}>
              Periksa barangnya dulu, lalu bayar langsung ke penjual.
            </AppText>
          </View>

          <Input
            label="Catatan untuk penjual (boleh kosong)"
            value={note}
            onChangeText={setNote}
            maxLength={200}
            placeholder="Contoh: saya datang sore"
          />
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  store: { alignItems: "flex-start" },
  pin: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.accent,
  },
  days: { flexDirection: "row", gap: 8 },
  day: {
    flex: 1,
    minHeight: 72,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
    backgroundColor: colors.soft,
  },
  daySelected: { backgroundColor: colors.accent },
  footer: { flex: 1, gap: 10 },
  orderButton: { minWidth: 176 },
});
