import { supabase } from "@/lib/supabase";
import { fetchProfile } from "@/services/profileService";
import { registerPushToken, removePushToken } from "@/services/pushService";
import type { AuthContextType, ProfileRow } from "@/types/auth";
import { getMessage } from "@/utils/errors";
import type { Session, User } from "@supabase/supabase-js";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// Hasil memuat profil. Null berarti masih dimuat.
type ProfileResult = { profile: ProfileRow | null; error: string | null };

// Mengambil profil tanpa melempar error, supaya pemanggil cukup menyimpan hasilnya.
async function readProfile(userId: string): Promise<ProfileResult> {
  try {
    return { profile: await fetchProfile(userId), error: null };
  } catch (e) {
    return { profile: null, error: getMessage(e) };
  }
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [result, setResult] = useState<ProfileResult | null>(null);
  const userId = user?.id ?? null;

  useEffect(() => {
    // 1. Pulihkan sesi dari SecureStore saat aplikasi dibuka.
    supabase.auth
      .getSession()
      .then(({ data }) => {
        setSession(data.session);
        setUser(data.session?.user ?? null);
      })
      .catch(() => {
        setSession(null);
        setUser(null);
      })
      .finally(() => setIsLoading(false));

    // 2. Dengarkan perubahan sesi secara real-time.
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
        setUser(newSession?.user ?? null);
      },
    );

    return () => listener.subscription.unsubscribe();
  }, []);

  // 3. Setiap akun berganti: muat profil dan simpan token push, lalu bersihkan data akun lama.
  useEffect(() => {
    if (!userId) return;
    let active = true;
    void readProfile(userId).then((next) => {
      if (active) setResult(next);
    });
    void registerPushToken();
    return () => {
      active = false;
      setResult(null);
    };
  }, [userId]);

  // Muat ulang tanpa mengosongkan profil lama, supaya layar tidak berkedip.
  const reloadProfile = useCallback(async () => {
    if (!userId) return;
    setResult(await readProfile(userId));
  }, [userId]);

  // Token push dihapus dulu selagi masih login, supaya HP ini tidak lagi menerima notifikasi akun itu.
  const signOut = async () => {
    await removePushToken();
    const { error } = await supabase.auth.signOut();
    if (error) {
      void registerPushToken(); // batal keluar: simpan lagi tokennya
      throw new Error("Gagal keluar. Periksa internetmu lalu coba lagi.");
    }
  };

  // Tanpa profil (gagal dimuat atau belum ada) pengguna dianggap user biasa.
  const profile = result?.profile?.id === userId ? result.profile : null;
  const username =
    profile?.username ??
    (user?.user_metadata?.username as string | undefined) ??
    "Pengguna";

  return (
    <AuthContext.Provider
      value={{
        session,
        user,
        isLoading,
        profile,
        username,
        isAdmin: profile?.role === "admin",
        profileLoading: userId !== null && result === null,
        profileError: result?.error ?? null,
        reloadProfile,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth harus dipakai di dalam <AuthProvider>");
  return ctx;
}
