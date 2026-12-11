/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { colors } from "@/constants/colors";
import { useRef } from "react";
import { Modal, Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// 1.2 EXPORT FUNCTION
// Bottom sheet pilihan sumber foto profil.
export function PhotoSourceModal({
  visible,
  onClose,
  onTakePhoto,
  onPickFromGallery,
}: {
  visible: boolean;
  onClose: () => void;
  onTakePhoto: () => void;
  onPickFromGallery: () => void;
}) {
  // 2.1 STATE
  const insets = useSafeAreaInsets();
  const pendingAction = useRef<(() => void) | null>(null);

  // 2.2 FUNCTION
  // iOS tidak bisa membuka kamera/galeri selagi Modal masih menutup, jadi tunggu onDismiss.
  function choose(action: () => void) {
    onClose();
    if (Platform.OS === "ios") pendingAction.current = action;
    else action();
  }

  function runPendingAction() {
    pendingAction.current?.();
    pendingAction.current = null;
  }

  // 2.4 MAIN RENDER
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onDismiss={runPendingAction}
    >
      <View style={styles.overlay}>
        <Pressable accessibilityLabel="Tutup pilihan foto" style={styles.backdrop} onPress={onClose} />
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <Text style={styles.title}>Ganti foto profil</Text>
          <Pressable accessibilityRole="button" style={styles.button} onPress={() => choose(onTakePhoto)}>
            <Text style={styles.buttonText}>Ambil Foto</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={styles.button} onPress={() => choose(onPickFromGallery)}>
            <Text style={styles.buttonText}>Pilih dari Galeri</Text>
          </Pressable>
          <Pressable accessibilityRole="button" style={[styles.button, styles.cancel]} onPress={onClose}>
            <Text style={[styles.buttonText, styles.cancelText]}>Batal</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end" },
  backdrop: { position: "absolute", inset: 0, backgroundColor: "rgba(18, 61, 37, 0.45)" },
  sheet: {
    width: "100%",
    maxWidth: 520,
    alignSelf: "center",
    gap: 10,
    padding: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.paleMint,
  },
  title: { color: colors.ink, fontSize: 16, fontWeight: "800", textAlign: "center", marginBottom: 4 },
  button: {
    minHeight: 48,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 14,
    backgroundColor: colors.forest,
  },
  buttonText: { color: colors.white, fontWeight: "800" },
  cancel: { backgroundColor: colors.mint },
  cancelText: { color: colors.forest },
});
