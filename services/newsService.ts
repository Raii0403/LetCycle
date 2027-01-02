import { withTimeout } from "@/services/api";
import { createCrudService } from "@/services/crud";
import type { News, NewsInput } from "@/types/news";

// Semua pengguna boleh membaca. Menambah, mengubah, dan menghapus hanya admin (dijaga RLS).
export const newsService = createCrudService<News, NewsInput>("news", "berita");

// Semua berita, dari yang terbaru.
export function fetchNews(): Promise<News[]> {
  return withTimeout(newsService.getAll());
}

// Satu berita untuk form ubah. Ditolak jika beritanya sudah dihapus.
export function fetchNewsById(id: string): Promise<News> {
  return fetchNews().then((list) => {
    const news = list.find((item) => item.id === id);
    return news ?? Promise.reject(new Error("Berita ini sudah dihapus."));
  });
}
