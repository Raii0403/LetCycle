// Panel Admin: setoran, kategori, tempat setor, berita, dan uji notifikasi. Hanya untuk role admin.
import { CategoriesPanel } from "@/components/admin/CategoriesPanel";
import { DepositsPanel } from "@/components/admin/DepositsPanel";
import { NewsPanel } from "@/components/admin/NewsPanel";
import { PlacesPanel } from "@/components/admin/PlacesPanel";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { ChipRow } from "@/components/ui/Chip";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useHomeData } from "@/context/HomeDataContext";
import { Redirect, useRouter } from "expo-router";
import { useState } from "react";

const TABS = ["Setoran", "Kategori", "Tempat", "Berita", "Uji"] as const;

// Modul 6: pintu masuk demo notifikasi lokal dan token push.
function TestPanel() {
  const router = useRouter();
  return (
    <>
      <AppText color={colors.muted}>Alat untuk mencoba notifikasi di HP ini.</AppText>
      <Button icon="bell" label="Notifikasi lokal" onPress={() => router.push("/local")} />
      <Button kind="outline" icon="key" label="Token push" onPress={() => router.push("/push")} />
    </>
  );
}

export default function AdminScreen() {
  const { user, isAdmin, profileLoading } = useAuth();
  const { loading, error, refreshing, refresh, retry } = useHomeData();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Setoran");

  if (!user) return null; // guard di _layout yang membuka layar login
  if (profileLoading) return <Loading message="Memeriksa role..." />;
  // Bukan admin: kembali ke Beranda. Datanya sendiri tetap dijaga RLS di Supabase.
  if (!isAdmin) return <Redirect href="/" />;

  return (
    <Screen refreshing={refreshing} onRefresh={() => void refresh()}>
      <ScreenHeader title="Panel admin" fallback="/account" />
      <ChipRow options={TABS} value={tab} onChange={setTab} />
      {tab === "Uji" ? (
        <TestPanel />
      ) : tab === "Berita" ? (
        <NewsPanel />
      ) : loading ? (
        <Loading message="Memuat data..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void retry()} />
      ) : tab === "Setoran" ? (
        <DepositsPanel />
      ) : tab === "Kategori" ? (
        <CategoriesPanel />
      ) : (
        <PlacesPanel />
      )}
    </Screen>
  );
}
