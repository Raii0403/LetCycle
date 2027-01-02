import { ErrorMessage } from "@/components/ErrorMessage";
import { NewsModal } from "@/components/home/NewsModal";
import { Loading } from "@/components/Loading";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { colors } from "@/constants/colors";
import type { LoadState } from "@/hooks/useLoad";
import { commonStyles } from "@/styles/common";
import type { News } from "@/types/news";
import { formatDate } from "@/utils/format";
import { Feather } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, StyleSheet, View } from "react-native";

const FIRST = 3; // jumlah berita sebelum tombol "Lihat semua berita" ditekan

// Berita dari admin di Beranda. Ketuk kartunya untuk membaca lengkap.
export function NewsSection({ news }: { news: LoadState<News[]> }) {
  const [opened, setOpened] = useState<News | null>(null);
  const [showAll, setShowAll] = useState(false);
  const list = news.data ?? [];

  return (
    <View style={commonStyles.column}>
      <AppText variant="h2">Berita</AppText>
      {news.loading ? (
        <Loading message="Memuat berita..." />
      ) : news.error ? (
        <ErrorMessage message={news.error} onRetry={() => void news.retry()} />
      ) : list.length === 0 ? (
        <AppText color={colors.muted}>Belum ada berita dari admin.</AppText>
      ) : null}

      {(showAll ? list : list.slice(0, FIRST)).map((item) => (
        <Pressable
          key={item.id}
          accessibilityRole="button"
          accessibilityLabel={`Baca ${item.title}`}
          style={[commonStyles.softCard, commonStyles.spread]}
          onPress={() => setOpened(item)}
        >
          <View style={commonStyles.flex}>
            <AppText variant="h3">{item.title}</AppText>
            <AppText variant="small" color={colors.muted}>
              {formatDate(item.created_at)}
            </AppText>
          </View>
          <View style={styles.arrow}>
            <Feather name="arrow-up-right" size={20} color={colors.accent} />
          </View>
        </Pressable>
      ))}
      {!showAll && list.length > FIRST ? (
        <Button kind="outline" label="Lihat semua berita" onPress={() => setShowAll(true)} />
      ) : null}

      <NewsModal news={opened} onClose={() => setOpened(null)} />
    </View>
  );
}

const styles = StyleSheet.create({
  arrow: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.teal,
  },
});
