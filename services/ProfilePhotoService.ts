/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT CLASS
 *     2.2 FUNCTION
 */

// 1.1 IMPORT SECTION
import { File, Paths } from "expo-file-system";
import * as ImagePicker from "expo-image-picker";
import * as SecureStore from "expo-secure-store";
import { Platform } from "react-native";

export type PickResult =
  | { type: "denied"; canAskAgain: boolean }
  | { type: "canceled" }
  | { type: "picked"; uri: string };

const storageKey = (userId: string) => `profile_photo_${userId}`;

// Web tidak punya file dokumen, jadi foto disimpan sebagai data URL di localStorage.
async function toDataUrl(uri: string): Promise<string> {
  if (uri.startsWith("data:")) return uri;
  const blob = await (await fetch(uri)).blob();
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

// 1.2 EXPORT CLASS
// Sumber foto (kamera atau galeri) dan penyimpanan foto profil di perangkat.
export class ProfilePhotoService {
  // 2.2 FUNCTION
  // Minta izin -> cek status -> buka kamera atau galeri -> cek apakah dibatalkan.
  async pick(source: "camera" | "gallery"): Promise<PickResult> {
    const fromCamera = source === "camera";
    try {
      const permission = fromCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (permission.status !== "granted") {
        return { type: "denied", canAskAgain: permission.canAskAgain };
      }

      const options: ImagePicker.ImagePickerOptions = {
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.7,
      };
      const result = fromCamera
        ? await ImagePicker.launchCameraAsync(options)
        : await ImagePicker.launchImageLibraryAsync(options);
      if (result.canceled) return { type: "canceled" };

      return { type: "picked", uri: result.assets[0].uri };
    } catch (error) {
      const name = fromCamera ? "Kamera" : "Galeri";
      throw new Error(`${name} tidak dapat dibuka. Coba lagi.`, { cause: error });
    }
  }

  // Hasil kamera/galeri ada di folder cache yang bisa dihapus sistem, jadi disalin ke
  // folder dokumen. Yang dicatat di SecureStore hanya nama file (path penuh bisa berubah).
  async save(userId: string, sourceUri: string): Promise<string> {
    try {
      if (Platform.OS === "web") {
        const dataUrl = await toDataUrl(sourceUri);
        localStorage.setItem(storageKey(userId), dataUrl);
        return dataUrl;
      }

      const previousName = await SecureStore.getItemAsync(storageKey(userId));
      const fileName = `avatar-${userId}-${Date.now()}.jpg`;
      const target = new File(Paths.document, fileName);
      await new File(sourceUri).copy(target);
      await SecureStore.setItemAsync(storageKey(userId), fileName);

      if (previousName) {
        const previous = new File(Paths.document, previousName);
        if (previous.exists) previous.delete();
      }
      return target.uri;
    } catch (error) {
      throw new Error("Gagal menyimpan foto profil. Coba lagi.", { cause: error });
    }
  }

  async load(userId: string): Promise<string | null> {
    try {
      if (Platform.OS === "web") return localStorage.getItem(storageKey(userId));

      const fileName = await SecureStore.getItemAsync(storageKey(userId));
      if (!fileName) return null;
      const file = new File(Paths.document, fileName);
      return file.exists ? file.uri : null;
    } catch (error) {
      console.warn("Foto profil tidak dapat dibaca:", error);
      return null;
    }
  }
}

export const profilePhotoService = new ProfilePhotoService();
