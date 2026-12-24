import { colors } from "@/constants/colors";
import { AndroidImportance } from "expo-notifications";
import * as Notifications from "expo-notifications";
import { useEffect, useState } from "react";
import {
  Alert,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ANDROID_CHANNEL_ID = "letcycle-reminders";

type ScheduledReminder = {
  id: string;
  label: string;
};

export default function LocalNotificationsScreen() {
  const [scheduledReminders, setScheduledReminders] = useState<
    ScheduledReminder[]
  >([]);
  const [isWorking, setIsWorking] = useState(false);

  useEffect(() => {
    let isMounted = true;

    Notifications.getAllScheduledNotificationsAsync()
      .then((requests) => {
        if (isMounted) {
          setScheduledReminders(
            requests.map((request) => ({
              id: request.identifier,
              label: request.content.title ?? "Pengingat terjadwal",
            })),
          );
        }
      })
      .catch((error: unknown) => {
        if (isMounted) {
          Alert.alert(
            "Jadwal tidak dapat dimuat",
            error instanceof Error ? error.message : "Tidak dapat membaca jadwal notifikasi.",
          );
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  async function prepareNotifications() {
    if (Platform.OS === "android") {
      await Notifications.setNotificationChannelAsync(ANDROID_CHANNEL_ID, {
        name: "Pengingat LetCycle",
        importance: AndroidImportance.DEFAULT,
        sound: "default",
      });
    }

    const { status: currentStatus } =
      await Notifications.getPermissionsAsync();
    const { status } =
      currentStatus === "granted"
        ? { status: currentStatus }
        : await Notifications.requestPermissionsAsync();

    if (status !== "granted") {
      Alert.alert(
        "Izin notifikasi diperlukan",
        "Aktifkan izin notifikasi LetCycle di pengaturan perangkat untuk menerima pengingat.",
      );
      return false;
    }

    return true;
  }

  async function sendImmediateNotification() {
    setIsWorking(true);
    try {
      if (!(await prepareNotifications())) return;

      await Notifications.scheduleNotificationAsync({
        content: {
          title: "LetCycle: Saatnya memilah ♻️",
          body: "Pisahkan sampah organik, anorganik, dan yang bisa didaur ulang.",
          data: { screen: "/" },
          sound: "default",
          ...(Platform.OS === "android"
            ? { channelId: ANDROID_CHANNEL_ID }
            : {}),
        },
        trigger: null,
      });
    } catch (error) {
      Alert.alert(
        "Notifikasi gagal",
        error instanceof Error ? error.message : "Tidak dapat mengirim notifikasi.",
      );
    } finally {
      setIsWorking(false);
    }
  }

  async function scheduleReminder() {
    setIsWorking(true);
    try {
      if (!(await prepareNotifications())) return;

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Pengingat LetCycle",
          body: "Jangan lupa setorkan barang daur ulang yang sudah terkumpul.",
          data: { screen: "/" },
          sound: "default",
          ...(Platform.OS === "android"
            ? { channelId: ANDROID_CHANNEL_ID }
            : {}),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds: 10,
        },
      });

      setScheduledReminders((reminders) => [
        ...reminders,
        { id: notificationId, label: "Pengingat 10 detik" },
      ]);
      Alert.alert("Pengingat dijadwalkan", "Notifikasi akan muncul dalam 10 detik.");
    } catch (error) {
      Alert.alert(
        "Pengingat gagal dijadwalkan",
        error instanceof Error ? error.message : "Tidak dapat menjadwalkan notifikasi.",
      );
    } finally {
      setIsWorking(false);
    }
  }

  async function scheduleDailyReminder() {
    setIsWorking(true);
    try {
      if (!(await prepareNotifications())) return;

      const notificationId = await Notifications.scheduleNotificationAsync({
        content: {
          title: "Pengingat Daur Ulang Harian ♻️",
          body: "Sudah waktunya memilah atau menyetorkan barang daur ulangmu.",
          data: { screen: "/" },
          sound: "default",
          ...(Platform.OS === "android"
            ? { channelId: ANDROID_CHANNEL_ID }
            : {}),
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.DAILY,
          hour: 20,
          minute: 0,
          ...(Platform.OS === "android"
            ? { channelId: ANDROID_CHANNEL_ID }
            : {}),
        },
      });

      setScheduledReminders((reminders) => [
        ...reminders,
        { id: notificationId, label: "Pengingat harian pukul 20.00" },
      ]);
      Alert.alert(
        "Pengingat harian dijadwalkan",
        "LetCycle akan mengingatkanmu setiap hari pukul 20.00.",
      );
    } catch (error) {
      Alert.alert(
        "Pengingat harian gagal dijadwalkan",
        error instanceof Error ? error.message : "Tidak dapat menjadwalkan notifikasi.",
      );
    } finally {
      setIsWorking(false);
    }
  }

  async function cancelReminder(notificationId: string) {
    setIsWorking(true);
    try {
      await Notifications.cancelScheduledNotificationAsync(
        notificationId,
      );
      setScheduledReminders((reminders) =>
        reminders.filter((reminder) => reminder.id !== notificationId),
      );
      Alert.alert("Pengingat dibatalkan", "Notifikasi terjadwal tidak akan muncul.");
    } catch (error) {
      Alert.alert(
        "Pembatalan gagal",
        error instanceof Error ? error.message : "Tidak dapat membatalkan pengingat.",
      );
    } finally {
      setIsWorking(false);
    }
  }

  async function clearAllNotifications() {
    setIsWorking(true);
    try {
      await Notifications.cancelAllScheduledNotificationsAsync();
      setScheduledReminders([]);
      await Notifications.dismissAllNotificationsAsync();
      Alert.alert(
        "Notifikasi dibersihkan",
        "Semua jadwal dibatalkan dan notifikasi di baki dihapus.",
      );
    } catch (error) {
      Alert.alert(
        "Pembersihan gagal",
        error instanceof Error ? error.message : "Tidak dapat membersihkan notifikasi.",
      );
    } finally {
      setIsWorking(false);
    }
  }

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.introCard}>
          <Text style={styles.eyebrow}>NOTIFIKASI LOKAL</Text>
          <Text style={styles.title}>Tetap ingat aksi kecil untuk bumi</Text>
          <Text style={styles.description}>
            Coba pemberitahuan langsung atau jadwalkan pengingat pemilahan dan
            daur ulang. Pengingat lokal berjalan di perangkat tanpa server.
          </Text>
        </View>

        <Pressable
          accessibilityRole="button"
          disabled={isWorking}
          onPress={() => void sendImmediateNotification()}
          style={[styles.button, isWorking && styles.disabledButton]}
        >
          <Text style={styles.buttonText}>Kirim Notifikasi Sekarang</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          disabled={isWorking}
          onPress={() => void scheduleReminder()}
          style={[styles.button, styles.secondaryButton, isWorking && styles.disabledButton]}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>
            Jadwalkan Pengingat 10 Detik
          </Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          disabled={isWorking}
          onPress={() => void scheduleDailyReminder()}
          style={[styles.button, styles.secondaryButton, isWorking && styles.disabledButton]}
        >
          <Text style={[styles.buttonText, styles.secondaryButtonText]}>
            Jadwalkan Pengingat Harian 20.00
          </Text>
        </Pressable>

        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>Status pengingat</Text>
          {scheduledReminders.length > 0 ? (
            scheduledReminders.map((reminder) => (
              <View key={reminder.id} style={styles.reminderRow}>
                <Text style={styles.statusText}>{reminder.label}</Text>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`Batalkan ${reminder.label}`}
                  disabled={isWorking}
                  onPress={() => void cancelReminder(reminder.id)}
                  style={[styles.cancelButton, isWorking && styles.disabledButton]}
                >
                  <Text style={styles.cancelButtonText}>Batalkan</Text>
                </Pressable>
              </View>
            ))
          ) : (
            <Text style={styles.statusText}>Belum ada pengingat tertunda.</Text>
          )}
          {scheduledReminders.length > 0 ? (
            <Pressable
              accessibilityRole="button"
              disabled={isWorking}
              onPress={() => void clearAllNotifications()}
              style={[styles.cancelButton, isWorking && styles.disabledButton]}
            >
              <Text style={styles.cancelButtonText}>
                Batalkan Semua Jadwal & Bersihkan Baki
              </Text>
            </Pressable>
          ) : null}
          {scheduledReminders.length === 0 ? (
            <Pressable
              accessibilityRole="button"
              disabled={isWorking}
              onPress={() => void clearAllNotifications()}
              style={[styles.cancelButton, isWorking && styles.disabledButton]}
            >
              <Text style={styles.cancelButtonText}>Bersihkan Baki Notifikasi</Text>
            </Pressable>
          ) : null}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.paleMint,
  },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    padding: 20,
    gap: 14,
  },
  introCard: {
    padding: 20,
    borderRadius: 18,
    backgroundColor: colors.white,
    gap: 8,
  },
  eyebrow: {
    color: colors.green,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },
  title: {
    color: colors.ink,
    fontSize: 23,
    fontWeight: "800",
  },
  description: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  button: {
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: colors.forest,
    padding: 15,
  },
  buttonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "800",
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: colors.forest,
    backgroundColor: colors.white,
  },
  secondaryButtonText: {
    color: colors.forest,
  },
  disabledButton: {
    opacity: 0.55,
  },
  statusCard: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: colors.mint,
    gap: 8,
  },
  statusTitle: {
    color: colors.ink,
    fontSize: 16,
    fontWeight: "800",
  },
  statusText: {
    color: colors.muted,
    fontSize: 14,
  },
  reminderRow: {
    gap: 6,
  },
  cancelButton: {
    alignSelf: "flex-start",
    marginTop: 6,
    borderRadius: 10,
    backgroundColor: "#A63D40",
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  cancelButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
