import { CategoriesSection, RecentDeposits } from "@/components/home/data-sections";
import { HomeHeader, ImpactCard } from "@/components/home/home-header";
import { NewsSection, TipCard } from "@/components/home/home-sections";
import { LocationCard } from "@/components/location/LocationCard";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { useState } from "react";
import { RefreshControl, ScrollView, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function HomeScreen() {
  const { refreshing, refresh } = useHomeData();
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
          <RecentDeposits />
          <CategoriesSection />
          <NewsSection
            selectedFilter={selectedFilter}
            onSelectFilter={setSelectedFilter}
          />
          <TipCard />
        </View>
      </ScrollView>
    </SafeAreaView>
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
