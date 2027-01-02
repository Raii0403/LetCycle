// Pengingat setor: notifikasi lokal harian. Jadwalnya disimpan sistem HP,
// jadi tetap berjalan walau aplikasi ditutup.
import { Loading } from "@/components/Loading";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RoundButton } from "@/components/ui/RoundButton";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useLoad } from "@/hooks/useLoad";
import { useSubmit } from "@/hooks/useSubmit";
import {
  cancelById,
  DAILY_REMINDER_ID,
  ensurePermission,
  getDailyReminder,
  scheduleDaily,
} from "@/lib/notificationService";
import { commonStyles } from "@/styles/common";
import { formatClock } from "@/utils/format";
import { openAppSettings } from "@/utils/settings";
import { useState } from "react";
import { Platform, StyleSheet, Switch, View } from "react-native";

const DEFAULT_TIME = { hour: 16, minute: 0 };

export default function ReminderScreen() {
  const { data: saved, loading, reload } = useLoad(getDailyReminder);
  const { submitting, error, submit } = useSubmit();
  const [picked, setPicked] = useState<typeof DEFAULT_TIME | null>(null); // jam yang belum disimpan
  const [denied, setDenied] = useState(false);

  const active = saved !== null;
  const time = picked ?? saved ?? DEFAULT_TIME;
  const changed = active && picked !== null && formatClock(picked.hour, picked.minute) !== formatClock(saved.hour, saved.minute);

  // Sisa bagi membuat jam berputar: 23 + 1 = 0, dan 0 - 1 = 23.
  const changeHour = (step: number) => setPicked({ ...time, hour: (time.hour + step + 24) % 24 });
  const changeMinute = (step: number) => setPicked({ ...time, minute: (time.minute + step + 60) % 60 });

  async function turnOn() {
    if (Platform.OS === "web") throw new Error("Pengingat hanya tersedia di aplikasi Android atau iOS.");
    const allowed = await ensurePermission();
    setDenied(!allowed);
    if (!allowed) throw new Error("Izin notifikasi ditolak. Aktifkan lewat Pengaturan HP.");
    await scheduleDaily(time.hour, time.minute);
    await reload();
    setPicked(null);
  }

  async function turnOff() {
    await cancelById(DAILY_REMINDER_ID);
    await reload();
  }

  // Array of object untuk dua pengatur: jam dan menit.
  const steppers = [
    { label: "Jam", value: time.hour, step: 1, change: changeHour },
    { label: "Menit", value: time.minute, step: 5, change: changeMinute },
  ];

  return (
    <Screen>
      <ScreenHeader title="Pengingat setor" fallback="/account" />
      {loading ? (
        <Loading message="Memuat pengingat..." />
      ) : (
        <>
          <Card style={commonStyles.spread}>
            <View style={commonStyles.flex}>
              <AppText variant="strong">Ingatkan setiap hari</AppText>
              <AppText variant="small" color={colors.muted}>
                {active ? `Aktif pukul ${formatClock(saved.hour, saved.minute)}` : "Mati"}
              </AppText>
            </View>
            <Switch
              accessibilityLabel="Pengingat setor"
              value={active}
              disabled={submitting}
              onValueChange={(on) => void submit(on ? turnOn : turnOff)}
              trackColor={{ true: colors.green, false: "#C9D2C6" }}
              thumbColor={colors.white}
            />
          </Card>

          <View style={commonStyles.tealCard}>
            <AppText variant="number" color={colors.white} style={commonStyles.center}>
              {formatClock(time.hour, time.minute)}
            </AppText>
            {steppers.map(({ label, step, change }) => (
              <View key={label} style={[commonStyles.spread, styles.stepper]}>
                <RoundButton
                  icon="minus"
                  label={`Kurangi ${label.toLowerCase()}`}
                  background={colors.accent}
                  onPress={() => change(-step)}
                />
                <AppText color={colors.onTeal}>{label}</AppText>
                <RoundButton
                  icon="plus"
                  label={`Tambah ${label.toLowerCase()}`}
                  background={colors.accent}
                  onPress={() => change(step)}
                />
              </View>
            ))}
          </View>
          {changed ? (
            <Button label="Simpan jam baru" loading={submitting} onPress={() => void submit(turnOn)} />
          ) : null}
          {error ? (
            <AppText accessibilityRole="alert" color={colors.danger}>
              {error}
            </AppText>
          ) : null}
          {denied ? (
            <Button kind="outline" label="Buka Pengaturan" onPress={() => void openAppSettings()} />
          ) : null}
          <AppText color={colors.muted}>
            Notifikasi muncul setiap hari pada jam ini, walau aplikasi sedang ditutup.
          </AppText>
        </>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({ stepper: { marginTop: 14 } });
