// Demo notifikasi lokal: instan, 10 detik, harian 20.00, batal satu, batal semua.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { colors } from "@/constants/colors";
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
import type { NotificationRequest } from "expo-notifications";
import { useCallback, useEffect, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

export default function LocalNotificationScreen() {
  const [scheduled, setScheduled] = useState<NotificationRequest[]>([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false); // contoh: tidak didukung di web

  const refresh = useCallback(async () => {
    try {
      setScheduled(await listScheduled());
      setLoadError(false);
    } catch {
      setLoadError(true);
    }
  }, []);

  // Muat daftar saat layar dibuka; setState di callback promise, bukan di badan effect.
  useEffect(() => {
    let active = true;
    listScheduled()
      .then((list) => {
        if (active) setScheduled(list);
      })
      .catch(() => {
        if (active) setLoadError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Bungkus aksi: cek izin, jalankan, tampilkan status, muat ulang daftar.
  async function run(action: () => Promise<unknown>, done: string) {
    try {
      if (!(await ensurePermission())) {
        setStatus("Izin notifikasi ditolak. Aktifkan di pengaturan HP.");
        return;
      }
      await action();
      setStatus(done);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Gagal memproses notifikasi.");
    } finally {
      await refresh();
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Notifikasi Lokal</Text>
      <Text style={styles.subtitle}>Ketuk notifikasi untuk membuka layar tujuannya.</Text>

      <ActionButton
        label="Kirim sekarang (ajakan memilah)"
        onPress={() => void run(() => sendNow(), "Notifikasi instan dikirim.")}
      />
      <ActionButton
        label="Kirim 10 detik lagi (ajakan setor)"
        onPress={() => void run(() => sendInSeconds(10), "Notifikasi dijadwalkan 10 detik lagi.")}
      />
      <ActionButton
        label="Pengingat harian 20.00"
        onPress={() => void run(() => scheduleDaily(20, 0), "Pengingat harian 20.00 aktif.")}
      />
      <ActionButton
        label="Batalkan semua"
        variant="outline"
        onPress={() => void run(cancelAll, "Semua jadwal dibatalkan.")}
      />

      {status ? <Text style={styles.status}>{status}</Text> : null}

      <Text style={styles.sectionTitle}>Terjadwal ({scheduled.length})</Text>
      {loading ? (
        <Loading message="Memuat jadwal..." />
      ) : loadError ? (
        <ErrorMessage message="Jadwal notifikasi tidak dapat dimuat." onRetry={() => void refresh()} />
      ) : scheduled.length === 0 ? (
        <Text style={styles.empty}>Belum ada notifikasi terjadwal.</Text>
      ) : (
        scheduled.map((n) => (
          <View key={n.identifier} style={styles.item}>
            <View style={{ flex: 1 }}>
              <Text style={styles.itemTitle}>{n.content.title}</Text>
              <Text style={styles.itemId} numberOfLines={1}>
                ID: {n.identifier}
                {n.identifier === DAILY_REMINDER_ID ? " (harian)" : ""}
              </Text>
            </View>
            <Pressable
              accessibilityRole="button"
              style={styles.cancel}
              onPress={() => void run(() => cancelById(n.identifier), "Satu jadwal dibatalkan.")}
            >
              <Text style={styles.cancelText}>Batal</Text>
            </Pressable>
          </View>
        ))
      )}
    </ScrollView>
  );
}

function ActionButton({
  label,
  onPress,
  variant = "solid",
}: {
  label: string;
  onPress: () => void;
  variant?: "solid" | "outline";
}) {
  const outline = variant === "outline";
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, outline && styles.buttonOutline, pressed && { opacity: 0.8 }]}
    >
      <Text style={[styles.buttonText, outline && { color: colors.forest }]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paleMint },
  content: { width: "100%", maxWidth: 720, alignSelf: "center", padding: 20, gap: 10 },
  title: { color: colors.ink, fontSize: 22, fontWeight: "800" },
  subtitle: { color: colors.muted, marginBottom: 8 },
  button: {
    minHeight: 48,
    borderRadius: 14,
    paddingHorizontal: 16,
    justifyContent: "center",
    backgroundColor: colors.forest,
  },
  buttonOutline: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.forest },
  buttonText: { color: colors.white, fontWeight: "700" },
  status: { color: colors.green, fontWeight: "600", marginTop: 4 },
  sectionTitle: { color: colors.ink, fontSize: 16, fontWeight: "800", marginTop: 16 },
  empty: { color: colors.muted },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    padding: 12,
    borderRadius: 14,
    backgroundColor: colors.white,
  },
  itemTitle: { color: colors.ink, fontWeight: "700" },
  itemId: { color: colors.muted, fontSize: 11, marginTop: 2 },
  cancel: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 10, backgroundColor: colors.mint },
  cancelText: { color: colors.forest, fontWeight: "700" },
});
