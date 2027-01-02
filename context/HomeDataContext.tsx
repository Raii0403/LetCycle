import { useAuth } from "@/context/AuthContext";
import { collectionPointService } from "@/services/collectionPointService";
import { depositService } from "@/services/depositService";
import { wasteCategoryService } from "@/services/wasteCategoryService";
import type {
  CollectionPointRow,
  DepositRow,
  WasteCategoryRow,
} from "@/types/home";
import { getMessage } from "@/utils/errors";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface HomeDataContextType {
  points: CollectionPointRow[];
  categories: WasteCategoryRow[];
  deposits: DepositRow[]; // setoran milik pengguna yang login
  allDeposits: DepositRow[]; // semua setoran yang boleh dibaca (admin: semua pengguna)
  loading: boolean; // muat pertama kali
  refreshing: boolean; // pull-to-refresh
  error: string | null;
  reload: () => Promise<void>; // muat ulang diam-diam (setelah tambah/ubah/hapus)
  refresh: () => Promise<void>; // dipakai RefreshControl
  retry: () => Promise<void>; // tombol "Coba lagi"
  totals: { kg: number; amount: number; points: number }; // hanya dari setoran yang selesai
}

const HomeDataContext = createContext<HomeDataContextType | undefined>(undefined);

// Dipasang satu kali di _layout, jadi Beranda, Setoran, Lokasi, dan Admin berbagi data yang sama.
export function HomeDataProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const activeUserId = useRef<string | null>(null); // akun yang datanya sedang dipakai

  const [points, setPoints] = useState<CollectionPointRow[]>([]);
  const [categories, setCategories] = useState<WasteCategoryRow[]>([]);
  const [allDeposits, setAllDeposits] = useState<DepositRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    try {
      const [p, c, d] = await Promise.all([
        collectionPointService.getAll(),
        wasteCategoryService.getAll(),
        depositService.getAll(),
      ]);
      if (activeUserId.current !== userId) return; // akun sudah berganti, abaikan hasil lama
      setPoints(p);
      setCategories(c);
      setAllDeposits(d);
      setError(null);
    } catch (e) {
      if (activeUserId.current !== userId) return;
      setError(getMessage(e));
    }
    setLoading(false);
  }, [userId]);

  // Muat data saat login. Cleanup mengosongkan data saat logout atau akun berganti.
  useEffect(() => {
    if (!userId) return;
    activeUserId.current = userId;
    void fetchAll();
    return () => {
      activeUserId.current = null;
      setPoints([]);
      setCategories([]);
      setAllDeposits([]);
      setError(null);
      setLoading(true);
    };
  }, [userId, fetchAll]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await fetchAll();
    setRefreshing(false);
  }, [fetchAll]);

  const retry = useCallback(async () => {
    setLoading(true);
    await fetchAll();
  }, [fetchAll]);

  // Admin menerima setoran semua pengguna, jadi milik sendiri disaring di sini.
  const deposits = useMemo(
    () => allDeposits.filter((d) => d.user_id === userId),
    [allDeposits, userId],
  );

  // Setoran yang masih menunggu atau ditolak belum dihitung.
  const totals = useMemo(() => {
    const done = deposits.filter((d) => d.status === "selesai");
    return {
      kg: done.reduce((sum, d) => sum + Number(d.weight_kg), 0),
      amount: done.reduce((sum, d) => sum + d.amount, 0),
      points: done.reduce((sum, d) => sum + d.points, 0),
    };
  }, [deposits]);

  return (
    <HomeDataContext.Provider
      value={{
        points,
        categories,
        deposits,
        allDeposits,
        loading,
        refreshing,
        error,
        reload: fetchAll,
        refresh,
        retry,
        totals,
      }}
    >
      {children}
    </HomeDataContext.Provider>
  );
}

export function useHomeData(): HomeDataContextType {
  const ctx = useContext(HomeDataContext);
  if (!ctx) throw new Error("useHomeData harus dipakai di dalam <HomeDataProvider>");
  return ctx;
}
