import { BottomNav } from "@/components/home/bottom-nav";
import { colors } from "@/constants/colors";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { HomeDataProvider } from "@/context/HomeDataContext";
import { ProfilePhotoProvider } from "@/context/ProfilePhotoContext";
import { useNotificationObserver } from "@/hooks/useNotificationObserver";
import "@/lib/notificationService"; // pasang handler notifikasi sekali di awal
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";

// Route guard: harus di komponen anak agar bisa memakai useAuth().
function RootNavigator() {
  const { user, isLoading } = useAuth();
  const segments = useSegments();
  const router = useRouter();

  const inAuthGroup = segments[0] === "(auth)";
  const inCamera = segments[0] === "camera"; // layar kamera tampil penuh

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
      <View
        style={{
          flex: 1,
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: colors.paleMint,
        }}
      >
        <ActivityIndicator size="large" color={colors.forest} />
      </View>
    );
  }

  return (
    <>
      <View style={{ flex: 1 }}>
        <Stack
          screenOptions={{
            headerStyle: { backgroundColor: colors.forest },
            headerTintColor: colors.white,
            // Tanpa animasi dorong agar terasa seperti pindah tab.
            animation: "none",
          }}
        >
          <Stack.Screen name="(auth)" options={{ headerShown: false }} />
          <Stack.Screen name="(app)/index" options={{ headerShown: false }} />
          <Stack.Screen
            name="(app)/location"
            options={{ title: "Lokasi TPS" }}
          />
          <Stack.Screen
            name="camera"
            options={{
              headerShown: false,
              presentation: "fullScreenModal",
              animation: "slide_from_bottom",
            }}
          />
          <Stack.Screen
            name="(app)/marketplace"
            options={{ title: "Marketplace" }}
          />
          <Stack.Screen
            name="(app)/product/[id]"
            options={{ title: "Detail Barang" }}
          />
          <Stack.Screen name="(app)/deposits" options={{ title: "Setoran" }} />
          <Stack.Screen name="(app)/account" options={{ title: "Akun Saya" }} />
          <Stack.Screen name="(app)/admin" options={{ title: "Panel Admin" }} />
          <Stack.Screen
            name="(app)/local"
            options={{ title: "Notifikasi Lokal" }}
          />
          <Stack.Screen
            name="(app)/push"
            options={{ title: "Push Notification" }}
          />
        </Stack>
      </View>
      {user && !inAuthGroup && !inCamera ? <BottomNav /> : null}
    </>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <ProfilePhotoProvider>
        {/* Satu sumber data untuk Beranda, Setoran, Lokasi, dan Admin. */}
        <HomeDataProvider>
          <View style={{ flex: 1, backgroundColor: colors.forest }}>
            <StatusBar style="light" />
            <RootNavigator />
          </View>
        </HomeDataProvider>
      </ProfilePhotoProvider>
    </AuthProvider>
  );
}
