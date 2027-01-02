import { Alert, Platform } from "react-native";

// Dialog konfirmasi. Alert tidak tampil di web, jadi web memakai window.confirm.
export function confirmAction(
  title: string,
  message: string,
  confirmLabel: string,
  onConfirm: () => void,
) {
  if (Platform.OS === "web") {
    if (window.confirm(message)) onConfirm();
    return;
  }
  Alert.alert(title, message, [
    { text: "Batal", style: "cancel" },
    { text: confirmLabel, style: "destructive", onPress: onConfirm },
  ]);
}

// Pemberitahuan singkat, misalnya saat sebuah aksi gagal.
export function showMessage(title: string, message: string) {
  if (Platform.OS === "web") window.alert(`${title}\n${message}`);
  else Alert.alert(title, message);
}
