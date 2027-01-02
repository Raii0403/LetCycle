/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT DEFAULT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 CONDITIONAL RENDERING
 *     2.4 MAIN RENDER
 */

// 1.1 IMPORT SECTION
import { LevelRow } from "@/components/account/LevelRow";
import { MenuItem } from "@/components/account/MenuItem";
import { ErrorMessage } from "@/components/ErrorMessage";
import { ProfileAvatar } from "@/components/profile/ProfileAvatar";
import { AppText } from "@/components/ui/AppText";
import { Card } from "@/components/ui/Card";
import { Screen } from "@/components/ui/Screen";
import { colors } from "@/constants/colors";
import { getLevelIndex, levels } from "@/constants/levels";
import { useAuth } from "@/context/AuthContext";
import { useHomeData } from "@/context/HomeDataContext";
import { useProfilePhoto } from "@/context/ProfilePhotoContext";
import { useShop } from "@/context/ShopContext";
import { useLoad } from "@/hooks/useLoad";
import { getDailyReminder } from "@/lib/notificationService";
import { fetchMyOrders, fetchStoreOrders } from "@/services/orderService";
import { commonStyles } from "@/styles/common";
import { confirmAction, showMessage } from "@/utils/confirm";
import { getMessage } from "@/utils/errors";
import { formatClock, formatNumber } from "@/utils/format";
import { useRouter } from "expo-router";
import { useCallback } from "react";
import { Pressable, StyleSheet, View } from "react-native";

// 1.2 EXPORT DEFAULT FUNCTION
export default function AccountScreen() {
  // 2.1 STATE
  const router = useRouter();
  const { user, username, profile, isAdmin, profileError, reloadProfile, signOut } = useAuth();
  const { photoUri } = useProfilePhoto();
  const { totals, refreshing, refresh } = useHomeData();
  const { myStore, favoriteIds, loading: shopLoading, error: shopError, reload: reloadShop } = useShop();
  const userId = user?.id ?? "";
  const storeId = myStore?.id ?? "";

  // Keterangan kecil di menu: pesanan siap diambil, pesanan baru, dan jam pengingat.
  const loadInfo = useCallback(async () => {
    const [orders, incoming, reminder] = await Promise.all([
      userId ? fetchMyOrders(userId) : [],
      storeId ? fetchStoreOrders(storeId) : [],
      getDailyReminder().catch(() => null), // tidak didukung di web
    ]);
    return {
      ready: orders.filter((order) => order.status === "siap_diambil").length,
      incoming: incoming.filter((order) => order.status === "menunggu").length,
      reminder,
    };
  }, [userId, storeId]);
  const { data: info, reload: reloadInfo } = useLoad(loadInfo);

  // 2.2 FUNCTION
  async function refreshAll() {
    await Promise.all([refresh(), reloadProfile(), reloadShop(), reloadInfo()]);
  }

  function openStore() {
    if (shopLoading) return;
    if (shopError) {
      showMessage("Toko saya", shopError);
      void reloadShop();
      return;
    }
    router.push(myStore ? "/my-store" : "/store-form");
  }

  function confirmSignOut() {
    confirmAction("Keluar", "Yakin ingin keluar dari akun ini?", "Keluar", async () => {
      try {
        await signOut();
      } catch (e) {
        showMessage("Keluar", getMessage(e));
      }
    });
  }

  // 2.3 CONDITIONAL RENDERING
  const next = levels[getLevelIndex(totals.points) + 1]; // undefined jika sudah level tertinggi
  const storeInfo = !myStore
    ? "Buka toko"
    : info?.incoming
      ? `${info.incoming} pesanan baru`
      : myStore.is_open
        ? undefined
        : "Tutup";

  // 2.4 MAIN RENDER
  return (
    <Screen
      topColor={colors.teal}
      refreshing={refreshing}
      onRefresh={() => void refreshAll()}
      contentStyle={commonStyles.column}
      hero={
        <View style={[commonStyles.hero, styles.hero]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Ubah profil dan foto"
            style={commonStyles.row}
            onPress={() => router.push("/edit-profile")}
          >
            <ProfileAvatar uri={photoUri} name={username} size={76} />
            <View style={commonStyles.flex}>
              <AppText variant="h1" color={colors.white} numberOfLines={1} style={styles.name}>
                {username}
              </AppText>
              <AppText variant="small" color={colors.onTeal} numberOfLines={2}>
                {[user?.email, profile?.city].filter(Boolean).join(", ")}
              </AppText>
            </View>
          </Pressable>

          <View style={[commonStyles.spread, styles.points]}>
            <AppText variant="number" color={colors.white}>
              {formatNumber(totals.points)}
              <AppText variant="h3" color={colors.white}>
                {" "}
                poin
              </AppText>
            </AppText>
            <AppText variant="small" color={colors.onTeal} style={styles.next}>
              {next
                ? `${formatNumber(next.minPoints - totals.points)} poin lagi\nmenjadi ${next.name}`
                : "Kamu sudah di\nlevel tertinggi"}
            </AppText>
          </View>
          <LevelRow points={totals.points} />
        </View>
      }
    >
      {profileError ? (
        <ErrorMessage message={profileError} onRetry={() => void reloadProfile()} />
      ) : null}

      <Card style={styles.menu}>
        <MenuItem
          icon="package"
          label="Pesanan saya"
          info={info?.ready ? `${info.ready} siap diambil` : undefined}
          onPress={() => router.push("/orders")}
        />
        <MenuItem icon="store" label="Toko saya" info={storeInfo} onPress={openStore} />
        <MenuItem
          last
          icon="heart"
          label="Favorit saya"
          info={favoriteIds.length > 0 ? String(favoriteIds.length) : undefined}
          onPress={() => router.push("/favorites")}
        />
      </Card>

      <Card style={styles.menu}>
        <MenuItem icon="user" label="Ubah profil" onPress={() => router.push("/edit-profile")} />
        <MenuItem
          icon="bell"
          label="Pengingat setor"
          info={info?.reminder ? formatClock(info.reminder.hour, info.reminder.minute) : "Mati"}
          onPress={() => router.push("/reminder")}
        />
        <MenuItem last icon="lock" label="Ganti kata sandi" onPress={() => router.push("/password")} />
      </Card>

      <Card style={styles.menu}>
        {isAdmin ? (
          <MenuItem
            icon="shield"
            label="Panel admin"
            info="Khusus admin"
            onPress={() => router.push("/admin")}
          />
        ) : null}
        <MenuItem last danger icon="log-out" label="Keluar" onPress={confirmSignOut} />
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { backgroundColor: colors.teal },
  name: { fontSize: 32 },
  points: { marginTop: 14 },
  next: { textAlign: "right" },
  menu: { paddingVertical: 4 },
});
