// Form Catat Setoran. Parameter: id (ubah setoran) atau place (dari tombol "Setor di sini").
import { isPet, MaterialArt, materialColor } from "@/components/art/MaterialArt";
import { checkWeight, WeightStepper } from "@/components/deposit/WeightStepper";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { PhotoField } from "@/components/PhotoField";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { Select } from "@/components/ui/Select";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useHomeData } from "@/context/HomeDataContext";
import { useSubmit } from "@/hooks/useSubmit";
import { notifyDepositSent } from "@/lib/notificationService";
import { depositService, POINTS_PER_KG } from "@/services/depositService";
import { uploadPhoto } from "@/services/photoService";
import { commonStyles } from "@/styles/common";
import type { DepositInput, DepositRow } from "@/types/home";
import { formatDecimal, formatKg, formatNumber, formatRupiah, parseDecimal } from "@/utils/format";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

// Menunggu data selesai dimuat dulu, baru menampilkan form dengan isian awal yang benar.
export default function DepositFormScreen() {
  const { id, place } = useLocalSearchParams<{ id?: string; place?: string }>();
  const { deposits, categories, loading, error, retry } = useHomeData();
  const deposit = deposits.find((d) => d.id === id && d.status === "menunggu");

  if (loading || error || (id && !deposit) || categories.length === 0) {
    return (
      <Screen>
        <ScreenHeader title="Mau setor apa?" fallback="/deposits" />
        {loading ? (
          <Loading message="Memuat bahan..." />
        ) : error ? (
          <ErrorMessage message={error} onRetry={() => void retry()} />
        ) : id && !deposit ? (
          <EmptyState title="Setoran tidak bisa diubah" message="Setoran ini sudah diproses admin atau dibatalkan." />
        ) : (
          <EmptyState title="Belum ada bahan" message="Admin belum menambahkan kategori sampah yang diterima." />
        )}
      </Screen>
    );
  }
  return <DepositForm deposit={deposit ?? null} initialPlace={place ?? ""} />;
}

