import { TrashBin } from "@/components/art/TrashBin";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useHomeData } from "@/context/HomeDataContext";
import { useProfilePhoto } from "@/context/ProfilePhotoContext";
import { commonStyles } from "@/styles/common";
import { formatKg, formatRupiah, getGreeting } from "@/utils/format";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

// Bagian atas Beranda: sapaan, total sampah, nilainya, dan tombol catat setoran.
export function HomeHero() {
  const router = useRouter();
  const { username } = useAuth();
  const { photoUri } = useProfilePhoto();
  const { totals } = useHomeData();

  return (
    <View style={[commonStyles.hero, styles.hero]}>
      <View style={styles.bin}>
        <TrashBin
          width={214}
          height={310}
          viewBox="74 14 214 310"
          circle={{ cx: 228, cy: 190, r: 146, color: colors.accent }}
        />
      </View>

      <View style={commonStyles.spread}>
        <AppText color={colors.white} numberOfLines={1} style={commonStyles.flex}>
          {getGreeting(new Date().getHours())}, {username}
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Buka akun"
          onPress={() => router.replace("/account")}
        >
          <ProfileAvatar uri={photoUri} name={username} size={48} />
        </Pressable>
      </View>

      <AppText
        variant="number"
        color={colors.white}
        numberOfLines={1}
        adjustsFontSizeToFit
        style={styles.total}
      >
        {formatKg(totals.kg)}
      </AppText>
      <AppText color={colors.onTeal}>{"sampah sudah\nkamu setorkan"}</AppText>

      <View style={styles.bottom}>
        <AppText variant="small" color={colors.onTeal}>
          Nilainya
        </AppText>
        <AppText variant="h2" color={colors.white}>
          {formatRupiah(totals.amount)}
        </AppText>
        <Button
          kind="white"
          label="Catat setoran"
          style={styles.button}
          onPress={() => router.push("/deposit-form")}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  hero: { minHeight: 430, backgroundColor: colors.teal },
  bin: { position: "absolute", right: 0, bottom: 0 },
  total: { marginTop: 12, fontSize: 56, lineHeight: 66 },
  bottom: { flex: 1, justifyContent: "flex-end", alignItems: "flex-start" },
  button: { marginTop: 14 },
});
