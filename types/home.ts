// Baris tabel public.waste_categories.
export interface WasteCategoryRow {
  id: string;
  name: string;
  price_per_kg: number;
}
export type WasteCategoryInput = Pick<WasteCategoryRow, "name" | "price_per_kg">;

// Baris tabel public.collection_points.
export interface CollectionPointRow {
  id: string;
  name: string;
  address: string;
  phone: string | null;
  latitude: number;
  longitude: number;
}
export type CollectionPointInput = Omit<CollectionPointRow, "id">;

export type DepositStatus = "menunggu" | "selesai" | "ditolak";

// Baris tabel public.deposits (setoran sampah).
export interface DepositRow {
  id: string;
  user_id: string;
  created_at: string;
  category_id: string | null;
  category_name: string;
  weight_kg: number;
  bottle_count: number;
  amount: number; // dihitung database dari harga kategori x berat
  points: number; // dihitung database: 10 poin per kg
  status: DepositStatus;
  place_name: string;
  photo_path: string | null;
  note: string;
  admin_note: string | null;
}
// Yang boleh dikirim aplikasi. Nilai, poin, dan status tidak termasuk.
export type DepositInput = Pick<
  DepositRow,
  "category_id" | "weight_kg" | "bottle_count" | "place_name" | "photo_path" | "note"
>;
