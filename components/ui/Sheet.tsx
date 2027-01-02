import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import type { ReactNode } from "react";
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Lembar dari bawah layar, dipakai untuk pilihan, form pendek, dan bacaan.
export function Sheet({
  visible,
  title,
  onClose,
  onDismiss,
  children,
}: {
  visible: boolean;
  title: string;
  onClose: () => void;
  onDismiss?: () => void; // iOS: dipanggil setelah lembar benar-benar tertutup
  children: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      onRequestClose={onClose}
      onDismiss={onDismiss}
    >
      <KeyboardAvoidingView behavior="padding" style={styles.overlay}>
        <Pressable accessibilityLabel="Tutup" style={styles.backdrop} onPress={onClose} />
        <View style={styles.sheet}>
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[styles.content, { paddingBottom: insets.bottom + 20 }]}
          >
            <AppText variant="h3" accessibilityRole="header">
              {title}
            </AppText>
            {children}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "flex-end" },
  backdrop: { ...StyleSheet.absoluteFill, backgroundColor: "rgba(23, 74, 74, 0.5)" },
  sheet: {
    width: "100%",
    maxWidth: 560,
    maxHeight: "88%",
    alignSelf: "center",
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    overflow: "hidden",
    backgroundColor: colors.background,
  },
  content: { padding: 20, gap: 14 },
});
