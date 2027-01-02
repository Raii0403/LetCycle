import { supabase } from "@/lib/supabase";
import { toFriendlyError } from "@/utils/errors";
import { File } from "expo-file-system";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { Platform } from "react-native";

// Foto disimpan di Supabase Storage. Foto barang dan berita publik, foto setoran privat.
type Bucket = "listing-photos" | "deposit-photos" | "news-photos";

const MAX_SIZE = 1080; // sisi terpanjang dalam piksel

// Memperkecil foto menjadi JPEG, lalu mengunggahnya ke folder milik pengguna sendiri.
// Hasilnya path yang disimpan di tabel, misalnya "<id pengguna>/1767312000000.jpg".
export async function uploadPhoto(bucket: Bucket, userId: string, uri: string): Promise<string> {
  const context = ImageManipulator.manipulate(uri, { maxWidth: MAX_SIZE, maxHeight: MAX_SIZE });
  const image = await context.renderAsync();
  const result = await image.saveAsync({ format: SaveFormat.JPEG, compress: 0.7 });

  const bytes =
    Platform.OS === "web"
      ? await (await fetch(result.uri)).arrayBuffer()
      : await new File(result.uri).arrayBuffer();

  const path = `${userId}/${Date.now()}.jpg`;
  const { error } = await supabase.storage
    .from(bucket)
    .upload(path, bytes, { contentType: "image/jpeg" });
  if (error) throw toFriendlyError("Gagal mengunggah foto", error);
  return path;
}

// Alamat foto barang. Barang lama menyimpan alamat lengkap (http) dan barang contoh menyimpan
// gambarnya langsung (data:), jadi keduanya dipakai apa adanya.
export function getListingPhotoUrl(path: string | null): string | null {
  if (!path) return null;
  if (path.startsWith("http") || path.startsWith("data:")) return path;
  return supabase.storage.from("listing-photos").getPublicUrl(path).data.publicUrl;
}

// Alamat foto berita.
export function getNewsPhotoUrl(path: string): string {
  return supabase.storage.from("news-photos").getPublicUrl(path).data.publicUrl;
}

// Foto setoran privat: dibuatkan alamat sementara yang berlaku satu jam.
export async function getDepositPhotoUrl(path: string): Promise<string> {
  const { data, error } = await supabase.storage
    .from("deposit-photos")
    .createSignedUrl(path, 60 * 60);
  if (error) throw toFriendlyError("Gagal memuat foto setoran", error);
  return data.signedUrl;
}
