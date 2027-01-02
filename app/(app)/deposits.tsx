// Tab Setoran: ringkasan, catat setoran, dan riwayat.
import { DepositsSection } from "@/components/home/data-sections";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { commonStyles } from "@/styles/common";
import { depositStyles } from "@/styles/deposits";
import { formatKg, formatNumber } from "@/utils/format";
import { RefreshControl, ScrollView, Text, View } from "react-native";

export default function DepositsScreen() {
  const { totals, refreshing, refresh } = useHomeData();

  // Array of object, ditampilkan dengan map() di bawah.
  const summary = [
    { label: "Total berat", value: formatKg(totals.kg) },
    { label: "Poin", value: formatNumber(totals.points) },
    { label: "Nilai", value: `Rp ${formatNumber(totals.amount)}` },
  ];

  return (
    <ScrollView
      style={commonStyles.screen}
      contentContainerStyle={commonStyles.content}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={() => void refresh()}
          tintColor={colors.forest}
        />
      }
    >
      <View style={depositStyles.summaryRow}>
        {summary.map((item) => (
          <View key={item.label} style={depositStyles.summaryBox}>
            <Text style={depositStyles.summaryValue} numberOfLines={1} adjustsFontSizeToFit>
              {item.value}
            </Text>
            <Text style={depositStyles.summaryLabel}>{item.label}</Text>
          </View>
        ))}
      </View>
      <DepositsSection />
    </ScrollView>
  );
}
