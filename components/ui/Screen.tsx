import { colors } from "@/constants/colors";
import { StatusBar } from "expo-status-bar";
import type { ComponentRef, ReactNode, Ref } from "react";
import {
  KeyboardAvoidingView,
  RefreshControl,
  ScrollView,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Kerangka semua layar: warna di belakang jam HP, isi yang bisa digulir, dan bar tombol di bawah.
// KeyboardAvoidingView membuat isian dan bar bawah naik saat keyboard terbuka.
export function Screen({
  hero,
  footer,
  topColor = colors.background,
  scroll = true,
  scrollRef,
  refreshing = false,
  onRefresh,
  contentStyle,
  children,
}: {
  hero?: ReactNode; // bagian atas selebar layar
  footer?: ReactNode; // bar tombol yang tetap di bawah
  topColor?: string;
  scroll?: boolean; // false jika isinya sudah FlatList
  scrollRef?: Ref<ComponentRef<typeof ScrollView>>;
  refreshing?: boolean;
  onRefresh?: () => void;
  contentStyle?: StyleProp<ViewStyle>;
  children?: ReactNode;
}) {
  const insets = useSafeAreaInsets();
  const darkTop = topColor === colors.teal || topColor === colors.darkGreen;

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.screen}>
      <StatusBar style={darkTop ? "light" : "dark"} />
      <View style={{ height: insets.top, backgroundColor: topColor }} />
      {scroll ? (
        <ScrollView
          ref={scrollRef}
          style={styles.flex}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          refreshControl={
            onRefresh ? (
              <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.teal} />
            ) : undefined
          }
        >
          {hero}
          <View style={[styles.content, contentStyle]}>{children}</View>
        </ScrollView>
      ) : (
        children
      )}
      {footer ? (
        <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 16) }]}>
          <View style={styles.footerContent}>{footer}</View>
        </View>
      ) : null}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  content: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    gap: 18,
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 28,
  },
  footer: {
    paddingTop: 16,
    paddingHorizontal: 20,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    backgroundColor: colors.card,
  },
  footerContent: {
    width: "100%",
    maxWidth: 600,
    alignSelf: "center",
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
});
