// Tab Setoran: total dari setoran yang selesai, filter status, dan riwayat.
import { DepositCard } from "@/components/deposit/DepositCard";
import { DepositSheet } from "@/components/deposit/DepositSheet";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { ChipRow } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { depositService } from "@/services/depositService";
import { commonStyles } from "@/styles/common";
import type { DepositRow } from "@/types/home";
import { confirmAction, showMessage } from "@/utils/confirm";
import { getMessage } from "@/utils/errors";
import { formatKg, formatNumber, formatRupiah } from "@/utils/format";
import { useRouter } from "expo-router";
import { useState } from "react";
import { View } from "react-native";

const FILTERS = ["Semua", "Menunggu", "Selesai", "Ditolak"] as const;

export default function DepositsScreen() {
  const router = useRouter();
  const { deposits, totals, loading, error, refreshing, refresh, retry, reload } = useHomeData();
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("Semua");
  const [opened, setOpened] = useState<DepositRow | null>(null);

  // Nama filter sama dengan nilai kolom status, hanya beda huruf besar.
  const shown = deposits.filter((d) => filter === "Semua" || d.status === filter.toLowerCase());
  const openForm = () => router.push("/deposit-form");

  function editDeposit(deposit: DepositRow) {
    setOpened(null);
    router.push({ pathname: "/deposit-form", params: { id: deposit.id } });
  }

  function cancelDeposit(deposit: DepositRow) {
    confirmAction("Batalkan setoran", `Batalkan setoran ${deposit.category_name} ini?`, "Batalkan", async () => {
      try {
        await depositService.remove(deposit.id);
        setOpened(null);
      } catch (e) {
        showMessage("Gagal", getMessage(e));
      }
      await reload();
    });
  }

  return (
    <Screen
      topColor={colors.accent}
      refreshing={refreshing}
      onRefresh={() => void refresh()}
      hero={
        <View style={[commonStyles.hero, { backgroundColor: colors.accent }]}>
          <AppText variant="h1" color={colors.teal}>
            Setoran
          </AppText>
          <View style={[commonStyles.spread, { marginTop: 14, marginBottom: 14, alignItems: "flex-end" }]}>
            <View style={commonStyles.flex}>
              <AppText variant="label" color={colors.teal}>
                Total nilai setoran
              </AppText>
              <AppText variant="number" color={colors.teal} numberOfLines={1} adjustsFontSizeToFit>
                {formatRupiah(totals.amount)}
              </AppText>
            </View>
            <View style={{ alignItems: "flex-end", paddingBottom: 4 }}>
              <AppText variant="strong" color={colors.teal}>
                {formatKg(totals.kg)}
              </AppText>
              <AppText variant="strong" color={colors.teal}>
                {formatNumber(totals.points)} poin
              </AppText>
            </View>
          </View>
          <Button icon="plus" label="Catat setoran" onPress={openForm} />
        </View>
      }
    >
      <ChipRow options={FILTERS} value={filter} onChange={setFilter} />

      {loading ? (
        <Loading message="Memuat setoran..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void retry()} />
      ) : deposits.length === 0 ? (
        <EmptyState
          icon="refresh-ccw"
          title="Belum ada setoran"
          message="Catat sampah pertamamu. Nilainya masuk setelah ditimbang admin."
        />
      ) : shown.length === 0 ? (
        <AppText color={colors.muted}>Tidak ada setoran berstatus {filter.toLowerCase()}.</AppText>
      ) : (
        <View style={commonStyles.column}>
          {shown.map((deposit) => (
            <DepositCard key={deposit.id} deposit={deposit} onPress={() => setOpened(deposit)} />
          ))}
        </View>
      )}

      <DepositSheet
        deposit={opened}
        onClose={() => setOpened(null)}
        onEdit={() => opened && editDeposit(opened)}
        onCancel={() => opened && cancelDeposit(opened)}
      />
    </Screen>
  );
}
