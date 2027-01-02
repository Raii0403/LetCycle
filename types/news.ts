// Berita yang ditulis admin dan tampil di Beranda.
export interface News {
  id: string;
  title: string;
  body: string;
  image_path: string | null;
  created_at: string;
}

export type NewsInput = Pick<News, "title" | "body" | "image_path">;
