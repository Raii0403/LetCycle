import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import type { Order } from "@/types/shop";
import { formatDateTime } from "@/utils/format";
import { Feather } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";

type Step = { label: string; time: string | null };

// Langkah yang ditampilkan bergantung pada status pesanan. time null = belum terjadi.
function getSteps(order: Order): Step[] {
  const created = { label: "Pesanan dibuat", time: order.created_at };
  const accepted = { label: "Disetujui penjual", time: order.accepted_at };
  if (order.status === "ditolak") {
    return [created, { label: "Ditolak penjual", time: order.rejected_at }];
  }
  if (order.status === "dibatalkan") {
    const cancelled = { label: "Dibatalkan pembeli", time: order.cancelled_at };
    return order.accepted_at ? [created, accepted, cancelled] : [created, cancelled];
  }
  return [created, accepted, { label: "Barang diambil dan dibayar", time: order.completed_at }];
}

// Urutan status pesanan di kartu hijau tua.
export function OrderTimeline({ order }: { order: Order }) {
  const steps = getSteps(order);
  return (
    <View>
      {steps.map((step, index) => (
        <View key={step.label} style={styles.step}>
          <View style={styles.side}>
            <View style={[styles.dot, step.time ? styles.done : null]}>
              {step.time ? <Feather name="check" size={16} color={colors.teal} /> : null}
            </View>
            {index < steps.length - 1 ? <View style={styles.line} /> : null}
          </View>
          <View style={styles.text}>
            <AppText variant="strong" color={colors.white}>
              {step.label}
            </AppText>
            <AppText variant="small" color={colors.onTeal}>
              {step.time ? formatDateTime(step.time) : "Menunggu"}
            </AppText>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  step: { flexDirection: "row", gap: 14 },
  side: { alignItems: "center" },
  dot: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#7E9C97",
    alignItems: "center",
    justifyContent: "center",
  },
  done: { borderColor: colors.accent, backgroundColor: colors.accent },
  line: { flex: 1, width: 2, backgroundColor: "#7E9C97" },
  text: { flex: 1, paddingBottom: 16, paddingTop: 2 },
});
