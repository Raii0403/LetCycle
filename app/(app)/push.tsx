// Demo push: ambil Expo Push Token untuk dikirimi notifikasi dari luar aplikasi.
import { ErrorMessage } from "@/components/ErrorMessage";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { colors } from "@/constants/colors";
import { useSubmit } from "@/hooks/useSubmit";
import { getPushToken } from "@/lib/notificationService";
import { useState } from "react";

export default function PushNotificationScreen() {
  const [token, setToken] = useState("");
  const { submitting, error, submit } = useSubmit();

  const loadToken = () => submit(async () => setToken(await getPushToken()));

  return (
    <Screen>
      <ScreenHeader title="Token push" fallback="/account" />
      <AppText color={colors.muted}>
        Kirim ke token ini lewat expo.dev/notifications. Isi data JSON, misalnya{" "}
        {'{"screen": "/marketplace"}'}, agar notifikasi membuka layar itu.
      </AppText>
      <Button label="Ambil Expo push token" loading={submitting} onPress={() => void loadToken()} />

      {error ? <ErrorMessage message={error} onRetry={() => void loadToken()} /> : null}
      {token ? (
        <Card>
          <AppText selectable>{token}</AppText>
        </Card>
      ) : !error && !submitting ? (
        <AppText color={colors.muted}>Token belum diambil. Ketuk tombol di atas.</AppText>
      ) : null}
    </Screen>
  );
}
