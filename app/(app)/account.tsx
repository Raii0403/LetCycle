/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT DEFAULT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 CONDITIONAL RENDERING + 2.4 MAIN RENDER
 */

// 1.1 IMPORT SECTION
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { PhotoSourceModal } from "@/components/profile/PhotoSourceModal";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useProfilePhoto } from "@/context/ProfilePhotoContext";
import { useImagePicker } from "@/hooks/useImagePicker";
import { accountStyles as styles } from "@/styles/account";
import { commonStyles } from "@/styles/common";
import { confirmAction } from "@/utils/confirm";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";

// Satu baris menu di layar Akun.
function MenuItem({
  icon,
  label,
  onPress,
  danger = false,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  onPress: () => void;
  danger?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      style={[styles.menuItem, danger && styles.menuItemLast]}
      onPress={onPress}
    >
      <Ionicons name={icon} size={20} color={danger ? colors.danger : colors.green} />
      <Text style={[styles.menuText, danger && styles.menuTextDanger]}>{label}</Text>
      {danger ? null : <Ionicons name="chevron-forward" size={18} color={colors.muted} />}
    </Pressable>
  );
}

// 1.2 EXPORT DEFAULT FUNCTION
export default function AccountScreen() {
  // 2.1 STATE
  const router = useRouter();
  const { user, username, isAdmin, profileLoading, profileError, reloadProfile, signOut } = useAuth();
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

  function confirmSignOut() {
    confirmAction("Keluar", "Yakin ingin keluar dari akun ini?", "Keluar", () => void signOut());
  }

  // 2.3 CONDITIONAL RENDERING + 2.4 MAIN RENDER
  return (
    <ScrollView style={commonStyles.screen} contentContainerStyle={commonStyles.content}>
      <View style={[commonStyles.card, styles.profileCard]}>
        <ProfileAvatar uri={photoUri} disabled={isSaving} onPress={openPhotoModal} />
        {isSaving ? <Text style={commonStyles.note}>Menyimpan foto profil...</Text> : null}
        {photoError || pickError ? (
          <Text accessibilityRole="alert" style={styles.photoError}>{photoError || pickError}</Text>
        ) : null}

        {profileLoading ? (
          <Loading message="Memuat profil..." />
        ) : (
          <>
            <Text style={styles.name}>{username}</Text>
            <Text style={styles.email}>{user?.email}</Text>
            {profileError ? (
              <ErrorMessage message={profileError} onRetry={() => void reloadProfile()} />
            ) : (
              <Text style={[styles.roleBadge, isAdmin && styles.roleAdmin]}>
                {isAdmin ? "Admin" : "User"}
              </Text>
            )}
          </>
        )}
      </View>

      <View style={commonStyles.card}>
        {/* Modul 6: pintu masuk demo notifikasi */}
        <MenuItem icon="notifications-outline" label="Notifikasi" onPress={() => router.push("/local")} />
        <MenuItem icon="key-outline" label="Token Push" onPress={() => router.push("/push")} />
        {isAdmin ? (
          <MenuItem icon="settings-outline" label="Panel Admin" onPress={() => router.push("/admin")} />
        ) : null}
        <MenuItem danger icon="log-out-outline" label="Keluar" onPress={confirmSignOut} />
      </View>

      <PhotoSourceModal
        visible={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onTakePhoto={() => router.push("/camera")}
        onPickFromGallery={() => void pickFromGallery()}
      />
    </ScrollView>
  );
}
