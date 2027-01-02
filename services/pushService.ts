import type { NotificationRoute } from "@/lib/notificationRouting";
import { getPushToken, PUSH_CHANNEL_ID } from "@/lib/notificationService";
import { supabase } from "@/lib/supabase";
import { Platform } from "react-native";

// Push antar pengguna lewat server Expo. Semua fungsi di sini tidak pernah melempar error,
// karena gagal mengirim notifikasi tidak boleh membatalkan pesanan atau setoran.

const EXPO_PUSH_URL = "https://exp.host/--/api/v2/push/send";

let savedToken: string | null = null; // token HP ini, dihapus dari database saat logout

// Dipanggil setelah login. Berhenti diam-diam jika izin ditolak atau HP tidak mendukung push.
export async function registerPushToken(): Promise<void> {
  if (Platform.OS === "web") return;
  try {
    const token = await getPushToken();
    const { error } = await supabase.rpc("save_push_token", { p_token: token });
    if (error) throw new Error(error.message);
    savedToken = token;
  } catch (error) {
    console.log("Token push tidak disimpan:", error);
  }
}

// Dipanggil sebelum logout, selagi masih punya izin menghapus barisnya.
export async function removePushToken(): Promise<void> {
  if (!savedToken) return;
  try {
    const { error } = await supabase.from("push_tokens").delete().eq("token", savedToken);
    if (error) throw new Error(error.message);
    savedToken = null;
  } catch (error) {
    console.log("Token push gagal dihapus:", error);
  }
}

type PushMessage = { title: string; body: string; screen: NotificationRoute };

// Fungsi database hanya memberikan token jika pengirim memang terkait dengan pesanan atau setorannya.
async function sendPush(
  tokenFunction: "get_order_push_tokens" | "get_deposit_push_tokens",
  args: Record<string, string>,
  message: PushMessage,
): Promise<void> {
  try {
    const { data, error } = await supabase.rpc(tokenFunction, args);
    if (error) throw new Error(error.message);
    const tokens = (data ?? []) as string[];
    if (tokens.length === 0) return;

    const response = await fetch(EXPO_PUSH_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(
        tokens.map((to) => ({
          to,
          title: message.title,
          body: message.body,
          data: { screen: message.screen },
          sound: "default",
          priority: "high",
          channelId: PUSH_CHANNEL_ID,
        })),
      ),
    });
    if (!response.ok) throw new Error(`Server push menjawab ${response.status}`);
  } catch (error) {
    console.log("Push tidak terkirim:", error);
  }
}

// Isi pesan untuk tiap kejadian. Penerimanya ditentukan database: pembeli ke penjual, atau sebaliknya.
const orderMessages = {
  created: {
    title: "Pesanan baru",
    body: "Ada pembeli yang memesan barangmu. Buka toko untuk menyetujui.",
    screen: "/my-store",
  },
  accepted: {
    title: "Pesanan disetujui",
    body: "Kode ambil dan alamat toko sudah bisa dilihat di pesananmu.",
    screen: "/orders",
  },
  rejected: {
    title: "Pesanan ditolak",
    body: "Penjual menolak pesananmu. Lihat alasannya di Pesanan saya.",
    screen: "/orders",
  },
  cancelled: {
    title: "Pesanan dibatalkan",
    body: "Pembeli membatalkan pesanannya. Barangmu tersedia lagi.",
    screen: "/my-store",
  },
} satisfies Record<string, PushMessage>;

export function notifyOrder(orderId: string, event: keyof typeof orderMessages): Promise<void> {
  return sendPush("get_order_push_tokens", { p_order_id: orderId }, orderMessages[event]);
}

export function notifyDepositVerified(
  depositId: string,
  status: "selesai" | "ditolak",
): Promise<void> {
  return sendPush(
    "get_deposit_push_tokens",
    { p_deposit_id: depositId },
    status === "selesai"
      ? { title: "Setoran selesai", body: "Sampahmu sudah ditimbang. Nilai dan poinnya sudah masuk.", screen: "/deposits" }
      : { title: "Setoran ditolak", body: "Lihat alasan admin di halaman Setoran.", screen: "/deposits" },
  );
}
