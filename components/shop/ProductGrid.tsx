import { ProductCard } from "@/components/shop/ProductCard";
import type { Listing } from "@/types/shop";
import { StyleSheet, View } from "react-native";

// Barang dua kolom tanpa FlatList, untuk daftar pendek di dalam layar yang bisa digulir.
export function ProductGrid({
  listings,
  getCaption,
}: {
  listings: Listing[];
  getCaption: (listing: Listing) => string;
}) {
  const rows: Listing[][] = [];
  for (let i = 0; i < listings.length; i += 2) rows.push(listings.slice(i, i + 2));
  return (
    <View style={styles.grid}>
      {rows.map((row) => (
        <View key={row[0].id} style={styles.row}>
          {row.map((listing) => (
            <ProductCard key={listing.id} listing={listing} caption={getCaption(listing)} />
          ))}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { gap: 20 },
  row: { flexDirection: "row", gap: 12 },
});
