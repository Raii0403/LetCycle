import { colors } from "@/constants/colors";
import { registerForPushNotificationsAsync } from "@/lib/notificationService";
import * as Clipboard from "expo-clipboard";
import { useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function PushNotificationsScreen() {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  async function registerToken() {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const token = await registerForPushNotificationsAsync();
      setExpoPushToken(token);
    } catch (error) {
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Pendaftaran token push gagal.",
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function copyToken() {
    if (!expoPushToken) return;

    try {
      await Clipboard.setStringAsync(expoPushToken);
      Alert.alert("Token disalin", "Token push LetCycle siap ditempel.");
    } catch (error) {
      Alert.alert(
        "Token tidak dapat disalin",
        error instanceof Error ? error.message : "Gagal menyalin token push.",
      );
    }
  }

  return (
    <SafeAreaView edges={["bottom"]} style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.card}>
          <Text style={styles.eyebrow}>PUSH NOTIFICATION</Text>
          <Text style={styles.title}>Daftarkan perangkat LetCycle</Text>
          <Text style={styles.description}>
            Berikan izin notifikasi agar LetCycle dapat memperoleh alamat push
            Expo untuk perangkat ini. Pendaftaran token memerlukan perangkat
            fisik dan Project ID EAS.
          </Text>

          <Pressable
            accessibilityRole="button"
            disabled={isLoading}
            onPress={() => void registerToken()}
            style={[styles.button, isLoading && styles.disabledButton]}
          >
            <Text style={styles.buttonText}>
              {isLoading ? "Mendaftarkan perangkat..." : "Daftarkan Token Push"}
            </Text>
          </Pressable>

          {errorMessage ? (
            <Text accessibilityRole="alert" style={styles.error}>
              {errorMessage}
            </Text>
          ) : null}

          {expoPushToken ? (
            <View style={styles.tokenCard}>
              <Text style={styles.tokenLabel}>ExponentPushToken perangkat</Text>
              <Text selectable style={styles.tokenValue}>
                {expoPushToken}
              </Text>
              <Pressable
                accessibilityRole="button"
                onPress={() => void copyToken()}
                style={styles.copyButton}
              >
                <Text style={styles.copyButtonText}>Salin Token</Text>
              </Pressable>
            </View>
          ) : (
            <Text style={styles.status}>
              Token belum didaftarkan. Tekan tombol di atas untuk memulai.
            </Text>
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.paleMint,
  },
  content: {
    width: "100%",
    maxWidth: 720,
    alignSelf: "center",
    padding: 20,
  },
  card: {
    padding: 20,
    borderRadius: 18,
    backgroundColor: colors.white,
    gap: 12,
  },
  eyebrow: {
    color: colors.green,
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 1,
  },
  title: {
    color: colors.ink,
    fontSize: 23,
    fontWeight: "800",
  },
  description: {
    color: colors.muted,
    fontSize: 14,
    lineHeight: 21,
  },
  button: {
    alignItems: "center",
    borderRadius: 12,
    backgroundColor: colors.forest,
    padding: 15,
  },
  buttonText: {
    color: colors.white,
    fontSize: 15,
    fontWeight: "800",
  },
  disabledButton: {
    opacity: 0.55,
  },
  error: {
    color: "#A63D40",
    fontSize: 14,
    lineHeight: 20,
  },
  status: {
    color: colors.muted,
    fontSize: 14,
  },
  tokenCard: {
    borderRadius: 12,
    backgroundColor: colors.mint,
    padding: 14,
    gap: 10,
  },
  tokenLabel: {
    color: colors.ink,
    fontSize: 13,
    fontWeight: "700",
  },
  tokenValue: {
    color: colors.ink,
    fontSize: 12,
    lineHeight: 18,
  },
  copyButton: {
    alignSelf: "flex-start",
    borderRadius: 10,
    backgroundColor: colors.green,
    paddingHorizontal: 14,
    paddingVertical: 11,
  },
  copyButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "700",
  },
});
