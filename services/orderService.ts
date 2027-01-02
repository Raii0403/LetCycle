import { supabase } from "@/lib/supabase";
import { notifyOrder } from "@/services/pushService";
import type { Order } from "@/types/shop";
import { toFriendlyError } from "@/utils/errors";

// Aplikasi hanya membaca tabel orders. Semua perubahan lewat fungsi database (rpc),
// yang memeriksa siapa pemanggilnya dan status pesanannya.

const COLUMNS = "*, stores(name, city), order_items(*)";

// Pembelian saya. Kode ambil ikut dibaca; RLS hanya memberikannya kepada pembeli.
export async function fetchMyOrders(userId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(COLUMNS)
    .eq("buyer_id", userId)
    .order("created_at", { ascending: false });
  if (error) throw toFriendlyError("Gagal memuat pesanan", error);
  return data as Order[];
}

export async function fetchOrder(id: string): Promise<Order | null> {
  const { data, error } = await supabase
    .from("orders")
    .select(`${COLUMNS}, order_codes(code)`)
    .eq("id", id)
    .maybeSingle();
  if (error) throw toFriendlyError("Gagal memuat pesanan", error);
  return data as Order | null;
}

// Pesanan yang masuk ke satu toko.
export async function fetchStoreOrders(storeId: string): Promise<Order[]> {
  const { data, error } = await supabase
    .from("orders")
    .select(COLUMNS)
    .eq("store_id", storeId)
    .order("created_at", { ascending: false });
  if (error) throw toFriendlyError("Gagal memuat pesanan masuk", error);
  return data as Order[];
}

// Mengembalikan id pesanan baru.
export async function createOrder(
  listingIds: string[],
  pickupDate: string,
  note: string,
): Promise<string> {
  const { data, error } = await supabase.rpc("create_order", {
    p_listing_ids: listingIds,
    p_pickup_date: pickupDate,
    p_note: note,
  });
  if (error) throw toFriendlyError("Gagal membuat pesanan", error);
  const orderId = data as string;
  void notifyOrder(orderId, "created");
  return orderId;
}

export async function acceptOrder(id: string): Promise<void> {
  const { error } = await supabase.rpc("accept_order", { p_order_id: id });
  if (error) throw toFriendlyError("Gagal menyetujui pesanan", error);
  void notifyOrder(id, "accepted");
}

export async function rejectOrder(id: string, reason: string): Promise<void> {
  const { error } = await supabase.rpc("reject_order", { p_order_id: id, p_reason: reason });
  if (error) throw toFriendlyError("Gagal menolak pesanan", error);
  void notifyOrder(id, "rejected");
}

export async function cancelOrder(id: string): Promise<void> {
  const { error } = await supabase.rpc("cancel_order", { p_order_id: id });
  if (error) throw toFriendlyError("Gagal membatalkan pesanan", error);
  void notifyOrder(id, "cancelled");
}

export async function completeOrder(id: string, code: string): Promise<void> {
  const { error } = await supabase.rpc("complete_order", { p_order_id: id, p_code: code });
  if (error) throw toFriendlyError("Gagal menyelesaikan pesanan", error);
}
