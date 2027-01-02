// Ubah profil: foto, nama, nomor HP, kota, dan alamat pengambilan.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { PhotoSourceModal } from "@/components/profile/PhotoSourceModal";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader, useGoBack } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useProfilePhoto } from "@/context/ProfilePhotoContext";
import { useImagePicker } from "@/hooks/useImagePicker";
import { useSubmit } from "@/hooks/useSubmit";
import { updateProfile } from "@/services/profileService";
import { commonStyles } from "@/styles/common";
import type { ProfileRow } from "@/types/auth";
import { getMessage } from "@/utils/errors";
import { checkPhone } from "@/utils/validate";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet } from "react-native";

// Form baru dipasang setelah profil dimuat, supaya isian awalnya terisi.
export default function EditProfileScreen() {
  const { profile, profileLoading, profileError, reloadProfile } = useAuth();
  if (profile) return <EditProfileForm profile={profile} />;
  return (
    <Screen>
      <ScreenHeader title="Ubah profil" fallback="/account" />
      {profileLoading ? (
        <Loading message="Memuat profil..." />
      ) : (
        <ErrorMessage
          message={profileError ?? "Profil belum tersedia."}
          onRetry={() => void reloadProfile()}
        />
      )}
    </Screen>
  );
}

function EditProfileForm({ profile }: { profile: ProfileRow }) {
  const router = useRouter();
  const goBack = useGoBack("/account");
  const { reloadProfile } = useAuth();
  const { photoUri, savePhoto } = useProfilePhoto();
  const { error: pickError, pickImage } = useImagePicker();
  const { submitting, error, submit } = useSubmit();

  const [name, setName] = useState(profile.username);
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [city, setCity] = useState(profile.city ?? "");
  const [address, setAddress] = useState(profile.pickup_address ?? "");
  const [photoOpen, setPhotoOpen] = useState(false);
  const [photoError, setPhotoError] = useState("");

  async function pickFromGallery() {
    setPhotoError("");
    try {
      const uri = await pickImage("gallery");
      if (uri) await savePhoto(uri); // null berarti dibatalkan: foto tidak berubah
    } catch (e) {
      setPhotoError(getMessage(e));
    }
  }

  async function save() {
    if (!name.trim()) throw new Error("Nama wajib diisi.");
    if (phone.trim()) checkPhone(phone);
    await updateProfile(profile.id, {
      username: name.trim(),
      phone: phone.trim() || null,
      city: city.trim() || null,
      pickup_address: address.trim() || null,
    });
    await reloadProfile();
    goBack();
  }

  return (
    <Screen
      footer={
        <Button
          label="Simpan perubahan"
          loading={submitting}
          style={commonStyles.flex}
          onPress={() => void submit(save)}
        />
      }
    >
      <ScreenHeader title="Ubah profil" fallback="/account" />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Ganti foto"
        style={styles.photo}
        onPress={() => setPhotoOpen(true)}
      >
        <ProfileAvatar
          uri={photoUri}
          name={name}
          size={92}
          background={colors.teal}
          color={colors.accent}
        />
        <AppText variant="label" color={colors.teal}>
          Ganti foto
        </AppText>
      </Pressable>
      {photoError || pickError ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {photoError || pickError}
        </AppText>
      ) : null}

      <Input label="Nama" value={name} onChangeText={setName} maxLength={40} />
      <Input
        label="Nomor HP"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={16}
        helper="Hanya terlihat oleh pembeli yang pesanannya kamu setujui."
      />
      <Input label="Kota" value={city} onChangeText={setCity} maxLength={60} />
      <Input
        label="Alamat pengambilan"
        value={address}
        onChangeText={setAddress}
        maxLength={200}
        helper="Dipakai jika kamu berjualan. Hanya terlihat oleh pembeli yang pesanannya kamu setujui."
      />
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}

      <PhotoSourceModal
        visible={photoOpen}
        title="Ganti foto profil"
        onClose={() => setPhotoOpen(false)}
        onTakePhoto={() => router.push("/camera")}
        onPickFromGallery={() => void pickFromGallery()}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  photo: {
    minHeight: 168,
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
    borderRadius: 26,
    backgroundColor: colors.accent,
  },
});
