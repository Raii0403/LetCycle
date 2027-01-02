import { supabase } from "@/lib/supabase";
import { toFriendlyError } from "@/utils/errors";

// Id barang favorit milik akun yang login (dibatasi RLS).
export async function fetchFavoriteIds(): Promise<string[]> {
  const { data, error } = await supabase
    .from("favorites")
    .select("listing_id")
    .not("listing_id", "is", null)
    .order("created_at", { ascending: false });
  if (error) throw toFriendlyError("Gagal memuat favorit", error);
  return data.map((row) => row.listing_id as string);
}

export async function addFavorite(listingId: string): Promise<void> {
  const { error } = await supabase.from("favorites").insert({ listing_id: listingId });
  if (error && error.code !== "23505") throw toFriendlyError("Gagal menambah favorit", error);
}

export async function removeFavorite(listingId: string): Promise<void> {
  const { error } = await supabase.from("favorites").delete().eq("listing_id", listingId);
  if (error) throw toFriendlyError("Gagal menghapus favorit", error);
}
