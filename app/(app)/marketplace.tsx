// Muhammad Iqbal Habibi 202410370110231

import { Basket } from "@/components/art/Goods";
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ProductCard } from "@/components/shop/ProductCard";
import { AppText } from "@/components/ui/AppText";
import { ChipRow } from "@/components/ui/Chip";
import { EmptyState } from "@/components/ui/EmptyState";
import { CartButton } from "@/components/ui/RoundButton";
import { Screen } from "@/components/ui/Screen";
import { colors } from "@/constants/colors";
import { LISTING_CATEGORIES } from "@/constants/listing";
import { useShop } from "@/context/ShopContext";
import { useLoad } from "@/hooks/useLoad";
import { fetchListings } from "@/services/listingService";
import { commonStyles } from "@/styles/common";
import { marketplaceStyles as styles } from "@/styles/marketplace";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import {
  FlatList,
  Pressable,
  RefreshControl,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";

const FILTERS = ["Semua", ...LISTING_CATEGORIES, "Favorit"];

const loadListings = () => fetchListings();

export default function MarketplaceScreen() {
  const router = useRouter();
  const { width } = useWindowDimensions();
  const columns = width >= 700 ? 3 : 2; // jumlah kolom menyesuaikan lebar layar
  const { myStore, favoriteIds, loading: shopLoading, reload: reloadShop } = useShop();
  const { data, loading, error, refreshing, refresh, retry } = useLoad(loadListings);

  const [query, setQuery] = useState<string>("");
  const [keyword, setKeyword] = useState<string>("");
  const [category, setCategory] = useState<string>("Semua");
  const [cheapest, setCheapest] = useState<boolean>(false); // false = terbaru

  // Dijalankan setiap kali query berubah: tunggu 300 ms setelah user berhenti
  // mengetik, baru simpan sebagai keyword (debounce)
  useEffect(() => {
    const timer = setTimeout(() => {
      setKeyword(query.trim().toLowerCase());
    }, 300);

    // Cleanup: batalkan timer lama kalau user masih mengetik
    return () => clearTimeout(timer);
  }, [query]);

  // Hasil dihitung ulang ketika data, kata kunci, kategori, favorit, atau urutan berubah.
  const results = useMemo(() => {
    const filtered = (data ?? []).filter(
      (item) =>
        (category === "Semua" ||
          (category === "Favorit" ? favoriteIds.includes(item.id) : item.category === category)) &&
        item.name.toLowerCase().includes(keyword),
    );
    // Dari Supabase sudah urut terbaru, jadi hanya urutan termurah yang perlu disusun.
    return cheapest ? filtered.sort((a, b) => a.price - b.price) : filtered;
  }, [data, keyword, category, favoriteIds, cheapest]);

  const header = (
    <View style={styles.header}>
      <View style={commonStyles.spread}>
        <AppText variant="h1" accessibilityRole="header">
          Marketplace
        </AppText>
        <CartButton />
      </View>

      <View style={styles.searchBox}>
        <Feather name="search" size={20} color={colors.muted} />
        <TextInput
          accessibilityLabel="Cari barang"
          placeholder="Cari barang"
          placeholderTextColor={colors.muted}
          value={query}
          onChangeText={setQuery}
          returnKeyType="search"
          style={styles.searchInput}
        />
      </View>

      <Pressable
        accessibilityRole="button"
        accessibilityLabel={myStore ? "Buka toko saya" : "Buka toko"}
        disabled={shopLoading}
        style={styles.banner}
        onPress={() => router.push(myStore ? "/my-store" : "/store-form")}
      >
        <View style={commonStyles.flex}>
          <AppText variant="h3" color={colors.teal}>
            {myStore ? "Kelola barang dan pesanan tokomu" : "Punya barang hasil daur ulang?"}
          </AppText>
          <AppText variant="strong" color={colors.teal}>
            {myStore ? "Buka toko saya" : "Buka toko"}{" "}
            <Feather name="chevron-right" size={15} color={colors.teal} />
          </AppText>
        </View>
        <Basket size={110} />
      </Pressable>

      <ChipRow options={FILTERS} value={category} onChange={setCategory} />

      <View style={commonStyles.spread}>
        <AppText variant="small" color={colors.muted}>
          {results.length} barang
        </AppText>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Ubah urutan"
          style={[commonStyles.link, commonStyles.row, styles.sort]}
          onPress={() => setCheapest((value) => !value)}
        >
          <Feather name="sliders" size={16} color={colors.teal} />
          <AppText variant="label" color={colors.teal}>
            {cheapest ? "Termurah" : "Terbaru"}
          </AppText>
        </Pressable>
      </View>
    </View>
  );

  return (
    <Screen scroll={false}>
      <FlatList
        key={columns}
        data={loading || error ? [] : results}
        numColumns={columns}
        keyExtractor={(item) => item.id}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={header}
        ListEmptyComponent={
          loading ? (
            <Loading message="Memuat barang..." />
          ) : error ? (
            <ErrorMessage message={error} onRetry={() => void retry()} />
          ) : category === "Semua" && !keyword ? (
            <EmptyState
              icon="shopping-bag"
              title="Belum ada barang"
              message="Jadilah yang pertama menjual barang hasil daur ulang."
              actionLabel={myStore ? "Tambah barang" : "Buka toko"}
              onAction={() => router.push(myStore ? "/sell" : "/store-form")}
            />
          ) : (
            <EmptyState
              icon="search"
              title="Tidak ada yang cocok"
              message="Coba kata lain atau pilih kategori Semua."
              actionLabel="Tampilkan semua"
              onAction={() => {
                setQuery("");
                setCategory("Semua");
              }}
            />
          )
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => void Promise.all([refresh(), reloadShop()])}
            tintColor={colors.teal}
          />
        }
        renderItem={({ item }) => (
          <ProductCard
            listing={item}
            caption={[item.condition, item.stores.city].filter(Boolean).join(", ")}
          />
        )}
      />
    </Screen>
  );
}
