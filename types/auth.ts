import type { Session, User } from "@supabase/supabase-js";

export type Role = "user" | "admin";

// Baris tabel public.profiles.
export interface ProfileRow {
  id: string;
  username: string;
  role: Role;
  phone: string | null;
  city: string | null;
  pickup_address: string | null;
}
// Kolom yang boleh diubah pemiliknya. Role tidak termasuk.
export type ProfileInput = Partial<Pick<ProfileRow, "username" | "phone" | "city" | "pickup_address">>;

export interface AuthContextType {
  session: Session | null;
  user: User | null;
  isLoading: boolean; // sesi sedang dipulihkan
  profile: ProfileRow | null;
  username: string;
  isAdmin: boolean;
  profileLoading: boolean; // profil dan role sedang dimuat
  profileError: string | null;
  reloadProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}
