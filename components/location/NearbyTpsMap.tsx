/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import type { NearbyMapProps } from "@/components/location/nearbyMapProps";
import { colors } from "@/constants/colors";
import { StyleSheet, Text, View } from "react-native";

// 1.2 EXPORT FUNCTION
// Versi web: react-native-maps tidak mendukung web.
export function NearbyTpsMap(_props: NearbyMapProps) {
  // 2.4 MAIN RENDER
  return (
    <View style={styles.box}>
      <Text style={styles.text}>Peta hanya tersedia di aplikasi Android/iOS. Pilih TPS dari daftar.</Text>
    </View>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  box: { height: 140, borderRadius: 16, padding: 16, justifyContent: "center", backgroundColor: colors.mint },
  text: { color: colors.muted, fontSize: 12, textAlign: "center" },
});
