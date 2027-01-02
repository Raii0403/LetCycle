import { supabase } from "@/lib/supabase";
import type { CartRow } from "@/types/shop";
import { toFriendlyError } from "@/utils/errors";

// RLS memastikan setiap akun hanya membaca dan mengubah keranjangnya sendiri.
export async function fetchCart(): Promise<CartRow[]> {
  const { data, error } = await supabase
    .from("cart_items")
    .select("id, listing_id, listings(*, stores(*))")
    .order("created_at", { ascending: false });
  if (error) throw toFriendlyError("Gagal memuat keranjang", error);
  return data as unknown as CartRow[];
}

export async function addCartItem(listingId: string): Promise<void> {
  const { error } = await supabase.from("cart_items").insert({ listing_id: listingId });
  // 23505 = sudah ada di keranjang, jadi tidak perlu dianggap gagal.
  if (error && error.code !== "23505") throw toFriendlyError("Gagal menambah ke keranjang", error);
}

export async function removeCartItem(listingId: string): Promise<void> {
  const { error } = await supabase.from("cart_items").delete().eq("listing_id", listingId);
  if (error) throw toFriendlyError("Gagal menghapus dari keranjang", error);
}
