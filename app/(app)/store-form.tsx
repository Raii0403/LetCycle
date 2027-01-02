// Buka Toko dan Atur Toko memakai form yang sama. Alamat dan nomor HP disimpan ke profil,
// bukan ke tabel stores, karena stores bisa dibaca semua pengguna.
import { Kiosk } from "@/components/art/StoreAwning";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader, useGoBack } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useShop } from "@/context/ShopContext";
import { useSubmit } from "@/hooks/useSubmit";
import { updateProfile } from "@/services/profileService";
import { saveStore } from "@/services/storeService";
import { commonStyles } from "@/styles/common";
import type { ProfileRow } from "@/types/auth";
import type { Store } from "@/types/shop";
import { checkPhone } from "@/utils/validate";
import { useRouter } from "expo-router";
import { useState } from "react";
import { StyleSheet, Switch, View } from "react-native";

// Form dipasang setelah profil dan toko dimuat, supaya isian awalnya benar.
export default function StoreFormScreen() {
  const { profile, profileError, reloadProfile } = useAuth();
  const { myStore, loading, error, reload } = useShop();

  if (profile && !loading && !error) return <StoreForm store={myStore} profile={profile} />;
  const problem = error ?? profileError;
  return (
    <Screen>
      <ScreenHeader title="Toko" fallback="/account" />
      {problem ? (
        <ErrorMessage
          message={problem}
          onRetry={() => void Promise.all([reload(), reloadProfile()])}
        />
      ) : (
        <Loading message="Memuat data toko..." />
      )}
    </Screen>
  );
}

function StoreForm({ store, profile }: { store: Store | null; profile: ProfileRow }) {
  const router = useRouter();
  const goBack = useGoBack("/my-store");
  const { reloadProfile } = useAuth();
  const { reload } = useShop();
  const { submitting, error, submit } = useSubmit();

  const [isNew] = useState(store === null); // tidak ikut berubah sesaat setelah toko dibuat
  const [name, setName] = useState(store?.name ?? "");
  const [description, setDescription] = useState(store?.description ?? "");
  const [city, setCity] = useState(store?.city || (profile.city ?? ""));
  const [address, setAddress] = useState(profile.pickup_address ?? "");
  const [phone, setPhone] = useState(profile.phone ?? "");
  const [isOpen, setIsOpen] = useState(store?.is_open ?? true);

  async function save() {
    const cleanName = name.trim();
    if (cleanName.length < 3 || cleanName.length > 40) {
      throw new Error("Nama toko harus 3 sampai 40 karakter.");
    }
    if (!city.trim()) throw new Error("Kota wajib diisi.");
    if (!address.trim()) throw new Error("Alamat pengambilan wajib diisi.");
    checkPhone(phone);

    await updateProfile(profile.id, { phone: phone.trim(), pickup_address: address.trim() });
    await saveStore(store?.id ?? null, {
      name: cleanName,
      description: description.trim(),
      city: city.trim(),
      is_open: isOpen,
    });
    await Promise.all([reloadProfile(), reload()]);
    if (isNew) router.replace("/my-store");
    else goBack();
  }

  return (
    <Screen
      topColor={isNew ? colors.accent : colors.background}
      hero={
        isNew ? (
          <View style={styles.hero}>
            <View style={styles.heroHeader}>
              <ScreenHeader large title={"Buka tokomu\nsendiri"} color={colors.teal} fallback="/account" />
            </View>
            <Kiosk width={200} />
            <View style={styles.ground} />
          </View>
        ) : undefined
      }
      footer={
        <Button
          label={isNew ? "Buka toko" : "Simpan perubahan"}
          loading={submitting}
          style={commonStyles.flex}
          onPress={() => void submit(save)}
        />
      }
    >
      {!isNew ? (
        <>
          <ScreenHeader title="Atur toko" fallback="/my-store" />
          <Card style={commonStyles.spread}>
            <View style={commonStyles.flex}>
              <AppText variant="strong">{isOpen ? "Toko buka" : "Toko tutup"}</AppText>
              <AppText variant="small" color={colors.muted}>
                {isOpen
                  ? "Pembeli bisa memesan barangmu."
                  : "Barang tetap terlihat, tetapi tidak bisa dibeli."}
              </AppText>
            </View>
            <Switch
              accessibilityLabel="Toko buka"
              value={isOpen}
              onValueChange={setIsOpen}
              trackColor={{ true: colors.green, false: "#C9D2C6" }}
              thumbColor={colors.white}
            />
          </Card>
        </>
      ) : null}

      <Input label="Nama toko" value={name} onChangeText={setName} maxLength={40} placeholder="Contoh: Toko Hijau" />
      <Input
        label="Tentang toko"
        value={description}
        onChangeText={setDescription}
        maxLength={200}
        placeholder="Contoh: tas dari bahan bekas"
      />
      <Input label="Kota" value={city} onChangeText={setCity} maxLength={60} placeholder="Contoh: Lowokwaru, Malang" />
      <Input
        label="Alamat pengambilan"
        value={address}
        onChangeText={setAddress}
        maxLength={200}
        helper="Hanya terlihat oleh pembeli yang pesanannya kamu setujui."
      />
      <Input
        label="Nomor HP"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
        maxLength={16}
        placeholder="0812 3456 7890"
        helper="Hanya terlihat oleh pembeli yang pesanannya kamu setujui."
      />
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: {
    paddingTop: 8,
    alignItems: "center",
    borderBottomLeftRadius: 36,
    borderBottomRightRadius: 36,
    overflow: "hidden",
    backgroundColor: colors.accent,
  },
  heroHeader: { alignSelf: "stretch", paddingHorizontal: 20, marginBottom: 14 },
  ground: { alignSelf: "stretch", height: 28, backgroundColor: colors.darkGreen },
});
