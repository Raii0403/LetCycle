// Pesanan saya: daftar semua pembelian dengan statusnya.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ListingPhoto } from "@/components/shop/ListingPhoto";
import { AppText } from "@/components/ui/AppText";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useLoad } from "@/hooks/useLoad";
import { fetchMyOrders } from "@/services/orderService";
import { commonStyles } from "@/styles/common";
import { formatPickupDate, formatRupiah } from "@/utils/format";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import { Pressable, View } from "react-native";

export default function OrdersScreen() {
  const router = useRouter();
  const { user } = useAuth();
  const userId = user?.id ?? "";
  const load = useCallback(() => fetchMyOrders(userId), [userId]);
  const { data, loading, error, refreshing, refresh, retry } = useLoad(load);

  return (
    <Screen refreshing={refreshing} onRefresh={() => void refresh()}>
      <ScreenHeader title="Pesanan saya" fallback="/account" />
      {loading ? (
        <Loading message="Memuat pesanan..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void retry()} />
      ) : !data || data.length === 0 ? (
        <EmptyState
          icon="package"
          title="Belum ada pesanan"
          message="Barang yang kamu pesan akan tampil di sini."
          actionLabel="Lihat Marketplace"
          onAction={() => router.replace("/marketplace")}
        />
      ) : (
        data.map((order) => {
          const [first, ...others] = order.order_items;
          return (
            <Pressable
              key={order.id}
              accessibilityRole="button"
              accessibilityLabel={`Buka pesanan dari ${order.stores.name}`}
              onPress={() => router.push({ pathname: "/order/[id]", params: { id: order.id } })}
            >
              <Card style={commonStyles.row}>
                <ListingPhoto path={first?.image_path ?? null} name={first?.name ?? "Barang"} />
                <View style={[commonStyles.flex, { gap: 3 }]}>
                  <AppText variant="strong" numberOfLines={2}>
                    {first?.name}
                    {others.length > 0 ? ` dan ${others.length} lainnya` : ""}
                  </AppText>
                  <AppText variant="small" color={colors.muted} numberOfLines={2}>
                    {order.stores.name}, ambil {formatPickupDate(order.pickup_date)}
                  </AppText>
                  <View style={commonStyles.spread}>
                    <AppText variant="strong">{formatRupiah(order.total)}</AppText>
                    <StatusBadge status={order.status} />
                  </View>
                </View>
              </Card>
            </Pressable>
          );
        })
      )}
    </Screen>
  );
}
