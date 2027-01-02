// Favorit saya: barang yang ditandai hati.
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { ProductGrid } from "@/components/shop/ProductGrid";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { ScreenHeader } from "@/components/ui/ScreenHeader";
import { useShop } from "@/context/ShopContext";
import { useLoad } from "@/hooks/useLoad";
import { fetchListings } from "@/services/listingService";
import { useRouter } from "expo-router";

const loadListings = () => fetchListings();

export default function FavoritesScreen() {
  const router = useRouter();
  const { favoriteIds } = useShop();
  const { data, loading, error, refreshing, refresh, retry } = useLoad(loadListings);
  const favorites = (data ?? []).filter((listing) => favoriteIds.includes(listing.id));

  return (
    <Screen refreshing={refreshing} onRefresh={() => void refresh()}>
      <ScreenHeader title="Favorit saya" fallback="/account" />
      {loading ? (
        <Loading message="Memuat favorit..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={() => void retry()} />
      ) : favorites.length === 0 ? (
        <EmptyState
          icon="heart"
          title="Belum ada favorit"
          message="Ketuk tanda hati pada barang untuk menyimpannya di sini."
          actionLabel="Lihat Marketplace"
          onAction={() => router.replace("/marketplace")}
        />
      ) : (
        <ProductGrid
          listings={favorites}
          getCaption={(l) => [l.condition, l.stores.city].filter(Boolean).join(", ")}
        />
      )}
    </Screen>
  );
}
