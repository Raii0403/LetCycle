// Mengambil pesan dari error apa pun, termasuk reject berupa string.
export function getMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === "string") return error;
  return "Terjadi kesalahan. Coba lagi.";
}

// Mengubah error Supabase menjadi pesan yang mudah dipahami.
export function toFriendlyError(action: string, error: { message: string; code?: string }): Error {
  console.warn(`[supabase] ${action}:`, error.message);
  if (/fetch|network/i.test(error.message)) {
    return new Error("Tidak bisa terhubung ke server. Periksa internetmu lalu coba lagi.");
  }
  // P0001 = pesan dari "raise exception" di fungsi database, sudah berbahasa Indonesia.
  if (error.code === "P0001") return new Error(error.message);
  // PGRST116 = tidak ada baris yang cocok atau boleh diubah.
  if (error.code === "PGRST116") return new Error("Data ini sudah berubah atau dihapus. Muat ulang dulu.");
  return new Error(`${action}: ${error.message}`);
}
