/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT DEFAULT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 CONDITIONAL RENDERING + 2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { PhotoSourceModal } from "@/components/profile/PhotoSourceModal";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { colors } from "@/constants/colors";
import { useProfilePhoto } from "@/context/ProfilePhotoContext";
import { useImagePicker } from "@/hooks/useImagePicker";
import { fetchJson } from "@/services/api";
import type { User } from "@/types/user";
import { useRouter } from "expo-router";
import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

// Memuat profil pengguna dari API dan memperbarui status layar.
function loadUser(
  setUser: Dispatch<SetStateAction<User | null>>,
  setLoading: Dispatch<SetStateAction<boolean>>,
  setError: Dispatch<SetStateAction<string | null>>,
) {
  setLoading(true);
  setError(null);
  fetchJson<User>("https://dummyjson.com/users/1")
    .then((user) => setUser(user))
    .catch((error: unknown) => {
      if (typeof error === "string") {
        setError(error);
      } else if (error instanceof Error) {
        setError(error.message);
      } else {
        setError("Gagal memuat profil.");
      }
    })
    .finally(() => setLoading(false));
}

// 1.2 EXPORT DEFAULT FUNCTION
export default function AccountScreen() {
  // 2.1 STATE
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();
  const { photoUri, savePhoto } = useProfilePhoto();
  const { error: pickError, pickImage, clearError } = useImagePicker();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [photoError, setPhotoError] = useState("");

  // 2.2 FUNCTION
  function openPhotoModal() {
    clearError();
    setPhotoError("");
    setIsModalOpen(true);
  }

  async function pickFromGallery() {
    setPhotoError("");
    try {
      const uri = await pickImage();
      if (!uri) return; // Dibatalkan atau ditolak: foto profil tidak berubah.
      setIsSaving(true);
      await savePhoto(uri);
    } catch (saveError) {
      setPhotoError(saveError instanceof Error ? saveError.message : "Gagal mengganti foto profil.");
    } finally {
      setIsSaving(false);
    }
  }

  useEffect(() => {
    loadUser(setUser, setLoading, setError);
  }, []);

  // 2.3 CONDITIONAL RENDERING + 2.4 MAIN RENDER
  return (
    <View style={styles.container}>
      <ProfileAvatar uri={photoUri} disabled={isSaving} onPress={openPhotoModal} />
      {isSaving ? <Text style={styles.photoNote}>Menyimpan foto profil...</Text> : null}
      {photoError || pickError ? (
        <Text accessibilityRole="alert" style={styles.photoError}>{photoError || pickError}</Text>
      ) : null}
      <PhotoSourceModal
        visible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTakePhoto={() => router.push("/camera")}
        onPickFromGallery={() => void pickFromGallery()}
      />

      {loading ? (
        <Loading message="Memuat profil..." />
      ) : error ? (
        <ErrorMessage
          message={error}
          onRetry={() => loadUser(setUser, setLoading, setError)}
        />
      ) : user ? (
        <>
          <Text style={styles.name}>
            {user.firstName} {user.lastName}
          </Text>
          <Text style={styles.subtitle}>Eco Warrior • Nasabah Aktif</Text>
        </>
      ) : null}

      {/* Modul 6: pintu masuk demo notifikasi */}
      <View style={styles.links}>
        <Pressable accessibilityRole="button" style={styles.link} onPress={() => router.push("/local")}>
          <Text style={styles.linkText}>Notifikasi Lokal</Text>
        </Pressable>
        <Pressable accessibilityRole="button" style={styles.link} onPress={() => router.push("/push")}>
          <Text style={styles.linkText}>Push Notification</Text>
        </Pressable>
      </View>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  photoNote: { color: colors.muted, fontSize: 12, marginBottom: 8 },
  photoError: { color: "#C0392B", fontSize: 12, marginBottom: 8 },
  container: {
    flex: 1,
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    padding: 24,
    justifyContent: "center",
    backgroundColor: colors.paleMint,
  },
  name: { color: colors.ink, fontSize: 22, fontWeight: "800" },
  subtitle: { color: colors.muted, marginTop: 4, marginBottom: 24 },
  links: { flexDirection: "row", gap: 10 },
  link: {
    flex: 1,
    minHeight: 44,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.forest,
  },
  linkText: { color: colors.white, fontWeight: "700" },
});
