import Constants, { ExecutionEnvironment } from "expo-constants";
import { Platform } from "react-native";

// APK Android tanpa API key Google Maps akan crash saat MapView tampil.
// Expo Go membawa key sendiri, iOS memakai Apple Maps.
export const canShowNativeMap =
  Platform.OS !== "android" ||
  Constants.executionEnvironment === ExecutionEnvironment.StoreClient ||
  Constants.expoConfig?.extra?.hasGoogleMapsKey === true;
