//202410370110231 muhammad iqbal habibi

/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.4 MAIN RENDER
 */

// 1.1 IMPORT SECTION
import { useAuth } from "@/context/AuthContext";
import { profilePhotoService } from "@/services/ProfilePhotoService";
import * as Notifications from "expo-notifications";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

interface ProfilePhotoContextType {
  photoUri: string | null;
  savePhoto: (sourceUri: string) => Promise<void>;
}

const ProfilePhotoContext = createContext<ProfilePhotoContextType | undefined>(
  undefined,
);

// 1.2 EXPORT FUNCTION
// Satu sumber data foto profil, dipakai halaman Account dan header Home.
export function ProfilePhotoProvider({ children }: { children: ReactNode }) {
  // 2.1 STATE
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [stored, setStored] = useState<{
    userId: string;
    uri: string | null;
  } | null>(null);
  // Foto milik akun lain tidak boleh tampil setelah ganti akun.
  const photoUri = stored && stored.userId === userId ? stored.uri : null;

  // 2.2 FUNCTION
  useEffect(() => {
    if (!userId) return;
    let isMounted = true;
    async function loadPhoto(id: string) {
      const uri = await profilePhotoService.load(id); // try/catch ada di service
      if (isMounted) setStored({ userId: id, uri });
    }
    void loadPhoto(userId);
    return () => {
      isMounted = false;
    };
  }, [userId]);

  // Error diteruskan ke pemanggil agar ditampilkan di layarnya.
  async function savePhoto(sourceUri: string) {
    if (!userId) throw new Error("Masuk dulu untuk mengganti foto profil.");
    const uri = await profilePhotoService.save(userId, sourceUri);
    setStored({ userId, uri });
    // Notifikasi hanya pelengkap: gagal atau tanpa izin tidak membatalkan simpan foto.
    try {
      const permission = await Notifications.getPermissionsAsync();
      if (permission.status === "granted") {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: "Foto profil berhasil diperbarui",
            body: "Foto profil Anda telah berhasil diperbarui.",
            data: { screen: "/account" },
          },
          trigger: null,
        });
      }
    } catch (error) {
      console.warn("Notifikasi foto profil gagal:", error);
    }
  }
  // 2.4 MAIN RENDER
  return (
    <ProfilePhotoContext.Provider value={{ photoUri, savePhoto }}>
      {children}
    </ProfilePhotoContext.Provider>
  );
}

export function useProfilePhoto(): ProfilePhotoContextType {
  const ctx = useContext(ProfilePhotoContext);
  if (!ctx)
    throw new Error(
      "useProfilePhoto harus dipakai di dalam <ProfilePhotoProvider>",
    );
  return ctx;
}
