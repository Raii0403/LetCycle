// Ganti kata sandi. Kata sandi lama diperiksa dulu dengan mencoba masuk memakai email yang sama.
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader, useGoBack } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useSubmit } from "@/hooks/useSubmit";
import { supabase } from "@/lib/supabase";
import { commonStyles } from "@/styles/common";
import { showMessage } from "@/utils/confirm";
import { toFriendlyError } from "@/utils/errors";
import { useState } from "react";

export default function PasswordScreen() {
  const { user } = useAuth();
  const goBack = useGoBack("/account");
  const { submitting, error, submit } = useSubmit();
  const [current, setCurrent] = useState("");
  const [next, setNext] = useState("");
  const [repeat, setRepeat] = useState("");

  async function save() {
    if (!user?.email) throw new Error("Email akun tidak ditemukan.");
    if (!current) throw new Error("Isi kata sandi yang sekarang.");
    if (next.length < 6) throw new Error("Kata sandi baru minimal 6 karakter.");
    if (next !== repeat) throw new Error("Ulangan kata sandi tidak sama.");
    if (next === current) throw new Error("Kata sandi baru harus berbeda.");

    const check = await supabase.auth.signInWithPassword({ email: user.email, password: current });
    if (check.error) {
      if (check.error.message === "Invalid login credentials") {
        throw new Error("Kata sandi yang sekarang salah.");
      }
      throw toFriendlyError("Gagal memeriksa kata sandi", check.error);
    }
    const { error: updateError } = await supabase.auth.updateUser({ password: next });
    if (updateError) throw toFriendlyError("Gagal mengganti kata sandi", updateError);
    showMessage("Berhasil", "Kata sandimu sudah diganti.");
    goBack();
  }

  // Array of object, ditampilkan dengan map().
  const fields = [
    { label: "Kata sandi sekarang", value: current, onChange: setCurrent },
    { label: "Kata sandi baru", value: next, onChange: setNext },
    { label: "Ulangi kata sandi baru", value: repeat, onChange: setRepeat },
  ];

  return (
    <Screen
      footer={
        <Button
          label="Ganti kata sandi"
          loading={submitting}
          style={commonStyles.flex}
          onPress={() => void submit(save)}
        />
      }
    >
      <ScreenHeader title="Ganti kata sandi" fallback="/account" />
      {fields.map((field) => (
        <Input
          key={field.label}
          label={field.label}
          value={field.value}
          onChangeText={field.onChange}
          secureTextEntry
          autoCapitalize="none"
          editable={!submitting}
        />
      ))}
      {error ? (
        <AppText accessibilityRole="alert" color={colors.danger}>
          {error}
        </AppText>
      ) : null}
    </Screen>
  );
}
