import { useAuth } from "@/context/AuthContext";
import { getMessage } from "@/utils/errors";
import { useFocusEffect } from "expo-router";
import { useCallback, useState } from "react";

// Memuat data untuk satu layar, lengkap dengan state memuat, gagal, dan tarik untuk menyegarkan.
// Data dimuat ulang setiap layar dibuka kembali, jadi status pesanan selalu terbaru.
// `load` harus stabil: fungsi dari service atau hasil useCallback.
export type LoadState<T> = ReturnType<typeof useLoad<T>>;

export function useLoad<T>(load: () => Promise<T>) {
  const userId = useAuth().user?.id;
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      if (!userId) return; // belum masuk: RLS pasti menolak, jadi tidak perlu meminta data
      let active = true; // cleanup: abaikan hasil jika layar sudah ditinggalkan
      load()
        .then((result) => {
          if (!active) return;
          setData(result);
          setError(null);
        })
        .catch((e: unknown) => {
          if (active) setError(getMessage(e));
        })
        .finally(() => {
          if (active) setLoading(false);
        });
      return () => {
        active = false;
      };
    }, [load, userId]),
  );

  // Muat ulang diam-diam, dipakai setelah data diubah.
  const reload = useCallback(async () => {
    try {
      setData(await load());
      setError(null);
    } catch (e) {
      setError(getMessage(e));
    }
  }, [load]);

  // Tarik ke bawah untuk menyegarkan.
  async function refresh() {
    setRefreshing(true);
    await reload();
    setRefreshing(false);
  }

  // Tombol "Coba lagi".
  async function retry() {
    setLoading(true);
    await reload();
    setLoading(false);
  }

  return { data, loading, refreshing, error, reload, refresh, retry };
}
