// Tab Beranda: ringkasan setoran, setoran yang menunggu, barang terbaru, dan berita.
import { MaterialArt } from "@/components/art/MaterialArt";
import { ErrorMessage } from "@/components/ErrorMessage";
import { HomeHero } from "@/components/home/HomeHero";
import { NewsSection } from "@/components/home/NewsSection";
import { Loading } from "@/components/Loading";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { AppText } from "@/components/ui/AppText";
import { Screen } from "@/components/ui/Screen";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { useLoad } from "@/hooks/useLoad";
import { fetchListings } from "@/services/listingService";
import { fetchNews } from "@/services/newsService";
import { commonStyles } from "@/styles/common";
import { formatKg } from "@/utils/format";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { Pressable, StyleSheet, View } from "react-native";

const loadListings = () => fetchListings();

export default function HomeScreen() {
  const router = useRouter();
  const home = useHomeData();
  const listings = useLoad(loadListings);
  const news = useLoad(fetchNews);

  const waiting = home.deposits.filter((d) => d.status === "menunggu");
  const newest = (listings.data ?? [])
    .filter((l) => l.status === "tersedia" && l.stores.is_open)
    .slice(0, 2);

  async function refreshAll() {
    await Promise.all([home.refresh(), listings.reload(), news.reload()]);
  }

  return (
    <Screen
      topColor={colors.teal}
      hero={<HomeHero />}
      refreshing={home.refreshing}
      onRefresh={() => void refreshAll()}
      contentStyle={styles.content}
    >
      {home.error ? <ErrorMessage message={home.error} onRetry={() => void home.retry()} /> : null}

      {waiting.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Lihat setoran yang menunggu"
          style={[commonStyles.yellowCard, commonStyles.row, styles.waiting]}
          onPress={() => router.replace("/deposits")}
        >
          <MaterialArt name={waiting[0].category_name} size={54} />
          <View style={commonStyles.flex}>
            <AppText variant="strong">
              {waiting[0].category_name} {formatKg(waiting[0].weight_kg)}
            </AppText>
            <AppText variant="small" color={colors.yellowText}>
              Menunggu ditimbang
              {waiting.length > 1 ? `, dan ${waiting.length - 1} setoran lain` : ""}
            </AppText>
          </View>
          <Feather name="chevron-right" size={22} color={colors.yellowText} />
        </Pressable>
      ) : null}

      <View>
        <View style={commonStyles.spread}>
          <AppText variant="h2">Lahir kembali</AppText>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Lihat semua barang"
            style={commonStyles.link}
            onPress={() => router.replace("/marketplace")}
          >
            <AppText variant="label" color={colors.green} style={styles.underline}>
              Lihat semua
            </AppText>
          </Pressable>
        </View>
        {listings.loading ? (
          <Loading message="Memuat barang..." />
        ) : listings.error ? (
          <ErrorMessage message={listings.error} onRetry={() => void listings.retry()} />
        ) : newest.length === 0 ? (
          <AppText color={colors.muted}>
            Belum ada barang yang dijual. Buka tokomu dari menu Akun dan jadilah yang pertama.
          </AppText>
        ) : (
          <ProductGrid
            listings={newest}
            getCaption={(l) => [l.condition, l.stores.city].filter(Boolean).join(", ")}
          />
        )}
      </View>

      <NewsSection news={news} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { gap: 26, paddingTop: 24 },
  waiting: { paddingVertical: 12 },
  underline: { textDecorationLine: "underline" },
});
