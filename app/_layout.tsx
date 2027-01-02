import { BottomNav } from "@/components/home/bottom-nav";
import { colors } from "@/constants/colors";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { HomeDataProvider } from "@/context/HomeDataContext";
import { ProfilePhotoProvider } from "@/context/ProfilePhotoContext";
import { ShopProvider } from "@/context/ShopContext";
import { useNotificationObserver } from "@/hooks/useNotificationObserver";
import "@/lib/notificationService"; // pasang handler notifikasi sekali di awal
import { BricolageGrotesque_700Bold } from "@expo-google-fonts/bricolage-grotesque/700Bold";
import { BricolageGrotesque_800ExtraBold } from "@expo-google-fonts/bricolage-grotesque/800ExtraBold";
import { Poppins_400Regular } from "@expo-google-fonts/poppins/400Regular";
import { Poppins_500Medium } from "@expo-google-fonts/poppins/500Medium";
import { Poppins_600SemiBold } from "@expo-google-fonts/poppins/600SemiBold";
import { useFonts } from "expo-font";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

// Splash ditahan sampai font siap, supaya teks tidak sempat tampil dengan font lain.
void SplashScreen.preventAutoHideAsync();

// Route guard: harus di komponen anak agar bisa memakai useAuth().
function RootNavigator() {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const inAuthGroup = segments[0] === "(auth)";

  useEffect(() => {
    if (isLoading) return;
    if (!user && !inAuthGroup) {
      router.replace("/(auth)/login");
    } else if (user && inAuthGroup) {
      router.replace("/");
    }
  }, [user, isLoading, inAuthGroup, router]);

  // Ketuk notifikasi -> buka layar sesuai data.screen.
  useNotificationObserver({ isLoggedIn: !!user, isLoading, inAuthGroup });

  // Jangan render Stack sebelum status sesi diketahui (cegah flicker).
  if (isLoading) {
    return (
      <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator size="large" color={colors.teal} />
      </View>
    );
  }

  return (
    <>
      <View style={{ flex: 1 }}>
        {/* Judul halaman digambar sendiri oleh tiap layar, jadi header bawaan disembunyikan. */}
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.background },
          }}
        >
          <Stack.Screen name="(auth)" options={{ animation: "none" }} />

          {/* Lima tab: tanpa animasi dorong agar terasa seperti pindah tab. */}
          <Stack.Screen name="(app)/index" options={{ title: "Beranda", animation: "none" }} />
          <Stack.Screen name="(app)/location" options={{ title: "Lokasi setor", animation: "none" }} />
          <Stack.Screen name="(app)/marketplace" options={{ title: "Marketplace", animation: "none" }} />
          <Stack.Screen name="(app)/deposits" options={{ title: "Setoran", animation: "none" }} />
          <Stack.Screen name="(app)/account" options={{ title: "Akun", animation: "none" }} />

          {/* Belanja */}
          <Stack.Screen name="(app)/product/[id]" options={{ title: "Detail barang" }} />
          <Stack.Screen name="(app)/store/[id]" options={{ title: "Toko" }} />
          <Stack.Screen name="(app)/favorites" options={{ title: "Favorit saya" }} />
          <Stack.Screen name="(app)/cart" options={{ title: "Keranjang" }} />
          <Stack.Screen name="(app)/checkout" options={{ title: "Checkout" }} />
          <Stack.Screen name="(app)/orders" options={{ title: "Pesanan saya" }} />
          <Stack.Screen name="(app)/order/[id]" options={{ title: "Detail pesanan" }} />

          {/* Berjualan */}
          <Stack.Screen name="(app)/my-store" options={{ title: "Toko saya" }} />
          <Stack.Screen name="(app)/store-form" options={{ title: "Atur toko" }} />
          <Stack.Screen name="(app)/sell" options={{ title: "Jual barang" }} />

          {/* Setoran, akun, dan admin */}
          <Stack.Screen name="(app)/deposit-form" options={{ title: "Catat setoran" }} />
          <Stack.Screen name="(app)/edit-profile" options={{ title: "Ubah profil" }} />
          <Stack.Screen name="(app)/reminder" options={{ title: "Pengingat setor" }} />
          <Stack.Screen name="(app)/password" options={{ title: "Ganti kata sandi" }} />
          <Stack.Screen name="(app)/admin" options={{ title: "Panel admin" }} />
          <Stack.Screen name="(app)/news-form" options={{ title: "Tulis berita" }} />
          <Stack.Screen name="(app)/local" options={{ title: "Notifikasi lokal" }} />
          <Stack.Screen name="(app)/push" options={{ title: "Token push" }} />
          <Stack.Screen
            name="camera"
            options={{ presentation: "fullScreenModal", animation: "slide_from_bottom" }}
          />
        </Stack>
      </View>
      {user ? <BottomNav /> : null}
    </>
  );
}

export default function RootLayout() {
  const [fontsLoaded, fontError] = useFonts({
    BricolageGrotesque_700Bold,
    BricolageGrotesque_800ExtraBold,
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
  });
  const ready = fontsLoaded || fontError !== null; // font gagal: tetap jalan dengan font bawaan

  useEffect(() => {
    if (ready) void SplashScreen.hideAsync();
  }, [ready]);

  if (!ready) return null;

  return (
    <AuthProvider>
      <ProfilePhotoProvider>
        {/* Data setoran dan data belanja dipakai bersama oleh banyak layar. */}
        <HomeDataProvider>
          <ShopProvider>
            <View style={{ flex: 1, backgroundColor: colors.background }}>
              <RootNavigator />
            </View>
          </ShopProvider>
        </HomeDataProvider>
      </ProfilePhotoProvider>
    </AuthProvider>
  );
}
