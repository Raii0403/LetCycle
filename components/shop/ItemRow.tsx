import { ListingPhoto } from "@/components/shop/ListingPhoto";
import { AppText } from "@/components/ui/AppText";
import { colors } from "@/constants/colors";
import { commonStyles } from "@/styles/common";
import { formatRupiah } from "@/utils/format";
import type { ReactNode } from "react";
import { View } from "react-native";

// Satu baris barang: foto kecil, nama, keterangan, harga. Dipakai di keranjang, checkout, dan pesanan.
export function ItemRow({
  name,
  price,
  imagePath,
  caption,
  right,
}: {
  name: string;
  price: number;
  imagePath: string | null;
  caption?: string;
  right?: ReactNode;
}) {
  return (
    <View style={commonStyles.row}>
      <ListingPhoto path={imagePath} name={name} />
      <View style={commonStyles.flex}>
        <AppText numberOfLines={2}>{name}</AppText>
        {caption ? (
          <AppText variant="small" color={colors.muted}>
            {caption}
          </AppText>
        ) : null}
        <AppText variant="strong">{formatRupiah(price)}</AppText>
      </View>
      {right}
    </View>
  );
}
