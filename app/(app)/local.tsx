// Demo notifikasi lokal: instan, 10 detik, harian 20.00, batal satu, batal semua.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RoundButton } from "@/components/ui/RoundButton";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useLoad } from "@/hooks/useLoad";
import {
  cancelAll,
  cancelById,
  DAILY_REMINDER_ID,
  ensurePermission,
  listScheduled,
  scheduleDaily,
  sendInSeconds,
  sendNow,
} from "@/lib/notificationService";
import { commonStyles } from "@/styles/common";
import { getMessage } from "@/utils/errors";
import { useState } from "react";
import { View } from "react-native";

export default function LocalNotificationScreen() {
  const { data, loading, error, reload, retry } = useLoad(listScheduled);
  const [status, setStatus] = useState("");
  const scheduled = data ?? [];

  // Bungkus aksi: cek izin, jalankan, tampilkan status, muat ulang daftar.
  async function run(action: () => Promise<unknown>, done: string) {
    try {
      if (!(await ensurePermission())) {
        setStatus("Izin notifikasi ditolak. Aktifkan di pengaturan HP.");
        return;
      }
      await action();
      setStatus(done);
    } catch (e) {
      setStatus(getMessage(e));
    } finally {
      await reload();
    }
  }

  return (
    <Screen>
      <ScreenHeader title="Notifikasi lokal" fallback="/account" />
      <AppText color={colors.muted}>Ketuk notifikasi untuk membuka layar tujuannya.</AppText>

      <View style={commonStyles.column}>
        <Button
          label="Kirim sekarang"
          onPress={() => void run(() => sendNow(), "Notifikasi instan dikirim.")}
        />
        <Button
          label="Kirim 10 detik lagi"
          onPress={() => void run(() => sendInSeconds(10), "Notifikasi dijadwalkan 10 detik lagi.")}
        />
        <Button
          label="Pengingat harian 20.00"
          onPress={() => void run(() => scheduleDaily(20, 0), "Pengingat harian 20.00 aktif.")}
        />
        <Button
          kind="outline"
          label="Batalkan semua"
          onPress={() => void run(cancelAll, "Semua jadwal dibatalkan.")}
        />
      </View>
      {status ? <AppText color={colors.green}>{status}</AppText> : null}

      <AppText variant="h3">Terjadwal ({scheduled.length})</AppText>
      {loading ? (
        <Loading message="Memuat jadwal..." />
      ) : error ? (
        <ErrorMessage message="Jadwal notifikasi tidak dapat dimuat." onRetry={() => void retry()} />
      ) : scheduled.length === 0 ? (
        <AppText color={colors.muted}>Belum ada notifikasi terjadwal.</AppText>
      ) : (
        scheduled.map((n) => (
          <Card key={n.identifier} style={commonStyles.row}>
            <View style={commonStyles.flex}>
              <AppText variant="strong">{n.content.title}</AppText>
              <AppText variant="small" color={colors.muted} numberOfLines={1}>
                ID: {n.identifier}
                {n.identifier === DAILY_REMINDER_ID ? " (harian)" : ""}
              </AppText>
            </View>
            <RoundButton
              icon="x"
              label="Batalkan jadwal ini"
              size={44}
              background={colors.soft}
              onPress={() => void run(() => cancelById(n.identifier), "Satu jadwal dibatalkan.")}
            />
          </Card>
        ))
      )}
    </Screen>
  );
}
