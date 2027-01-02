import { supabase } from "@/lib/supabase";
import type { Store, StoreInput } from "@/types/shop";
import { toFriendlyError } from "@/utils/errors";

// Toko milik satu akun. Null jika belum membuka toko.
export async function fetchStoreByOwner(ownerId: string): Promise<Store | null> {
  const { data, error } = await supabase
    .from("stores")
    .select("*")
    .eq("owner_id", ownerId)
    .maybeSingle();
  if (error) throw toFriendlyError("Gagal memuat tokomu", error);
  return data as Store | null;
}

export async function fetchStore(id: string): Promise<Store | null> {
  const { data, error } = await supabase.from("stores").select("*").eq("id", id).maybeSingle();
  if (error) throw toFriendlyError("Gagal memuat toko", error);
  return data as Store | null;
}

// Membuat toko baru (tanpa id) atau mengubah toko yang sudah ada.
export async function saveStore(id: string | null, input: StoreInput): Promise<Store> {
  const query = id
    ? supabase.from("stores").update(input).eq("id", id)
    : supabase.from("stores").insert(input);
  const { data, error } = await query.select().single();
  if (error) throw toFriendlyError("Gagal menyimpan toko", error);
  return data as Store;
}
