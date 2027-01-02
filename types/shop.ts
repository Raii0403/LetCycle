// Tipe data toko, barang, keranjang, dan pesanan (sesuai tabel di Supabase).

export type ListingStatus = "tersedia" | "dipesan" | "terjual";
export type OrderStatus = "menunggu" | "siap_diambil" | "selesai" | "ditolak" | "dibatalkan";

export interface Store {
  id: string;
  owner_id: string;
  name: string;
  description: string;
  city: string;
  is_open: boolean;
}
export type StoreInput = Pick<Store, "name" | "description" | "city" | "is_open">;

export interface Listing {
  id: string;
  user_id: string;
  store_id: string;
  name: string;
  price: number;
  category: string;
  condition: string;
  description: string;
  image_path: string | null;
  thumbnail: string | null; // foto barang lama, sebelum ada unggah foto
  status: ListingStatus;
  created_at: string;
  stores: Store; // data toko ikut diambil dalam satu permintaan
}
export type ListingInput = Pick<
  Listing,
  "name" | "price" | "category" | "condition" | "description"
> & { image_path: string | null };

export interface CartRow {
  id: string;
  listing_id: string;
  listings: Listing;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  image_path: string | null;
}

export interface Order {
  id: string;
  buyer_id: string;
  buyer_name: string;
  store_id: string;
  status: OrderStatus;
  pickup_date: string; // "2027-01-03"
  note: string;
  total: number;
  reject_reason: string | null;
  pickup_address: string | null; // terisi setelah penjual setuju
  seller_phone: string | null;
  created_at: string;
  accepted_at: string | null;
  completed_at: string | null;
  rejected_at: string | null;
  cancelled_at: string | null;
  stores: Pick<Store, "name" | "city">;
  order_items: OrderItem[];
  order_codes?: { code: string } | null; // hanya terbaca oleh pembeli
}
