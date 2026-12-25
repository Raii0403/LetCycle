import {
  CategoriesSection,
  CollectionPointsCard,
  DepositsSection,
} from "@/components/home/data-sections";
import { HomeHeader, ImpactCard } from "@/components/home/home-header";
import { NewsSection, TipCard } from "@/components/home/home-sections";
import { LocationCard } from "@/components/location/LocationCard";
import { colors } from "@/constants/colors";
import { HomeDataProvider, useHomeData } from "@/context/HomeDataContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

function HomeContent() {
  const { refreshing, refresh } = useHomeData();
  const router = useRouter();
  const [selectedFilter, setSelectedFilter] = useState<string>("Semua");

  return (
    <SafeAreaView edges={["top"]} style={styles.safeArea}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => void refresh()}
            tintColor={colors.forest}
          />
        }
      >
        <HomeHeader />
        <View style={styles.content}>
          <ImpactCard />
          <LocationCard />
          <DepositsSection />
          <CollectionPointsCard />
          <CategoriesSection />
          <NewsSection
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
          />
          <TipCard />
          <Pressable
            onPress={() => router.push("/nota")}
            style={{
              padding: 14,
              borderRadius: 12,
              backgroundColor: colors.forest,
              alignItems: "center",
            }}
          >
            <Text style={{ color: colors.white, fontWeight: "800" }}>
              Buka Catatan
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/local")}
            style={{
              padding: 14,
              borderRadius: 12,
              backgroundColor: colors.green,
              alignItems: "center",
            }}
          >
            <Text style={{ color: colors.white, fontWeight: "800" }}>
              Pengingat Daur Ulang
            </Text>
          </Pressable>
          <Pressable
            onPress={() => router.push("/push")}
            style={{
              padding: 14,
              borderRadius: 12,
              backgroundColor: colors.deepForest,
              alignItems: "center",
            }}
          >
            <Text style={{ color: colors.white, fontWeight: "800" }}>
              Daftar Token Push
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function HomeScreen() {
  return (
    <HomeDataProvider>
      <HomeContent />
    </HomeDataProvider>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.forest,
  },
  scroll: {
    flex: 1,
    backgroundColor: colors.paleMint,
  },
  scrollContent: {
    paddingBottom: 18,
  },
  content: {
    width: "100%",
    maxWidth: 760,
    alignSelf: "center",
    gap: 14,
    paddingHorizontal: 16,
    paddingTop: 14,
  },
});

// tambahkan 1 tombol
// tambahkan 2 data sesuai project masing"
// tmbahkan penggunaan inline style pada komponen yg baru di buat
