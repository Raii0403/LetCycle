import { FormModal } from "@/components/FormModal";
import { ItemRow } from "@/components/shop/ItemRow";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { colors } from "@/constants/colors";
import { useSubmit } from "@/hooks/useSubmit";
import { acceptOrder, completeOrder, rejectOrder } from "@/services/orderService";
import { commonStyles } from "@/styles/common";
import type { Order } from "@/types/shop";
import { formatPickupDate, formatRupiah } from "@/utils/format";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

// Satu pesanan masuk. Tombolnya mengikuti status: Setujui/Tolak, lalu isian kode ambil.
export function StoreOrderCard({ order, onChanged }: { order: Order; onChanged: () => Promise<void> }) {
  const [code, setCode] = useState("");
  const [rejecting, setRejecting] = useState(false);
  const { submitting, error, submit } = useSubmit();

  const accept = () =>
    submit(async () => {
      await acceptOrder(order.id);
      await onChanged();
    });

  const complete = () =>
    submit(async () => {
      if (code.trim().length !== 4) throw new Error("Kode ambil terdiri dari 4 karakter.");
      await completeOrder(order.id, code);
      await onChanged();
    });

  return (
    <Card style={styles.card}>
      <View style={commonStyles.spread}>
        <View style={commonStyles.flex}>
          <AppText variant="strong">{order.buyer_name}</AppText>
          <AppText variant="small" color={colors.muted}>
            Ambil {formatPickupDate(order.pickup_date)}
          </AppText>
        </View>
        <StatusBadge status={order.status} />
      </View>
      {order.order_items.map((item) => (
        <ItemRow key={item.id} name={item.name} price={item.price} imagePath={item.image_path} />
      ))}
      {order.note ? <AppText color={colors.muted}>Catatan: {order.note}</AppText> : null}
      {order.reject_reason ? (
        <AppText color={colors.muted}>Alasan ditolak: {order.reject_reason}</AppText>
      ) : null}
      <View style={commonStyles.spread}>
        <AppText>Total tunai</AppText>
        <AppText variant="price">{formatRupiah(order.total)}</AppText>
      </View>

      {order.status === "siap_diambil" ? (
        <Input
          label="Kode ambil dari pembeli"
          value={code}
          onChangeText={(text) => setCode(text.toUpperCase())}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={4}
          placeholder="4 karakter"
        />
      ) : null}
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}

      {order.status === "menunggu" ? (
        <View style={commonStyles.row}>
          <Button
            kind="danger"
            label="Tolak"
            disabled={submitting}
            style={styles.reject}
            onPress={() => setRejecting(true)}
          />
          <Button
            label="Setujui"
            loading={submitting}
            style={styles.accept}
            onPress={() => void accept()}
          />
        </View>
      ) : order.status === "siap_diambil" ? (
        <Button label="Uang diterima, selesaikan" loading={submitting} onPress={() => void complete()} />
      ) : null}

      {rejecting ? (
        <FormModal
          title={`Tolak pesanan ${order.buyer_name}?`}
          submitLabel="Tolak pesanan"
          fields={[{ key: "reason", label: "Alasan", required: true, placeholder: "Contoh: barangnya rusak" }]}
          onClose={() => setRejecting(false)}
          onSubmit={async (values) => {
            await rejectOrder(order.id, values.reason);
            await onChanged();
          }}
        />
      ) : null}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14 },
  reject: { flex: 2 },
  accept: { flex: 3 },
});
