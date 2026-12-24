import { BottomNav } from "@/components/home/bottom-nav";
import { colors } from "@/constants/colors";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { ProfilePhotoProvider } from "@/context/ProfilePhotoContext";
import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldPlaySound: true,
    shouldSetBadge: false,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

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
          <Stack.Screen name="(app)/local" options={{ title: "Pengingat LetCycle" }} />
          <Stack.Screen name="(app)/push" options={{ title: "Token Push" }} />
          <Stack.Screen name="(app)/location" options={{ title: "Lokasi TPS" }} />
          <Stack.Screen
            name="camera"
            options={{ headerShown: false, presentation: "fullScreenModal", animation: "slide_from_bottom" }}
          />
          <Stack.Screen
            name="(app)/marketplace"
            options={{ title: "Marketplace" }}
          />
          <Stack.Screen name="(app)/account" options={{ title: "Akun Saya" }} />
          <Stack.Screen
            name="(app)/DataProduk"
            options={{ title: "Daftar Produk" }}
          />
          <Stack.Screen name="(app)/nota" options={{ title: "Catatan" }} />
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
        <View style={{ flex: 1, backgroundColor: colors.forest }}>
          <StatusBar style="light" />
          <RootNavigator />
        </View>
      </ProfilePhotoProvider>
    </AuthProvider>
  );
}
