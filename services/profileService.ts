import { supabase } from "@/lib/supabase";
import type { ProfileRow } from "@/types/auth";

// Profil satu pengguna. Null jika barisnya belum ada.
export async function fetchProfile(userId: string): Promise<ProfileRow | null> {
  const { data, error } = await supabase
    .from("profiles")
    .select("id, username, role")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw new Error(`Gagal memuat profil: ${error.message}`);
  return data as ProfileRow | null;
}

// Semua profil. RLS membuat daftar lengkap hanya terbaca oleh admin.
export async function fetchAllProfiles(): Promise<ProfileRow[]> {
  const { data, error } = await supabase.from("profiles").select("id, username, role");
  if (error) throw new Error(`Gagal memuat daftar pengguna: ${error.message}`);
  return (data ?? []) as ProfileRow[];
}
