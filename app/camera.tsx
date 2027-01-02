/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT DEFAULT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION (di hooks/useCameraCapture.ts)
 *     2.3 CONDITIONAL RENDERING
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors } from "@/constants/colors";
import { useCameraCapture } from "@/hooks/useCameraCapture";
import { openAppSettings } from "@/utils/settings";
import { Ionicons } from "@expo/vector-icons";
import { CameraView } from "expo-camera";
import { useRouter } from "expo-router";
import { ActivityIndicator, Image, Platform, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// 1.2 EXPORT DEFAULT FUNCTION
export default function CameraScreen() {
  // 2.1 STATE
  const router = useRouter();
  const insets = useSafeAreaInsets();

  function close() {
    if (router.canGoBack()) router.back();
    else router.replace("/edit-profile");
  }

  // 2.2 FUNCTION
  const {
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
    markReady,
    reportMountError,
  } = useCameraCapture(close);

  // 2.3 CONDITIONAL RENDERING
  // Urutan: izin masih dimuat -> belum diizinkan -> pratinjau hasil -> kamera.
  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color={colors.teal} />
      </View>
    );
  }

  if (!permission.granted) {
    const mustOpenSettings = !permission.canAskAgain && Platform.OS !== "web";
    return (
      <View style={styles.center}>
        <Ionicons name="camera-outline" size={48} color={colors.teal} />
        <AppText style={styles.explain}>
          {mustOpenSettings
            ? "Akses kamera sebelumnya ditolak. Aktifkan lewat Pengaturan."
            : "LetCycle memakai kamera untuk mengambil foto profilmu."}
        </AppText>
        {error ? <AppText style={styles.explain}>{error}</AppText> : null}
        <Button
          label={mustOpenSettings ? "Buka Pengaturan" : "Izinkan kamera"}
          onPress={() => void (mustOpenSettings ? openAppSettings() : askPermission())}
        />
        <Button kind="outline" label="Kembali" onPress={close} />
      </View>
    );
  }

  if (photo) {
    return (
      <View style={styles.container}>
        <Image source={{ uri: photo.uri }} style={styles.preview} resizeMode="cover" />
        <View style={[styles.panel, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          {error ? <AppText accessibilityRole="alert" color={colors.white} style={styles.errorText}>{error}</AppText> : null}
          <View style={styles.row}>
            <Button
              kind="white"
              label="Ulangi"
              style={styles.flex}
              disabled={isSaving}
              onPress={retake}
            />
            <Button
              label="Gunakan foto"
              style={styles.flex}
              loading={isSaving}
              onPress={() => void confirmPhoto()}
            />
          </View>
        </View>
      </View>
    );
  }

  // 2.4 MAIN RENDER
  return (
    <View style={styles.container}>
      <CameraView
        ref={cameraRef}
        style={styles.camera}
        facing={facing}
        onCameraReady={markReady}
        onMountError={({ message }) => reportMountError(message)}
      />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Tutup kamera"
        hitSlop={8}
        style={[styles.iconButton, styles.close, { top: insets.top + 12 }]}
        onPress={close}
      >
        <Ionicons name="close" size={24} color={colors.white} />
      </Pressable>
      <View style={[styles.panel, { paddingBottom: Math.max(insets.bottom, 16) }]}>
        {error ? <AppText accessibilityRole="alert" color={colors.white} style={styles.errorText}>{error}</AppText> : null}
        <View style={styles.controls}>
          <View style={styles.side} />
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ambil foto"
            style={styles.shutter}
            disabled={!isReady || isCapturing}
            onPress={() => void takePicture()}
          >
            {isCapturing ? <ActivityIndicator color={colors.white} /> : <View style={styles.shutterInner} />}
          </Pressable>
          <View style={styles.side}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Ganti kamera depan atau belakang"
              style={styles.iconButton}
              onPress={toggleFacing}
            >
              <Ionicons name="camera-reverse-outline" size={26} color={colors.white} />
            </Pressable>
          </View>
        </View>
      </View>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#000" },
  camera: { flex: 1 },
  preview: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 14, padding: 24, backgroundColor: colors.background },
  explain: { textAlign: "center", maxWidth: 320 },
  flex: { flex: 1, minWidth: 0 },
  row: { flexDirection: "row", gap: 12, alignSelf: "stretch" },
  panel: { position: "absolute", left: 0, right: 0, bottom: 0, gap: 12, alignItems: "center", paddingTop: 16, paddingHorizontal: 20, backgroundColor: "rgba(0,0,0,0.4)" },
  errorText: { backgroundColor: colors.danger, paddingHorizontal: 12, paddingVertical: 4, borderRadius: 8 },
  controls: { alignSelf: "stretch", flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  side: { width: 52, alignItems: "center" },
  iconButton: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(0,0,0,0.45)" },
  close: { position: "absolute", left: 16 },
  shutter: { width: 76, height: 76, borderRadius: 38, borderWidth: 4, borderColor: colors.white, alignItems: "center", justifyContent: "center" },
  shutterInner: { width: 60, height: 60, borderRadius: 30, backgroundColor: colors.white },
});
