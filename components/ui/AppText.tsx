import { colors } from "@/constants/colors";
import { fonts } from "@/constants/fonts";
import { StyleSheet, Text, type TextProps } from "react-native";

type Variant = keyof typeof variants;

// Teks dengan font aplikasi. Contoh: <AppText variant="h1">Setoran</AppText>
export function AppText({
  variant = "body",
  color = colors.text,
  style,
  ...props
}: TextProps & { variant?: Variant; color?: string }) {
  return <Text maxFontSizeMultiplier={1.3} {...props} style={[variants[variant], { color }, style]} />;
}

const variants = StyleSheet.create({
  number: { fontFamily: fonts.display, fontSize: 42, lineHeight: 50 }, // angka besar
  h1: { fontFamily: fonts.title, fontSize: 34, lineHeight: 40 },
  h2: { fontFamily: fonts.title, fontSize: 24, lineHeight: 30 },
  h3: { fontFamily: fonts.title, fontSize: 20, lineHeight: 26 },
  body: { fontFamily: fonts.regular, fontSize: 15, lineHeight: 23 },
  strong: { fontFamily: fonts.bold, fontSize: 15, lineHeight: 22 },
  price: { fontFamily: fonts.bold, fontSize: 17, lineHeight: 24 },
  label: { fontFamily: fonts.medium, fontSize: 14, lineHeight: 20 },
  small: { fontFamily: fonts.regular, fontSize: 13, lineHeight: 19 },
  caption: { fontFamily: fonts.medium, fontSize: 12, lineHeight: 17 },
});
