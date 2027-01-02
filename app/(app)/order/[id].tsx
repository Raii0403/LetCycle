// Detail satu pembelian: /order/<id>. Kode ambil dan alamat baru ada setelah penjual setuju.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ItemRow } from "@/components/shop/ItemRow";
import { OrderTimeline } from "@/components/shop/OrderTimeline";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useLoad } from "@/hooks/useLoad";
import { useSubmit } from "@/hooks/useSubmit";
import { cancelOrder, fetchOrder } from "@/services/orderService";
import { commonStyles } from "@/styles/common";
import type { Order } from "@/types/shop";
import { confirmAction } from "@/utils/confirm";
import { formatPickupDate, formatRupiah } from "@/utils/format";
import { useLocalSearchParams } from "expo-router";
import { useCallback } from "react";
import { StyleSheet, View } from "react-native";

// Judul dan penjelasan di kartu atas untuk setiap status.
function getSummary(order: Order): { title: string; text: string } {
  const day = formatPickupDate(order.pickup_date);
  switch (order.status) {
    case "menunggu":
      return {
        title: "Menunggu penjual",
        text: `Rencana ambil ${day}. Kode dan alamat muncul setelah penjual setuju.`,
      };
    case "siap_diambil":
      return {
        title: order.order_codes?.code ?? "",
        text: `Sebutkan kode ini saat mengambil barang ${day} di ${order.pickup_address}.`,
      };
    case "selesai":
      return { title: "Sudah diambil", text: "Terima kasih sudah memberi barang ini kehidupan baru." };
    case "ditolak":
      return { title: "Ditolak penjual", text: `Alasan: ${order.reject_reason}` };
    case "dibatalkan":
      return { title: "Dibatalkan", text: "Pesanan ini sudah kamu batalkan." };
  }
}

export default function OrderDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const load = useCallback(() => fetchOrder(id), [id]);
  const { data: order, loading, error, refreshing, refresh, retry, reload } = useLoad(load);
  const { submitting, error: cancelError, submit } = useSubmit();

  if (!order) {
    return (
      <Screen>
        <ScreenHeader title="Pesanan saya" fallback="/orders" />
        {loading ? (
          <Loading message="Memuat pesanan..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => void retry()} />
        ) : (
          <EmptyState title="Pesanan tidak ditemukan" />
        )}
      </Screen>
    );
  }

  const summary = getSummary(order);
  const ready = order.status === "siap_diambil";
  const canCancel = (order.status === "menunggu" || ready) && order.buyer_id === user?.id;

  function confirmCancel() {
    confirmAction("Batalkan pesanan", "Batalkan pesanan ini? Barangnya akan tersedia lagi untuk orang lain.", "Batalkan", () =>
      void submit(async () => {
        try {
          await cancelOrder(id);
        } finally {
          await reload(); // kalau gagal karena status berubah, tampilkan status terbaru
        }
      }),
    );
  }

  return (
    <Screen refreshing={refreshing} onRefresh={() => void refresh()}>
      <ScreenHeader title="Pesanan saya" fallback="/orders" />

      <View style={[commonStyles.tealCard, styles.card]}>
        <View style={commonStyles.spread}>
          <View style={commonStyles.flex}>
            {ready ? (
              <AppText variant="small" color={colors.onTeal}>
                Kode ambil
              </AppText>
            ) : null}
            <AppText
              selectable={ready}
              variant={ready ? "number" : "h2"}
              color={ready ? colors.accent : colors.white}
              style={ready ? styles.code : null}
            >
              {summary.title}
            </AppText>
          </View>
          <StatusBadge status={order.status} />
        </View>
        <AppText color={colors.white}>{summary.text}</AppText>
        {ready ? (
          <AppText color={colors.white} selectable>
            Nomor HP penjual: {order.seller_phone}
          </AppText>
        ) : null}
        <OrderTimeline order={order} />
      </View>

      <Card style={styles.items}>
        {order.order_items.map((item) => (
          <ItemRow
            key={item.id}
            name={item.name}
            price={item.price}
            imagePath={item.image_path}
            caption={order.stores.name}
          />
        ))}
        <View style={commonStyles.divider} />
        {order.note ? <AppText color={colors.muted}>Catatanmu: {order.note}</AppText> : null}
        <View style={commonStyles.spread}>
          <AppText>Total tunai</AppText>
          <AppText variant="price">{formatRupiah(order.total)}</AppText>
        </View>
      </Card>

      {cancelError ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {cancelError}
        </AppText>
      ) : null}
      {canCancel ? (
        <Button kind="danger" label="Batalkan pesanan" loading={submitting} onPress={confirmCancel} />
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14, paddingBottom: 6 },
  code: { letterSpacing: 2 },
  items: { gap: 14 },
});
