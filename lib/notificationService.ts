import Constants from "expo-constants";
import * as Device from "expo-device";
import { AndroidImportance } from "expo-notifications";
import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

const ANDROID_PUSH_CHANNEL_ID = "default";

export async function registerForPushNotificationsAsync(): Promise<string> {
  if (Platform.OS === "web" || !Device.isDevice) {
    throw new Error("Pendaftaran token push hanya tersedia di perangkat fisik.");
  }

  const projectId =
    Constants.expoConfig?.extra?.eas?.projectId ??
    Constants.easConfig?.projectId;

  if (!projectId) {
    throw new Error(
      "Project ID EAS belum ditemukan. Tambahkan projectId EAS yang valid ke konfigurasi aplikasi.",
    );
  }

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(ANDROID_PUSH_CHANNEL_ID, {
      name: "Pemberitahuan LetCycle",
      importance: AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#F6C94A",
      sound: "default",
    });
  }

  const { status: existingStatus } = await Notifications.getPermissionsAsync();
  const { status: finalStatus } =
    existingStatus === "granted"
      ? { status: existingStatus }
      : await Notifications.requestPermissionsAsync();

  if (finalStatus !== "granted") {
    throw new Error(
      "Izin notifikasi tidak diberikan. Aktifkan izin notifikasi LetCycle untuk mendaftar token push.",
    );
  }

  const pushToken = await Notifications.getExpoPushTokenAsync({ projectId });
  return pushToken.data;
}
