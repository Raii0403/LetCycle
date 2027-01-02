import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { colors } from "@/constants/colors";
import { useLoad } from "@/hooks/useLoad";
import { getDepositPhotoUrl } from "@/services/photoService";
import { useCallback } from "react";
import { Image, StyleSheet } from "react-native";

// Foto setoran ada di bucket privat, jadi alamat sementaranya diminta dulu ke Supabase.
export function DepositPhoto({ path }: { path: string }) {
  const load = useCallback(() => getDepositPhotoUrl(path), [path]);
  const { data: url, loading, error, retry } = useLoad(load);

  if (loading) return <Loading message="Memuat foto..." />;
  if (!url) return <ErrorMessage message={error ?? ""} onRetry={() => void retry()} />;
  return (
    <Image source={{ uri: url }} accessibilityLabel="Foto setoran" style={styles.photo} />
  );
}

const styles = StyleSheet.create({
  photo: { width: "100%", height: 200, borderRadius: 18, backgroundColor: colors.soft },
});
