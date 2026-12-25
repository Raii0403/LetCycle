// Mengamati notifikasi: foreground, ketukan (background), dan cold start.
import { getNotificationRoute, type NotificationRoute } from "@/lib/notificationRouting";
import { ensureChannel } from "@/lib/notificationService";
import * as Notifications from "expo-notifications";
import { usePathname, useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import { Platform } from "react-native";

type Options = { isLoggedIn: boolean; isLoading: boolean; inAuthGroup: boolean };

// Fungsi cold start hanya ada di Android/iOS (di web melempar error).
const isNative = Platform.OS !== "web";

// Kunci unik per ketukan. Pengingat harian memakai ID sama tiap hari, jadi tanggal ikut dipakai.
function responseKey(response: Notifications.NotificationResponse): string {
  const { request, date } = response.notification;
  return `${request.identifier}:${date}:${response.actionIdentifier}`;
}

export function useNotificationObserver({ isLoggedIn, isLoading, inAuthGroup }: Options) {
  const router = useRouter();
  const pathname = usePathname();
  // Tujuan tertunda: dibuka setelah sesi siap dan user sudah login.
  const [pending, setPending] = useState<NotificationRoute | null>(null);
  const handled = useRef(new Set<string>());

  useEffect(() => {
    if (!isNative) return;

    // Buat channel sejak awal agar push pertama langsung tampil sebagai pop-up.
    void ensureChannel();

    // Simpan tujuan dari satu ketukan; ketukan yang sama tidak diproses dua kali.
    function handleResponse(response: Notifications.NotificationResponse | null) {
      if (!response) return;
      if (response.actionIdentifier !== Notifications.DEFAULT_ACTION_IDENTIFIER) return;
      const key = responseKey(response);
      if (handled.current.has(key)) return;
      handled.current.add(key);
      setPending(getNotificationRoute(response.notification.request.content.data));
    }

    // a. Foreground: notifikasi masuk saat aplikasi dibuka (banner diatur handler).
    const received = Notifications.addNotificationReceivedListener((notification) => {
      console.log("Notifikasi masuk:", notification.request.content.title);
    });

    // b. Background: user mengetuk notifikasi saat aplikasi berjalan di belakang.
    const response = Notifications.addNotificationResponseReceivedListener(handleResponse);

    // c. Cold start: aplikasi dibuka dari keadaan tertutup lewat ketukan notifikasi.
    handleResponse(Notifications.getLastNotificationResponse());

    return () => {
      received.remove();
      response.remove();
    };
  }, []);

  // Navigasi hanya jika sesi sudah dimuat, user login, dan sudah keluar dari grup (auth).
  useEffect(() => {
    if (!pending || isLoading || !isLoggedIn || inAuthGroup) return;
    if (pathname !== pending) router.replace(pending);
    setPending(null);
    // Sudah ditangani: hapus agar tidak dibuka ulang saat aplikasi dimuat lagi.
    Notifications.clearLastNotificationResponse();
  }, [pending, isLoading, isLoggedIn, inAuthGroup, pathname, router]);
}