function DepositForm({ deposit, initialPlace }: { deposit: DepositRow | null; initialPlace: string }) {
  const router = useRouter();
  const { user } = useAuth();
  const { categories, points, reload } = useHomeData();
  const { submitting, error, submit } = useSubmit();

  const [categoryId, setCategoryId] = useState(deposit?.category_id ?? "");
  const [weight, setWeight] = useState(formatDecimal(deposit?.weight_kg ?? 1));
  const [bottles, setBottles] = useState(deposit?.bottle_count ? String(deposit.bottle_count) : "");
  const [place, setPlace] = useState(deposit?.place_name || initialPlace);
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [note, setNote] = useState(deposit?.note ?? "");

  // Perkiraan langsung berubah saat bahan atau berat diganti. Nilai resminya dihitung database.
  const category = categories.find((c) => c.id === categoryId);
  const weightKg = parseDecimal(weight) || 0;
  const estimate = Math.round((category?.price_per_kg ?? 0) * weightKg);
  const estimatedPoints = Math.round(weightKg * POINTS_PER_KG);

  async function send() {
    if (!user) return;
    if (!category) throw new Error("Pilih dulu bahan yang mau disetor.");
    const weightError = checkWeight(weight);
    if (weightError) throw new Error(weightError);
    if (points.length > 0 && !place) throw new Error("Pilih tempat setor.");

    // Foto baru diunggah dulu, lalu path-nya ikut disimpan bersama setoran.
    const photoPath = photoUri
      ? await uploadPhoto("deposit-photos", user.id, photoUri)
      : (deposit?.photo_path ?? null);
    const input: DepositInput = {
      category_id: category.id,
      weight_kg: weightKg,
      bottle_count: isPet(category.name) ? Number(bottles) || 0 : 0,
      place_name: place,
      photo_path: photoPath,
      note: note.trim(),
    };
    if (deposit) await depositService.update(deposit.id, input);
    else await depositService.create(input);

    if (!deposit) void notifyDepositSent(category.name, formatKg(weightKg));
    await reload();
    if (router.canDismiss()) router.dismissAll();
    router.replace("/deposits");
  }

  return (
    <Screen
      footer={
        <Button
          label={deposit ? "Simpan perubahan" : "Kirim setoran"}
          loading={submitting}
          style={commonStyles.flex}
          onPress={() => void submit(send)}
        />
      }
    >
      <ScreenHeader title={deposit ? "Ubah setoran" : "Mau setor apa?"} fallback="/deposits" />

      <View style={styles.grid}>
        {categories.map((item, index) => {
          const selected = item.id === categoryId;
          // Seperti desain: lima bahan pertama tersusun 3 + 2, sisanya tiga per baris.
          const wide = categories.length === 5 && index >= 3;
          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              accessibilityLabel={`${item.name}, ${formatRupiah(item.price_per_kg)} per kilogram`}
              accessibilityState={{ selected }}
              style={[
                styles.material,
                wide && styles.materialWide,
                { backgroundColor: materialColor(item.name) },
                selected && styles.materialSelected,
              ]}
              onPress={() => setCategoryId(item.id)}
            >
              <MaterialArt name={item.name} size={54} />
              <AppText variant="strong" numberOfLines={1} style={styles.materialName}>
                {item.name.replace("Plastik ", "")}
              </AppText>
              <AppText variant="caption" style={commonStyles.center}>
                {formatRupiah(item.price_per_kg)}/kg
              </AppText>
            </Pressable>
          );
        })}
      </View>

      <View style={commonStyles.tealCard}>
        <AppText variant="small" color={colors.onTeal} style={commonStyles.center}>
          Perkiraan berat
        </AppText>
        <WeightStepper value={weight} onChange={setWeight} color={colors.white} />
        <View style={styles.dashed} />
        <View style={commonStyles.spread}>
          <AppText color={colors.white}>Perkiraan nilai</AppText>
          <AppText variant="strong" color={colors.accent} style={styles.estimate}>
            {category
              ? `${formatRupiah(estimate)}, ${formatNumber(estimatedPoints)} poin`
              : "Pilih bahan"}
          </AppText>
        </View>
      </View>

      {category && isPet(category.name) ? (
        <Input
          label="Jumlah botol (boleh kosong)"
          value={bottles}
          onChangeText={(text) => setBottles(text.replace(/\D/g, "").slice(0, 5))}
          keyboardType="number-pad"
          placeholder="Contoh: 20"
        />
      ) : null}

      {points.length > 0 ? (
        <Select
          label="Tempat setor"
          value={place}
          options={points.map((point) => point.name)}
          placeholder="Pilih tempat"
          onChange={setPlace}
        />
      ) : (
        <AppText color={colors.muted}>
          Admin belum menambahkan tempat setor, jadi bagian ini boleh dilewati.
        </AppText>
      )}

      <PhotoField
        uri={photoUri}
        title={deposit?.photo_path ? "Ganti foto sampahnya" : "Foto sampahnya"}
        subtitle={
          deposit?.photo_path && !photoUri
            ? "Foto sebelumnya sudah tersimpan"
            : "Supaya admin mudah mengenali"
        }
        onChange={setPhotoUri}
      />

      <Input
        label="Catatan (boleh kosong)"
        value={note}
        onChangeText={setNote}
        maxLength={200}
        placeholder="Contoh: sudah dicuci dan dipilah"
      />

      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
      <AppText color={colors.muted}>Nilai akhir mengikuti hasil timbangan admin.</AppText>
    </Screen>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  material: {
    flexGrow: 1,
    flexBasis: "30%",
    minHeight: 130,
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 24,
    borderWidth: 3,
    borderColor: "transparent",
  },
  materialWide: { flexBasis: "45%" },
  materialSelected: { borderColor: colors.teal },
  materialName: { marginTop: 8 },
  dashed: {
    marginVertical: 14,
    borderTopWidth: 1,
    borderStyle: "dashed",
    borderColor: "rgba(255,255,255,0.4)",
  },
  estimate: { flexShrink: 1, textAlign: "right" },
});
