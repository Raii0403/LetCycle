// Layanan notifikasi LetCycle (lokal + token push Expo).
import Constants, { ExecutionEnvironment } from "expo-constants";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import type { NotificationRoute } from "@/lib/notificationRouting";

// ID channel baru: importance channel lama tidak bisa dinaikkan lewat kode.
export const REMINDER_CHANNEL_ID = "letcycle-reminders-v2";
// Channel untuk push dari expo.dev/notifications (isi Channel ID: default).
export const PUSH_CHANNEL_ID = "default";
// ID tetap agar pengingat harian tidak terjadwal dobel.
export const DAILY_REMINDER_ID = "letcycle-daily-reminder";

// Notifikasi tetap tampil walau aplikasi sedang dibuka (foreground).
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

type Message = { title: string; body: string; screen: NotificationRoute };

// Isi pesan + layar tujuan saat diketuk.
export const messages = {
  sort: {
    title: "Ayo pilah sampahmu ♻️",
    body: "Pisahkan plastik, kertas, dan organik sebelum dibuang.",
    screen: "/",
  },
  deposit: {
    title: "Saatnya setor sampah 🚮",
    body: "Cari bank sampah terdekat dan kumpulkan poinmu.",
    screen: "/location",
  },
  daily: {
    title: "Sudah setor hari ini?",
    body: "Bawa sampah terpilahmu ke bank sampah terdekat.",
    screen: "/location",
  },
} satisfies Record<string, Message>;

function toContent(m: Message): Notifications.NotificationContentInput {
  return { title: m.title, body: m.body, data: { screen: m.screen } };
}

// true jika channel LetCycle berhasil dibuat (hanya Android).
let channelReady = false;
let channelSetup: Promise<void> | null = null; // cukup dicoba sekali per sesi

// Android wajib punya channel; iOS diabaikan.
// Jika gagal (contoh: di Expo Go), notifikasi tetap jalan memakai channel bawaan.
export function ensureChannel(): Promise<void> {
  if (Platform.OS !== "android") return Promise.resolve();
  channelSetup ??= Promise.all([
    // Untuk notifikasi lokal LetCycle.
    Notifications.setNotificationChannelAsync(REMINDER_CHANNEL_ID, {
      name: "Pengingat LetCycle",
      importance: Notifications.AndroidImportance.HIGH,
    }),
    // Untuk push dari server dengan channelId "default": HIGH agar muncul pop-up.
    Notifications.setNotificationChannelAsync(PUSH_CHANNEL_ID, {
      name: "Notifikasi LetCycle",
      importance: Notifications.AndroidImportance.HIGH,
    }),
  ])
    .then(() => {
      channelReady = true;
    })
    .catch((error: unknown) => {
      console.warn("Channel notifikasi gagal dibuat, pakai channel bawaan:", error);
    });
  return channelSetup;
}

// channelId hanya dipasang jika channel benar-benar ada.
function channelOption(): { channelId?: string } {
  return channelReady ? { channelId: REMINDER_CHANNEL_ID } : {};
}

// Minta izin bila belum ditentukan. true = boleh kirim notifikasi.
export async function ensurePermission(): Promise<boolean> {
  await ensureChannel(); // Android 13+: channel dibuat dulu agar dialog izin muncul
  const current = await Notifications.getPermissionsAsync();
  if (current.status === "granted") return true;
  if (!current.canAskAgain) return false;
  const asked = await Notifications.requestPermissionsAsync();
  return asked.status === "granted";
}

// Notifikasi instan: Android pakai trigger { channelId }, iOS pakai null.
function instantTrigger(): Notifications.NotificationTriggerInput {
  return Platform.OS === "android" && channelReady ? { channelId: REMINDER_CHANNEL_ID } : null;
}

export function sendNow(m: Message = messages.sort): Promise<string> {
  return Notifications.scheduleNotificationAsync({
    content: toContent(m),
    trigger: instantTrigger(),
  });
}

export function sendInSeconds(
  seconds: number,
  m: Message = messages.deposit,
): Promise<string> {
  return Notifications.scheduleNotificationAsync({
    content: toContent(m),
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
      seconds,
      ...channelOption(),
    },
  });
}

// Pengingat harian. Jadwal lama dengan ID sama dibatalkan dulu (anti-dobel).
export async function scheduleDaily(hour = 20, minute = 0): Promise<string> {
  await Notifications.cancelScheduledNotificationAsync(DAILY_REMINDER_ID);
  return Notifications.scheduleNotificationAsync({
    identifier: DAILY_REMINDER_ID,
    content: toContent(messages.daily),
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
      ...channelOption(),
    },
  });
}

export function cancelById(id: string): Promise<void> {
  return Notifications.cancelScheduledNotificationAsync(id);
}

export function cancelAll(): Promise<void> {
  return Notifications.cancelAllScheduledNotificationsAsync();
}

export function listScheduled(): Promise<Notifications.NotificationRequest[]> {
  return Notifications.getAllScheduledNotificationsAsync();
}

// Notifikasi setoran baru. Tidak pernah melempar error ke pemanggil.
export async function notifyDepositSaved(
  weightText: string,
  points: number,
): Promise<void> {
  try {
    if (!(await ensurePermission())) return;
    await sendNow({
      title: "Setoran berhasil dicatat",
      body: `${weightText} sampah tercatat, kamu dapat ${points} poin.`,
      screen: "/deposits",
    });
  } catch (error) {
    console.warn("Notifikasi setoran gagal:", error);
  }
}

// Token push Expo. Butuh extra.eas.projectId (isi lewat `eas init`).
export async function getPushToken(): Promise<string> {
  // Sejak SDK 53, Expo Go Android tidak mendukung push notification.
  if (
    Platform.OS === "android" &&
    Constants.executionEnvironment === ExecutionEnvironment.StoreClient
  ) {
    throw new Error("Push token tidak tersedia di Expo Go Android. Uji push memakai APK.");
  }
  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ?? Constants.easConfig?.projectId;
  if (!projectId) {
    throw new Error("projectId EAS belum ada. Jalankan `eas init` dulu.");
  }
  if (!(await ensurePermission())) {
    throw new Error("Izin notifikasi ditolak.");
  }
  try {
    const { data } = await Notifications.getExpoPushTokenAsync({ projectId });
    return data;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    if (message.includes("Expo Go")) {
      throw new Error("Push token tidak tersedia di Expo Go Android. Uji push memakai APK.");
    }
    if (message.includes("FirebaseApp") || message.includes("FCM")) {
      throw new Error("Firebase (FCM) belum dipasang di APK ini. Lihat langkah FCM di panduan.");
    }
    throw error;
  }
}
