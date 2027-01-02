import { supabase } from "@/lib/supabase";
import type { ProfileInput, ProfileRow } from "@/types/auth";
import { toFriendlyError } from "@/utils/errors";

// Profil satu pengguna. Null jika barisnya belum ada.
export async function fetchProfile(userId: string): Promise<ProfileRow | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw toFriendlyError("Gagal memuat profil", error);
  return data as ProfileRow | null;
}

// Hanya kolom di ProfileInput yang diizinkan database; role akan ditolak.
export async function updateProfile(userId: string, input: ProfileInput): Promise<void> {
  const { error } = await supabase.from("profiles").update(input).eq("id", userId).select("id").single();
  if (error) throw toFriendlyError("Gagal menyimpan profil", error);
}

// Nama semua pengguna. RLS membuat daftar lengkap hanya terbaca oleh admin.
export async function fetchUsernames(): Promise<Pick<ProfileRow, "id" | "username">[]> {
  const { data, error } = await supabase.from("profiles").select("id, username");
  if (error) throw toFriendlyError("Gagal memuat nama pengguna", error);
  return data;
}
