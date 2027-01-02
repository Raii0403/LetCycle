import { DepositPhoto } from "@/components/deposit/DepositPhoto";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { colors } from "@/constants/colors";
import { commonStyles } from "@/styles/common";
import type { DepositRow } from "@/types/home";
import { formatDateTime, formatKg, formatNumber, formatRupiah } from "@/utils/format";
import { View } from "react-native";

// Rincian satu setoran. Tombol ubah dan batalkan hanya ada jika fungsinya diberikan.
export function DepositSheet({
  deposit,
  onClose,
  onEdit,
  onCancel,
}: {
  deposit: DepositRow | null;
  onClose: () => void;
  onEdit?: () => void;
  onCancel?: () => void;
}) {
  const waiting = deposit?.status === "menunggu";
  // Array of object, ditampilkan dengan map(). Baris yang kosong tidak ditampilkan.
  const rows = deposit
    ? [
        { label: "Dicatat", value: formatDateTime(deposit.created_at) },
        { label: waiting ? "Perkiraan berat" : "Berat", value: formatKg(deposit.weight_kg) },
        { label: waiting ? "Perkiraan nilai" : "Nilai", value: formatRupiah(deposit.amount) },
        { label: "Poin", value: formatNumber(deposit.points) },
        { label: "Jumlah botol", value: deposit.bottle_count > 0 ? String(deposit.bottle_count) : "" },
        { label: "Tempat setor", value: deposit.place_name },
        { label: "Catatan", value: deposit.note },
        { label: "Alasan admin", value: deposit.admin_note ?? "" },
      ].filter((row) => row.value !== "")
    : [];

  return (
    <Sheet visible={deposit !== null} title={deposit?.category_name ?? ""} onClose={onClose}>
      {deposit ? (
        <>
          <StatusBadge status={deposit.status} />
          {deposit.photo_path ? <DepositPhoto path={deposit.photo_path} /> : null}
          <View>
            {rows.map((row) => (
              <View key={row.label} style={[commonStyles.spread, { minHeight: 36 }]}>
                <AppText color={colors.muted}>{row.label}</AppText>
                <AppText variant="label" style={{ flexShrink: 1, textAlign: "right" }}>
                  {row.value}
                </AppText>
              </View>
            ))}
          </View>
          {waiting && onEdit && onCancel ? (
            <>
              <Button label="Ubah setoran" onPress={onEdit} />
              <Button kind="danger" label="Batalkan setoran" onPress={onCancel} />
            </>
          ) : (
            <Button kind="outline" label="Tutup" onPress={onClose} />
          )}
        </>
      ) : null}
    </Sheet>
  );
}
