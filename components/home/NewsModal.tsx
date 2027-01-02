import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { colors } from "@/constants/colors";
import { getNewsPhotoUrl } from "@/services/photoService";
import type { News } from "@/types/news";
import { formatDate } from "@/utils/format";
import { Image, StyleSheet } from "react-native";

// Isi lengkap satu berita.
export function NewsModal({ news, onClose }: { news: News | null; onClose: () => void }) {
  return (
    <Sheet visible={news !== null} title={news?.title ?? ""} onClose={onClose}>
      {news ? (
        <>
          <AppText variant="small" color={colors.muted}>
            {formatDate(news.created_at)}
          </AppText>
          {news.image_path ? (
            <Image
              source={{ uri: getNewsPhotoUrl(news.image_path) }}
              accessibilityLabel={`Foto ${news.title}`}
              style={styles.image}
            />
          ) : null}
          <AppText>{news.body}</AppText>
          <Button kind="outline" label="Tutup" onPress={onClose} />
        </>
      ) : null}
    </Sheet>
  );
}

const styles = StyleSheet.create({
  image: { width: "100%", height: 200, borderRadius: 18, backgroundColor: colors.soft },
});
