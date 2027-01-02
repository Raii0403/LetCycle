/*
 * TABLE OF CONTENTS
 * 1.1 IMPORT SECTION
 * 1.2 EXPORT DEFAULT FUNCTION
 *     2.1 STATE
 *     2.2 FUNCTION
 *     2.3 CONDITIONAL RENDERING
 *     2.4 MAIN RENDER
 * 1.3 STYLESHEET SECTION
 */

// 1.1 IMPORT SECTION
import { ErrorMessage } from "@/components/ErrorMessage";
import { Loading } from "@/components/Loading";
import { LocationStatusView } from "@/components/location/LocationStatusView";
import type { NearbyMapHandle } from "@/components/location/nearbyMapProps";
import { NearbyTpsMap } from "@/components/location/NearbyTpsMap";
import { AppText } from "@/components/ui/AppText";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Screen } from "@/components/ui/Screen";
import { colors } from "@/constants/colors";
import { useAuth } from "@/context/AuthContext";
import { useHomeData } from "@/context/HomeDataContext";
import { useNearestPoints } from "@/hooks/useNearestPoints";
import { useUserLocation } from "@/hooks/useUserLocation";
import { locationService } from "@/services/LocationService";
import { commonStyles } from "@/styles/common";
import type { RankedPoint } from "@/types/location";
import { showMessage } from "@/utils/confirm";
import { formatDistance } from "@/utils/distance";
import { getMessage } from "@/utils/errors";
import { Feather } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { useRef, useState, type ComponentRef } from "react";
import { Pressable, StyleSheet, View, type ScrollView } from "react-native";

// 1.2 EXPORT DEFAULT FUNCTION
export default function LocationScreen() {
  // 2.1 STATE
  const router = useRouter();
  const { isAdmin } = useAuth();
  const { coordinate, placeName, status, canAskAgain, error, refresh } = useUserLocation();
  const points = useNearestPoints(coordinate);
  const homeData = useHomeData();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const mapRef = useRef<NearbyMapHandle>(null);
  const scrollRef = useRef<ComponentRef<typeof ScrollView>>(null);

  // 2.2 FUNCTION
  function selectPoint(id: string) {
    const point = points.find((item) => item.id === id);
    if (!point) return;
    setSelectedId(id);
    mapRef.current?.focusOn(point);
    scrollRef.current?.scrollTo({ y: 0, animated: true }); // peta ada di paling atas
  }

  function goToMyLocation() {
    setSelectedId(null); // kembali menampilkan tempat terdekat
    if (coordinate) mapRef.current?.focusOn(coordinate);
    void refresh();
  }

  async function openMaps(point: RankedPoint) {
    try {
      await locationService.openRoute(point, coordinate);
    } catch (openError) {
      showMessage("Peta", getMessage(openError));
    }
  }

  // 2.3 CONDITIONAL RENDERING
  // Kartu utama: tempat yang dipilih, atau yang paling atas (terdekat).
  const current = points.find((point) => point.id === selectedId) ?? points[0];
  const others = points.filter((point) => point.id !== current?.id);

  // 2.4 MAIN RENDER
  return (
    <Screen
      topColor="#DFE8D5"
      scrollRef={scrollRef}
      refreshing={homeData.refreshing}
      onRefresh={() => void homeData.refresh()}
      contentStyle={styles.content}
      hero={
        <View style={styles.hero}>
          <AppText variant="h1" color={colors.teal} style={styles.title}>
            Lokasi setor
          </AppText>
          <View style={styles.map}>
            <NearbyTpsMap
              ref={mapRef}
              points={points}
              userCoordinate={coordinate}
              nearestId={coordinate ? (points[0]?.id ?? null) : null}
              onSelect={selectPoint}
            />
          </View>
        </View>
      }
    >
      <Card style={styles.mainCard}>
        {homeData.loading ? (
          <Loading message="Memuat tempat setor..." />
        ) : homeData.error ? (
          <ErrorMessage message={homeData.error} onRetry={() => void homeData.retry()} />
        ) : !current ? (
          <EmptyState
            icon="map-pin"
            title="Belum ada tempat setor"
            message={
              isAdmin
                ? "Tambahkan tempat pertama supaya pengguna bisa memilihnya."
                : "Tempat setor akan muncul di sini setelah ditambahkan admin."
            }
            actionLabel={isAdmin ? "Tambah tempat" : undefined}
            onAction={() => router.push("/admin")}
          />
        ) : (
          <>
            <View style={commonStyles.spread}>
              <AppText variant="h2" style={commonStyles.flex}>
                {current.name}
              </AppText>
              {current.distanceKm !== null ? (
                <AppText variant="label" color={colors.green}>
                  {formatDistance(current.distanceKm)}
                </AppText>
              ) : null}
            </View>
            <AppText color={colors.muted}>{current.address}</AppText>
            {current.phone ? <AppText color={colors.muted}>{current.phone}</AppText> : null}
            <View style={styles.actions}>
              <Button
                label="Setor di sini"
                style={styles.action}
                onPress={() =>
                  router.push({ pathname: "/deposit-form", params: { place: current.name } })
                }
              />
              <Button
                kind="outline"
                label="Buka di Maps"
                style={styles.action}
                onPress={() => void openMaps(current)}
              />
            </View>
          </>
        )}
      </Card>

      <View style={commonStyles.column}>
        <Button
          kind="accent"
          icon="map-pin"
          label="Gunakan lokasi saya"
          loading={status === "loading"}
          onPress={goToMyLocation}
        />
        <LocationStatusView
          status={status}
          error={error}
          canAskAgain={canAskAgain}
          onRetry={() => void refresh()}
        />
        {coordinate ? (
          <AppText color={colors.muted}>
            Posisimu: {placeName ?? "nama tempat tidak tersedia"} ({coordinate.latitude.toFixed(4)},{" "}
            {coordinate.longitude.toFixed(4)}). Jarak dihitung garis lurus, bukan jarak jalan.
          </AppText>
        ) : (
          <AppText color={colors.muted}>
            Lokasimu dipakai untuk mengurutkan tempat dari yang terdekat.
          </AppText>
        )}
      </View>

      {others.length > 0 ? (
        <View style={commonStyles.column}>
          <AppText variant="h3">Tempat lain</AppText>
          {others.map((point) => (
            <Pressable
              key={point.id}
              accessibilityRole="button"
              accessibilityLabel={`Pilih ${point.name}`}
              onPress={() => selectPoint(point.id)}
            >
              <Card style={commonStyles.row}>
                <Feather name="map-pin" size={20} color={colors.teal} />
                <View style={commonStyles.flex}>
                  <AppText variant="strong">{point.name}</AppText>
                  <AppText variant="small" color={colors.muted}>
                    {point.address}
                  </AppText>
                </View>
                {point.distanceKm !== null ? (
                  <AppText variant="small" color={colors.green}>
                    {formatDistance(point.distanceKm)}
                  </AppText>
                ) : null}
              </Card>
            </Pressable>
          ))}
        </View>
      ) : null}
    </Screen>
  );
}

// 1.3 STYLESHEET SECTION
const styles = StyleSheet.create({
  hero: { backgroundColor: "#DFE8D5" },
  title: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 12 },
  map: { height: 310 },
  content: { paddingTop: 0 },
  mainCard: { marginTop: -40, gap: 4 }, // menimpa bagian bawah peta
  actions: { flexDirection: "row", gap: 10, marginTop: 12 },
  action: { flex: 1, paddingHorizontal: 8 },
});
