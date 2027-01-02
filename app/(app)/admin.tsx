// Panel Admin: kelola kategori, tempat pengumpulan, dan lihat semua setoran.
import { AllDepositsSection } from "@/components/admin/AllDepositsSection";
import { CategoriesSection, CollectionPointsCard } from "@/components/home/data-sections";
import { Loading } from "@/components/Loading";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useHomeData } from "@/context/HomeDataContext";
import { adminStyles } from "@/styles/admin";
import { commonStyles } from "@/styles/common";
import { Redirect } from "expo-router";
import { RefreshControl, ScrollView, Text, View } from "react-native";

export default function AdminScreen() {
  const { user, isAdmin, profileLoading } = useAuth();
  const { refreshing, refresh } = useHomeData();

  if (!user) return null; // guard di _layout yang membuka layar login
  if (profileLoading) return <Loading message="Memeriksa role..." />;
  // Bukan admin: kembali ke Beranda. Datanya sendiri tetap dijaga RLS di Supabase.
  if (!isAdmin) return <Redirect href="/" />;

  return (
    <ScrollView
      style={commonStyles.screen}
      contentContainerStyle={commonStyles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => void refresh()}
          tintColor={colors.forest}
        />
      }
    >
      <View style={adminStyles.intro}>
        <Text style={adminStyles.introTitle}>Kelola LetCycle</Text>
        <Text style={adminStyles.introText}>
          Perubahan kategori dan tempat pengumpulan langsung berlaku untuk semua pengguna.
        </Text>
      </View>
      <CategoriesSection editable />
      <CollectionPointsCard />
      <AllDepositsSection />
    </ScrollView>
  );
}
