import { colors } from "@/constants/colors";
import { commonStyles } from "@/styles/common";
import type { Article } from "@/types/article";
import { Modal, Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Menampilkan isi artikel. Tertutup jika article bernilai null.
export function ArticleModal({ article, onClose }: { article: Article | null; onClose: () => void }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={article !== null} transparent animationType="slide" onRequestClose={onClose}>
      <View style={styles.backdrop}>
        <View style={[styles.sheet, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <ScrollView>
            <Text style={styles.meta}>
              {article?.category} · {article?.readTime}
            </Text>
            <Text style={styles.title}>{article?.title}</Text>
            <Text style={styles.body}>{article?.body}</Text>
          </ScrollView>
          <Pressable accessibilityRole="button" style={commonStyles.button} onPress={onClose}>
            <Text style={commonStyles.buttonText}>Tutup</Text>
          </Pressable>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: { flex: 1, justifyContent: "flex-end", backgroundColor: "rgba(0,0,0,0.4)" },
  sheet: {
    width: "100%",
    maxWidth: 640,
    maxHeight: "85%",
    alignSelf: "center",
    gap: 16,
    padding: 20,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    backgroundColor: colors.white,
  },
  meta: { color: colors.green, fontSize: 12, fontWeight: "700" },
  title: { marginVertical: 8, color: colors.ink, fontSize: 18, fontWeight: "800" },
  body: { color: colors.ink, fontSize: 14, lineHeight: 22 },
});
