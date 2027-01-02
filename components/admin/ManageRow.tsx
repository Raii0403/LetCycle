import { AppText } from "@/components/ui/AppText";
import { Card } from "@/components/ui/Card";
import { RoundButton } from "@/components/ui/RoundButton";
import { colors } from "@/constants/colors";
import { useHomeData } from "@/context/HomeDataContext";
import { commonStyles } from "@/styles/common";
import { confirmAction, showMessage } from "@/utils/confirm";
import { getMessage } from "@/utils/errors";
import type { ReactNode } from "react";
import { View } from "react-native";

// Satu baris data admin dengan tombol ubah dan hapus.
export function ManageRow({
  title,
  lines,
  left,
  onEdit,
  onRemove,
}: {
  title: string;
  lines: string[];
  left?: ReactNode;
  onEdit: () => void;
  onRemove: () => Promise<void>;
}) {
  const { reload } = useHomeData();

  function confirmRemove() {
    confirmAction("Hapus data", `Hapus "${title}"?`, "Hapus", async () => {
      try {
        await onRemove();
      } catch (e) {
        showMessage("Gagal", getMessage(e));
      }
      await reload();
    });
  }

  return (
    <Card style={commonStyles.row}>
      {left}
      <View style={commonStyles.flex}>
        <AppText variant="strong">{title}</AppText>
        {lines.map((line) => (
          <AppText key={line} variant="small" color={colors.muted}>
            {line}
          </AppText>
        ))}
      </View>
      <RoundButton icon="edit-2" label={`Ubah ${title}`} size={44} background={colors.soft} onPress={onEdit} />
      <RoundButton
        icon="trash-2"
        label={`Hapus ${title}`}
        size={44}
        background={colors.dangerSoft}
        color={colors.danger}
        onPress={confirmRemove}
      />
    </Card>
  );
}
