import { useAuth } from "@/context/AuthContext";
import { addCartItem, fetchCart, removeCartItem } from "@/services/cartService";
import { addFavorite, fetchFavoriteIds, removeFavorite } from "@/services/favoriteService";
import { fetchStoreByOwner } from "@/services/storeService";
import type { CartRow, Store } from "@/types/shop";
import { getMessage } from "@/utils/errors";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

// Data belanja milik akun yang login, dipakai bersama oleh banyak layar.
interface ShopData {
  myStore: Store | null; // null = belum membuka toko
  cart: CartRow[];
  favoriteIds: string[];
}

interface ShopContextType extends ShopData {
  loading: boolean;
  error: string | null;
  reload: () => Promise<void>;
  addToCart: (listingId: string) => Promise<void>;
  removeFromCart: (listingId: string) => Promise<void>;
  toggleFavorite: (listingId: string) => Promise<void>;
}

const EMPTY: ShopData = { myStore: null, cart: [], favoriteIds: [] };

const ShopContext = createContext<ShopContextType | undefined>(undefined);

// Mengambil ketiganya sekaligus dengan Promise.all.
async function readShop(userId: string): Promise<ShopData> {
  const [myStore, cart, favoriteIds] = await Promise.all([
    fetchStoreByOwner(userId),
    fetchCart(),
    fetchFavoriteIds(),
  ]);
  return { myStore, cart, favoriteIds };
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [data, setData] = useState<ShopData>(EMPTY);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Muat saat login. Cleanup mengosongkan data saat logout atau akun berganti.
  useEffect(() => {
    if (!userId) return;
    let active = true;
    readShop(userId)
      .then((next) => {
        if (active) setData(next);
      })
      .catch((e: unknown) => {
        if (active) setError(getMessage(e));
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
      setData(EMPTY);
      setError(null);
      setLoading(true);
    };
  }, [userId]);

  const reload = useCallback(async () => {
    if (!userId) return;
    try {
      setData(await readShop(userId));
      setError(null);
    } catch (e) {
      setError(getMessage(e));
    }
  }, [userId]);

  async function addToCart(listingId: string) {
    await addCartItem(listingId);
    await reload();
  }

  async function removeFromCart(listingId: string) {
    await removeCartItem(listingId);
    await reload();
  }

  // Tampilan diubah dulu supaya terasa cepat, lalu dikembalikan jika Supabase gagal.
  async function toggleFavorite(listingId: string) {
    const wasFavorite = data.favoriteIds.includes(listingId);
    const setFavorite = (favorite: boolean) =>
      setData((current) => {
        const others = current.favoriteIds.filter((id) => id !== listingId);
        return { ...current, favoriteIds: favorite ? [listingId, ...others] : others };
      });
    setFavorite(!wasFavorite);
    try {
      if (wasFavorite) await removeFavorite(listingId);
      else await addFavorite(listingId);
    } catch (e) {
      setFavorite(wasFavorite);
      throw e;
    }
  }

  return (
    <ShopContext.Provider
      value={{ ...data, loading, error, reload, addToCart, removeFromCart, toggleFavorite }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop(): ShopContextType {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error("useShop harus dipakai di dalam <ShopProvider>");
  return ctx;
}
