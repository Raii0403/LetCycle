import type { Session, User } from "@supabase/supabase-js";

export type Role = "user" | "admin";

// Baris tabel public.profiles.
export interface ProfileRow {
  id: string;
  username: string;
  role: Role;
}

export interface AuthContextType {
  session: Session | null;
  user: User | null;
  isLoading: boolean; // sesi sedang dipulihkan
  username: string;
  role: Role;
  isAdmin: boolean;
  profileLoading: boolean; // role sedang dimuat dari tabel profiles
  profileError: string | null;
  reloadProfile: () => Promise<void>;
  signOut: () => Promise<void>;
}
