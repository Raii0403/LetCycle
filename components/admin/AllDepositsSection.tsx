import { DepositItem } from "@/components/DepositItem";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { useHomeData } from "@/context/HomeDataContext";
import { fetchAllProfiles } from "@/services/profileService";
import { adminStyles } from "@/styles/admin";
import { commonStyles } from "@/styles/common";
import { formatKg, formatNumber } from "@/utils/format";
import { useEffect, useState } from "react";
import { Text, View } from "react-native";

// Semua setoran dari semua pengguna (hanya dibaca). RLS yang menjamin hanya admin menerimanya.
export function AllDepositsSection() {
  const { allDeposits, loading, error, retry } = useHomeData();
  const [names, setNames] = useState<Record<string, string>>({}); // id pengguna -> username

  // Dimuat ulang saat daftar setoran berubah, supaya nama penyetor baru ikut terbaca.
  useEffect(() => {
    let active = true;
    fetchAllProfiles()
      .then((profiles) => {
        if (active) setNames(Object.fromEntries(profiles.map((p) => [p.id, p.username])));
      })
      .catch((e: unknown) => console.warn("Nama penyetor tidak terbaca:", e));
    return () => {
      active = false;
    };
  }, [allDeposits]);

  const totalKg = allDeposits.reduce((sum, d) => sum + Number(d.weight_kg), 0);
  const totalAmount = allDeposits.reduce((sum, d) => sum + d.amount, 0);

  return (
    <View style={commonStyles.card}>
      <View style={commonStyles.sectionHeader}>
        <Text style={commonStyles.sectionTitle}>Semua Setoran ({allDeposits.length})</Text>
      </View>
      {loading ? (
        <Loading message="Memuat semua setoran..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void retry()} />
      ) : allDeposits.length === 0 ? (
        <Text style={commonStyles.empty}>Belum ada setoran dari pengguna.</Text>
      ) : (
        <>
          <Text style={adminStyles.total}>
            Total {formatKg(totalKg)} · Rp {formatNumber(totalAmount)}
          </Text>
          <View style={adminStyles.list}>
            {allDeposits.map((d) => (
              <DepositItem key={d.id} deposit={d} owner={names[d.user_id] ?? "Pengguna"} />
            ))}
          </View>
        </>
      )}
    </View>
  );
}
