import { TrashBin } from "@/components/art/TrashBin";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";
import { useSubmit } from "@/hooks/useSubmit";
import { supabase } from "@/lib/supabase";
import { commonStyles } from "@/styles/common";
import { useState } from "react";
import { StyleSheet, View } from "react-native";

// Pesan Supabase yang sering muncul saat masuk atau mendaftar.
const authMessages: Record<string, string> = {
  "Invalid login credentials": "Email atau kata sandi salah.",
  "User already registered": "Email ini sudah terdaftar. Silakan masuk.",
  "Email not confirmed": "Email belum dikonfirmasi. Buka tautan di emailmu dulu.",
};

function toAuthError(message: string): Error {
  if (/fetch|network/i.test(message)) return new Error("Tidak ada koneksi internet. Coba lagi.");
  return new Error(authMessages[message] ?? message);
}

export default function LoginScreen() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [username, setUsername] = useState<string>("");
  const [isRegistering, setIsRegistering] = useState<boolean>(false);
  const [info, setInfo] = useState<string>("");
  const { submitting, error, setError, submit } = useSubmit();

  async function handleAuth() {
    const cleanEmail = email.trim();
    const cleanUsername = username.trim();
    setInfo("");
    if (isRegistering && !cleanUsername) throw new Error("Nama wajib diisi.");
    if (cleanUsername.length > 40) throw new Error("Nama paling banyak 40 karakter.");
    if (!cleanEmail || !password) throw new Error("Email dan kata sandi wajib diisi.");
    if (password.length < 6) throw new Error("Kata sandi minimal 6 karakter.");

    if (!isRegistering) {
      const { error } = await supabase.auth.signInWithPassword({ email: cleanEmail, password });
      if (error) throw toAuthError(error.message);
      return; // Redirect ditangani otomatis oleh route guard di _layout.
    }
    const { data, error } = await supabase.auth.signUp({
      email: cleanEmail,
      password,
      options: { data: { username: cleanUsername } },
    });
    if (error) throw toAuthError(error.message);
    // Tanpa session berarti proyek Supabase meminta konfirmasi email dulu.
    if (!data.session) {
      setIsRegistering(false);
      setInfo("Akun dibuat. Buka tautan konfirmasi di emailmu, lalu masuk.");
    }
  }

  function switchMode() {
    setIsRegistering((value) => !value);
    setError("");
    setInfo("");
  }

  return (
    <Screen
      topColor={colors.accent}
      hero={
        <View style={styles.hero}>
          <View style={styles.heroText}>
            <AppText variant="strong" color={colors.teal}>
              LetCycle
            </AppText>
            <AppText variant="number" color={colors.teal} style={styles.title}>
              Sampahmu masih berharga
            </AppText>
          </View>
          <TrashBin
            width="100%"
            height={isRegistering ? 150 : 262}
            circle={{ cx: 196, cy: 230, r: 170, color: colors.teal }}
          />
        </View>
      }
    >
      {isRegistering ? (
        <Input
          label="Nama"
          value={username}
          onChangeText={setUsername}
          placeholder="Nama panggilan"
          autoCorrect={false}
          editable={!submitting}
        />
      ) : null}
      <Input
        label="Email"
        value={email}
        onChangeText={setEmail}
        placeholder="nama@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        autoComplete="email"
        editable={!submitting}
      />
      <Input
        label="Kata sandi"
        value={password}
        onChangeText={setPassword}
        placeholder="Minimal 6 karakter"
        secureTextEntry
        autoCapitalize="none"
        editable={!submitting}
      />
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
      {info ? <AppText color={colors.green}>{info}</AppText> : null}

      <View style={commonStyles.column}>
        <Button
          label={isRegistering ? "Daftar" : "Masuk"}
          loading={submitting}
          onPress={() => void submit(handleAuth)}
        />
        <Button
          kind="outline"
          label={isRegistering ? "Sudah punya akun" : "Buat akun baru"}
          disabled={submitting}
          onPress={switchMode}
        />
      </View>
    </Screen>
  );
}

// INTERNAL STYLE: hanya dipakai di layar ini.
const styles = StyleSheet.create({
  hero: {
    paddingTop: 20,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: "hidden",
    backgroundColor: colors.accent,
  },
  heroText: { paddingHorizontal: 20 },
  title: { maxWidth: 350, marginTop: 4, lineHeight: 45, fontFamily: fonts.title },
});
