// Dynamic route: /product/<id>. Dibuka dari Marketplace dengan router.push().
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { formatRupiah, type Product } from "@/data/marketplace";
import { categoryLabels, getProductById } from "@/services/productService";
import { commonStyles } from "@/styles/common";
import { marketplaceStyles as styles } from "@/styles/marketplace";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, Text, View } from "react-native";

export default function ProductDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>(); // diambil dari nama file [id].tsx
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0); // bertambah saat "Coba Lagi" ditekan

  useEffect(() => {
    let active = true; // cleanup: abaikan hasil jika layar sudah ditutup
    getProductById(id)
      .then((found) => {
        if (active) setProduct(found);
      })
      .catch((e: unknown) => {
        if (active) setError(e instanceof Error ? e.message : String(e));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, attempt]);

  function retry() {
    setLoading(true);
    setError(null);
    setAttempt((n) => n + 1);
  }

  // Halaman ini bisa dibuka langsung lewat tautan, jadi belum tentu ada layar sebelumnya.
  function goBack() {
    if (router.canGoBack()) router.back();
    else router.replace("/marketplace");
  }

  if (loading) return <Loading message="Memuat detail barang..." />;
  if (error) return <ErrorMessage message={error} onRetry={retry} />;

  const info = product
    ? [
        { label: "Kondisi", value: product.condition },
        { label: "Kategori", value: categoryLabels[product.category] ?? product.category },
        { label: "Penjual", value: product.sellerName },
        { label: "Kota", value: product.city },
      ]
    : [];

  return (
    <ScrollView style={commonStyles.screen} contentContainerStyle={commonStyles.content}>
      {product ? (
        <>
          <Image
            source={{ uri: product.thumbnail }}
            style={styles.detailImage}
            resizeMode="contain"
            accessibilityLabel={product.name}
          />
          <View style={commonStyles.card}>
            <Text style={styles.detailName}>{product.name}</Text>
            <Text style={styles.detailPrice}>{formatRupiah(product.price)}</Text>
            {info.map((row) => (
              <View key={row.label} style={styles.infoRow}>
                <Text style={styles.infoLabel}>{row.label}</Text>
                <Text style={styles.infoValue}>{row.value}</Text>
              </View>
            ))}
          </View>
        </>
      ) : (
        <Text style={commonStyles.empty}>Barang tidak ditemukan atau sudah dihapus.</Text>
      )}
      <Pressable accessibilityRole="button" style={commonStyles.button} onPress={goBack}>
        <Text style={commonStyles.buttonText}>Kembali</Text>
      </Pressable>
    </ScrollView>
  );
}
