/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 RETURN
 */

// 1.1 IMPORT SECTION
import { profilePhotoService } from "@/services/ProfilePhotoService";
import { getMessage } from "@/utils/errors";
import { openAppSettings } from "@/utils/settings";
import { useState } from "react";
import { Alert, Platform } from "react-native";

// 1.2 EXPORT FUNCTION
// Ambil satu foto persegi dari kamera atau galeri. Null bila ditolak, dibatalkan, atau gagal.
export function useImagePicker() {
  // 2.1 STATE
  const [error, setError] = useState("");

  // 2.2 FUNCTION
  function showPermissionDenied(message: string, canAskAgain: boolean) {
    setError(message); // Alert tidak tampil di web, jadi pesannya juga ditulis di layar.
    if (Platform.OS === "web") return;
    Alert.alert(
      "Izin ditolak",
      message,
      canAskAgain
        ? [{ text: "OK" }]
        : [
            { text: "Batal", style: "cancel" },
            { text: "Buka Pengaturan", onPress: () => void openAppSettings() },
          ],
    );
  }

  async function pickImage(source: "camera" | "gallery"): Promise<string | null> {
    setError("");
    try {
      const result = await profilePhotoService.pick(source);
      if (result.type === "denied") {
        const name = source === "camera" ? "kamera" : "galeri";
        showPermissionDenied(`Izin ${name} diperlukan untuk memilih foto.`, result.canAskAgain);
      }
      return result.type === "picked" ? result.uri : null;
    } catch (pickError) {
      setError(getMessage(pickError));
      return null;
    }
  }

  // 2.3 RETURN
  return { error, pickImage, clearError: () => setError("") };
}
