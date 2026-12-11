/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 RETURN
 */

// 1.1 IMPORT SECTION
import { useProfilePhoto } from "@/context/ProfilePhotoContext";
import {
  useCameraPermissions,
  type CameraCapturedPicture,
  type CameraType,
  type CameraView,
} from "expo-camera";
import { useRef, useState } from "react";

// 1.2 EXPORT FUNCTION
// Logic layar kamera: izin, arah kamera, jepret, pratinjau, lalu simpan sebagai foto profil.
export function useCameraCapture(onDone: () => void) {
  // 2.1 STATE
  const { savePhoto } = useProfilePhoto();
  const cameraRef = useRef<CameraView>(null);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState<CameraType>("front");
  const [isReady, setIsReady] = useState(false);
  const [isCapturing, setIsCapturing] = useState(false);
  const [photo, setPhoto] = useState<CameraCapturedPicture | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  // 2.2 FUNCTION
  async function askPermission() {
    setError("");
    try {
      await requestPermission();
    } catch {
      setError("Izin kamera tidak dapat diminta.");
    }
  }

  async function takePicture() {
    if (!cameraRef.current || !isReady || isCapturing) return;
    setError("");
    setIsCapturing(true);
    try {
      setPhoto(await cameraRef.current.takePictureAsync({ quality: 0.7 }));
    } catch {
      setError("Gagal mengambil foto. Coba lagi.");
    } finally {
      setIsCapturing(false);
    }
  }

  function retake() {
    setError("");
    setIsReady(false); // CameraView dipasang ulang; tunggu onCameraReady lagi.
    setPhoto(null);
  }

  // isReady tidak di-reset: di iOS onCameraReady tidak terpanggil lagi setelah facing berubah.
  function toggleFacing() {
    setFacing((current) => (current === "back" ? "front" : "back"));
  }

  async function confirmPhoto() {
    if (!photo || isSaving) return;
    setError("");
    setIsSaving(true);
    try {
      await savePhoto(photo.uri);
      onDone();
    } catch (saveError) {
      setError(saveError instanceof Error ? saveError.message : "Gagal menyimpan foto profil.");
    } finally {
      setIsSaving(false);
    }
  }

  // 2.3 RETURN
  return {
    cameraRef,
    permission,
    facing,
    isReady,
    isCapturing,
    photo,
    isSaving,
    error,
    askPermission,
    takePicture,
    retake,
    toggleFacing,
    confirmPhoto,
    markReady: () => setIsReady(true),
    reportMountError: (message: string) => setError(message || "Kamera tidak dapat dibuka."),
  };
}
