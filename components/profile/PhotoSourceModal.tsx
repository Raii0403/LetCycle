/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.4 MAIN RENDER
 */

// 1.1 IMPORT SECTION
import { Button } from "@/components/ui/Button";
import { Sheet } from "@/components/ui/Sheet";
import { useRef } from "react";
import { Platform } from "react-native";

// 1.2 EXPORT FUNCTION
// Pilihan sumber foto: kamera atau galeri. Dipakai foto profil, foto barang, dan foto setoran.
export function PhotoSourceModal({
  visible,
  title,
  onClose,
  onTakePhoto,
  onPickFromGallery,
}: {
  visible: boolean;
  title: string;
  onClose: () => void;
  onTakePhoto: () => void;
  onPickFromGallery: () => void;
}) {
  // 2.1 STATE
  const pendingAction = useRef<(() => void) | null>(null);

  // 2.2 FUNCTION
  // iOS tidak bisa membuka kamera/galeri selagi Modal masih menutup, jadi tunggu onDismiss.
  function choose(action: () => void) {
    onClose();
    if (Platform.OS === "ios") pendingAction.current = action;
    else action();
  }

  function runPendingAction() {
    pendingAction.current?.();
    pendingAction.current = null;
  }

  // 2.4 MAIN RENDER
  return (
    <Sheet visible={visible} title={title} onClose={onClose} onDismiss={runPendingAction}>
      <Button icon="camera" label="Ambil foto" onPress={() => choose(onTakePhoto)} />
      <Button icon="image" label="Pilih dari galeri" onPress={() => choose(onPickFromGallery)} />
      <Button kind="outline" label="Batal" onPress={onClose} />
    </Sheet>
  );
}
