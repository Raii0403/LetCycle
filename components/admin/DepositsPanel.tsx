import { MaterialBox } from "@/components/art/MaterialArt";
import { ScaleDial } from "@/components/art/ScaleDial";
import { DepositCard } from "@/components/deposit/DepositCard";
import { DepositPhoto } from "@/components/deposit/DepositPhoto";
import { DepositSheet } from "@/components/deposit/DepositSheet";
import { checkWeight, WeightStepper } from "@/components/deposit/WeightStepper";
import { FormModal } from "@/components/FormModal";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { useLoad } from "@/hooks/useLoad";
import { useSubmit } from "@/hooks/useSubmit";
import { verifyDeposit } from "@/services/depositService";
import { fetchUsernames } from "@/services/profileService";
import { notifyDepositVerified } from "@/services/pushService";
import { commonStyles } from "@/styles/common";
import type { DepositRow } from "@/types/home";
import { formatDateTime, formatDecimal, formatKg, formatRupiah, parseDecimal } from "@/utils/format";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

// Satu setoran yang menunggu: foto, timbangan, nilai akhir, lalu Selesai atau Tolak.
function VerifyCard({ deposit, depositor }: { deposit: DepositRow; depositor: string }) {
  const { categories, reload } = useHomeData();
  const [weight, setWeight] = useState(formatDecimal(deposit.weight_kg));
  const [rejecting, setRejecting] = useState(false);
  const { submitting, error, submit } = useSubmit();

  const weightKg = parseDecimal(weight) || 0;
  // Kategori yang sudah dihapus: pakai harga saat setoran dicatat, sama seperti di database.
  const price =
    categories.find((c) => c.id === deposit.category_id)?.price_per_kg ??
    deposit.amount / deposit.weight_kg;

  async function finish() {
    const problem = checkWeight(weight);
    if (problem) throw new Error(problem);
    await verifyDeposit(deposit.id, "selesai", weightKg, null);
    void notifyDepositVerified(deposit.id, "selesai");
    await reload();
  }

  async function reject(reason: string) {
    await verifyDeposit(deposit.id, "ditolak", null, reason);
    void notifyDepositVerified(deposit.id, "ditolak");
    await reload();
  }

  return (
    <Card style={styles.card}>
      <View style={commonStyles.row}>
        <MaterialBox name={deposit.category_name} />
        <View style={commonStyles.flex}>
          <AppText variant="h3">
            {deposit.category_name} dari {depositor}
          </AppText>
          <AppText variant="small" color={colors.muted}>
            Perkiraan pengguna {formatKg(deposit.weight_kg)}
          </AppText>
          <AppText variant="small" color={colors.muted}>
            {[deposit.place_name, formatDateTime(deposit.created_at)].filter(Boolean).join(", ")}
          </AppText>
        </View>
      </View>
      {deposit.bottle_count > 0 ? <AppText>Jumlah botol: {deposit.bottle_count}</AppText> : null}
      {deposit.note ? <AppText>Catatan: {deposit.note}</AppText> : null}
      {deposit.photo_path ? (
        <DepositPhoto path={deposit.photo_path} />
      ) : (
        <AppText variant="small" color={colors.muted}>
          Pengguna tidak menyertakan foto.
        </AppText>
      )}

      <View style={commonStyles.softCard}>
        <ScaleDial weight={weightKg} />
        <WeightStepper value={weight} onChange={setWeight} color={colors.text} />
      </View>

      <View style={commonStyles.spread}>
        <AppText>Nilai akhir</AppText>
        <AppText variant="h2">{formatRupiah(price * weightKg)}</AppText>
      </View>
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
      <View style={commonStyles.row}>
        <Button
          kind="danger"
          label="Tolak"
          disabled={submitting}
          style={styles.reject}
          onPress={() => setRejecting(true)}
        />
        <Button
          label="Selesai"
          loading={submitting}
          style={styles.finish}
          onPress={() => void submit(finish)}
        />
      </View>

      {rejecting ? (
        <FormModal
          title={`Tolak setoran ${deposit.category_name}?`}
          submitLabel="Tolak setoran"
          fields={[{ key: "reason", label: "Alasan", required: true, placeholder: "Contoh: kaca sudah pecah" }]}
          onClose={() => setRejecting(false)}
          onSubmit={(values) => reject(values.reason)}
        />
      ) : null}
    </Card>
  );
}

// Semua setoran: yang menunggu di atas, yang sudah diproses di bawah.
export function DepositsPanel() {
  const { allDeposits } = useHomeData();
  const { data: users } = useLoad(fetchUsernames);
  const [opened, setOpened] = useState<DepositRow | null>(null);

  const getName = (userId: string) =>
    users?.find((user) => user.id === userId)?.username ?? "pengguna";
  const waiting = allDeposits.filter((d) => d.status === "menunggu");
  const processed = allDeposits.filter((d) => d.status !== "menunggu");

  return (
    <>
      {waiting.length === 0 ? (
        <EmptyState
          icon="check-circle"
          title="Semua setoran sudah diproses"
          message="Setoran baru dari pengguna akan muncul di sini."
        />
      ) : (
        waiting.map((deposit) => (
          <VerifyCard key={deposit.id} deposit={deposit} depositor={getName(deposit.user_id)} />
        ))
      )}

      {processed.length > 0 ? (
        <View style={commonStyles.column}>
          <AppText variant="h3">Sudah diproses</AppText>
          {processed.map((deposit) => (
            <DepositCard
              key={deposit.id}
              deposit={deposit}
              depositor={getName(deposit.user_id)}
              onPress={() => setOpened(deposit)}
            />
          ))}
        </View>
      ) : null}
      <DepositSheet deposit={opened} onClose={() => setOpened(null)} />
    </>
  );
}

const styles = StyleSheet.create({
  card: { gap: 14 },
  reject: { flex: 2 },
  finish: { flex: 3 },
});
