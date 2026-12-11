/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.3 CONDITIONAL RENDERING
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { colors } from "@/constants/colors";
import type { LocationStatus } from "@/types/location";
import { openAppSettings } from "@/utils/settings";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";

// 1.2 EXPORT FUNCTION
// Tampilan saat lokasi dimuat, izin ditolak, atau gagal. Tidak tampil bila sudah berhasil.
export function LocationStatusView({
  status,
  error,
  canAskAgain,
  onRetry,
}: {
  status: LocationStatus;
  error: string;
  canAskAgain: boolean;
  onRetry: () => void;
}) {
  // 2.3 CONDITIONAL RENDERING
  if (status === "ready") return null;
  if (status === "loading") return <Loading message="Mengambil lokasimu..." />;

  // Bila ditolak permanen, dialog izin tidak muncul lagi: sediakan jalan ke Pengaturan.
  const mustOpenSettings = status === "denied" && !canAskAgain && Platform.OS !== "web";

  // 2.4 MAIN RENDER
  return (
    <View>
      <ErrorMessage
        message={
          status === "denied"
            ? "Izin lokasi ditolak. Aktifkan izin lokasi untuk melihat posisimu."
            : error
        }
        onRetry={onRetry}
      />
      {mustOpenSettings ? (
        <Pressable accessibilityRole="button" hitSlop={8} onPress={() => void openAppSettings()}>
          <Text style={styles.link}>Buka Pengaturan</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  link: { color: colors.green, fontWeight: "800", textAlign: "center", paddingBottom: 8 },
});
