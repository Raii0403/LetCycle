/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.3 CONDITIONAL RENDERING
 *     2.4 MAIN RENDER
 */

// 1.1 IMPORT SECTION
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { Button } from "@/components/ui/Button";
import type { LocationStatus } from "@/types/location";
import { openAppSettings } from "@/utils/settings";
import { Platform, View } from "react-native";

// 1.2 EXPORT FUNCTION
// Tampilan saat lokasi dimuat, izin ditolak, atau gagal. Tidak tampil bila belum diminta atau sudah berhasil.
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
  if (status === "ready" || status === "idle") return null;
  if (status === "loading") return <Loading message="Mengambil lokasimu..." />;

  // Bila ditolak permanen, dialog izin tidak muncul lagi: sediakan jalan ke Pengaturan.
  const mustOpenSettings = status === "denied" && !canAskAgain && Platform.OS !== "web";

  // 2.4 MAIN RENDER
  return (
    <View>
      <ErrorMessage
        message={
          status === "denied"
            ? "Izin lokasi ditolak. Aktifkan izin lokasi untuk mengurutkan tempat terdekat."
            : error
        }
        onRetry={onRetry}
      />
      {mustOpenSettings ? (
        <Button kind="outline" label="Buka Pengaturan" onPress={() => void openAppSettings()} />
      ) : null}
    </View>
  );
}
