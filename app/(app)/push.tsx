// Demo push: ambil Expo Push Token untuk dikirimi notifikasi dari luar aplikasi.
import { ErrorMessage } from "@/components/ErrorMessage";
import { colors } from "@/constants/colors";
import { getPushToken } from "@/lib/notificationService";
import { useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text } from "react-native";

export default function PushNotificationScreen() {
  const [token, setToken] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadToken() {
    setLoading(true);
    setStatus("");
    try {
      setToken(await getPushToken());
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Gagal mengambil token.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Push Notification</Text>
      <Text style={styles.subtitle}>
        Kirim ke token ini lewat expo.dev/notifications. Isi data JSON, misalnya{" "}
        {'{"screen": "/marketplace"}'}, agar notifikasi membuka layar itu.
      </Text>

      <Pressable
        accessibilityRole="button"
        disabled={loading}
        onPress={() => void loadToken()}
        style={({ pressed }) => [styles.button, (pressed || loading) && { opacity: 0.8 }]}
      >
        <Text style={styles.buttonText}>{loading ? "Mengambil token..." : "Ambil Expo Push Token"}</Text>
      </Pressable>

      {status ? <ErrorMessage message={status} onRetry={() => void loadToken()} /> : null}
      {token ? (
        <Text selectable style={styles.token}>
          {token}
        </Text>
      ) : !status && !loading ? (
        <Text style={styles.subtitle}>Token belum diambil. Ketuk tombol di atas.</Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.paleMint },
  content: { width: "100%", maxWidth: 720, alignSelf: "center", padding: 20, gap: 10 },
  title: { color: colors.ink, fontSize: 22, fontWeight: "800" },
  subtitle: { color: colors.muted, marginBottom: 8 },
  button: {
    minHeight: 48,
    borderRadius: 14,
    paddingHorizontal: 16,
    justifyContent: "center",
    backgroundColor: colors.forest,
  },
  buttonText: { color: colors.white, fontWeight: "700" },
  token: { color: colors.ink, padding: 12, borderRadius: 14, backgroundColor: colors.white, fontSize: 12 },
});
