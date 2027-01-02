// Jual Barang. Dengan parameter id, form yang sama dipakai untuk mengubah barang.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { PhotoField } from "@/components/PhotoField";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader, useGoBack } from "@/components/ui/ScreenHeader";
import { Select } from "@/components/ui/Select";
import { colors } from "@/constants/colors";
import { LISTING_CATEGORIES, LISTING_CONDITIONS } from "@/constants/listing";
import { useAuth } from "@/context/AuthContext";
import { useShop } from "@/context/ShopContext";
import { useLoad } from "@/hooks/useLoad";
import { useSubmit } from "@/hooks/useSubmit";
import { createListing, fetchListing, updateListing } from "@/services/listingService";
import { getListingPhotoUrl, uploadPhoto } from "@/services/photoService";
import { commonStyles } from "@/styles/common";
import type { Listing, Store } from "@/types/shop";
import { formatRupiah, parseRupiah } from "@/utils/format";
import { Redirect, useLocalSearchParams } from "expo-router";
import { useCallback, useState } from "react";
import { View } from "react-native";

export default function SellScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { user } = useAuth();
  const { myStore, loading: shopLoading } = useShop();
  const load = useCallback(() => (id ? fetchListing(id) : Promise.resolve(null)), [id]);
  const { data: listing, loading, error, retry } = useLoad(load);

  const title = id ? "Ubah barang" : "Jual barang";
  if (shopLoading || loading || error) {
    return (
      <Screen>
        <ScreenHeader title={title} fallback="/my-store" />
        {error ? (
          <ErrorMessage message={error} onRetry={() => void retry()} />
        ) : (
          <Loading message="Menyiapkan form..." />
        )}
      </Screen>
    );
  }
  if (!myStore) return <Redirect href="/store-form" />; // harus punya toko dulu
  if (id && (listing?.user_id !== user?.id || listing?.status !== "tersedia")) {
    return (
      <Screen>
        <ScreenHeader title={title} fallback="/my-store" />
        <EmptyState
          title="Barang tidak bisa diubah"
          message="Barang ini sedang dipesan, sudah terjual, atau bukan milikmu."
        />
      </Screen>
    );
  }
  return <SellForm key={id ?? "new"} title={title} store={myStore} listing={listing} />;
}

function SellForm({ title, store, listing }: { title: string; store: Store; listing: Listing | null }) {
  const goBack = useGoBack("/my-store");
  const { submitting, error, submit } = useSubmit();

  const [photoUri, setPhotoUri] = useState<string | null>(null); // foto baru yang belum diunggah
  const [name, setName] = useState(listing?.name ?? "");
  const [price, setPrice] = useState(listing ? formatRupiah(listing.price) : "");
  const [category, setCategory] = useState(listing?.category ?? "");
  const [condition, setCondition] = useState(listing?.condition ?? "");
  const [description, setDescription] = useState(listing?.description ?? "");
  const savedPhoto = listing?.image_path ?? listing?.thumbnail ?? null;

  // Harga selalu ditampilkan dengan titik ribuan: 45000 -> Rp45.000. Paling banyak 9 angka.
  function changePrice(text: string) {
    const value = parseRupiah(text.replace(/\D/g, "").slice(0, 9));
    setPrice(value > 0 ? formatRupiah(value) : "");
  }

  async function save() {
    if (!photoUri && !savedPhoto) throw new Error("Foto barang wajib ada.");
    if (!name.trim()) throw new Error("Nama barang wajib diisi.");
    if (parseRupiah(price) <= 0) throw new Error("Harga harus lebih dari 0.");
    if (!category) throw new Error("Pilih kategori barang.");
    if (!condition) throw new Error("Pilih kondisi barang.");
    if (!description.trim()) throw new Error("Deskripsi wajib diisi.");

    const imagePath = photoUri
      ? await uploadPhoto("listing-photos", store.owner_id, photoUri)
      : (listing?.image_path ?? null);
    const input = {
      name: name.trim(),
      price: parseRupiah(price),
      category,
      condition,
      description: description.trim(),
      image_path: imagePath,
    };
    if (listing) await updateListing(listing.id, input);
    else await createListing(store.id, input);
    goBack();
  }

  return (
    <Screen
      footer={
        <Button
          label={listing ? "Simpan perubahan" : "Tayangkan barang"}
          loading={submitting}
          style={commonStyles.flex}
          onPress={() => void submit(save)}
        />
      }
    >
      <ScreenHeader title={title} fallback="/my-store" />
      <PhotoField
        large
        uri={photoUri ?? getListingPhotoUrl(savedPhoto)}
        title="Foto barangmu"
        subtitle="Dari kamera atau galeri"
        onChange={setPhotoUri}
      />
      <Input
        label="Nama barang"
        value={name}
        onChangeText={setName}
        maxLength={60}
        placeholder="Contoh: Tas kain perca"
      />
      <Input
        label="Harga"
        value={price}
        onChangeText={changePrice}
        keyboardType="number-pad"
        placeholder="Rp45.000"
      />
      <View style={commonStyles.row}>
        <View style={commonStyles.flex}>
          <Select label="Kategori" value={category} options={LISTING_CATEGORIES} onChange={setCategory} />
        </View>
        <View style={commonStyles.flex}>
          <Select label="Kondisi" value={condition} options={LISTING_CONDITIONS} onChange={setCondition} />
        </View>
      </View>
      <Input
        multiline
        label="Deskripsi"
        value={description}
        onChangeText={setDescription}
        maxLength={500}
        placeholder="Bahan, ukuran, dan kegunaannya"
      />
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
      <AppText color={colors.muted}>
        Barang tayang di {store.name}. Pembeli mengambilnya di alamat tokomu.
      </AppText>
    </Screen>
  );
}
