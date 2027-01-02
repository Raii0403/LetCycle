import { supabase } from "@/lib/supabase";
import type { Listing, ListingInput } from "@/types/shop";
import { toFriendlyError } from "@/utils/errors";

// "stores(*)" membuat Supabase menyertakan data tokonya di setiap barang.
const COLUMNS = "*, stores(*)";

// Semua barang untuk Marketplace, atau barang satu toko jika storeId diisi.
export async function fetchListings(storeId?: string): Promise<Listing[]> {
  let query = supabase.from("listings").select(COLUMNS);
  if (storeId) query = query.eq("store_id", storeId);
  const { data, error } = await query.order("created_at", { ascending: false });
  if (error) throw toFriendlyError("Gagal memuat barang", error);
  return data as Listing[];
}

// Beberapa barang sekaligus, dipakai Checkout.
export async function fetchListingsByIds(ids: string[]): Promise<Listing[]> {
  const { data, error } = await supabase.from("listings").select(COLUMNS).in("id", ids);
  if (error) throw toFriendlyError("Gagal memuat barang", error);
  return data as Listing[];
}

// Null jika barangnya sudah dihapus.
export async function fetchListing(id: string): Promise<Listing | null> {
  const { data, error } = await supabase
    .from("listings")
    .select(COLUMNS)
    .eq("id", id)
    .maybeSingle();
  if (error) throw toFriendlyError("Gagal memuat barang", error);
  return data as Listing | null;
}

// user_id diisi otomatis oleh default auth.uid() di database.
export async function createListing(storeId: string, input: ListingInput): Promise<void> {
  const { error } = await supabase.from("listings").insert({ ...input, store_id: storeId });
  if (error) throw toFriendlyError("Gagal menayangkan barang", error);
}

// Barang yang sedang dipesan atau terjual ditolak RLS, lalu single() menghasilkan error.
export async function updateListing(id: string, input: ListingInput): Promise<void> {
  const { error } = await supabase.from("listings").update(input).eq("id", id).select("id").single();
  if (error) throw toFriendlyError("Gagal mengubah barang", error);
}

// Fotonya tidak ikut dihapus karena masih dipakai di riwayat pesanan.
export async function deleteListing(id: string): Promise<void> {
  const { error } = await supabase.from("listings").delete().eq("id", id).select("id").single();
  if (error) throw toFriendlyError("Gagal menghapus barang", error);
}
