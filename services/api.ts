// Modul 3: Promise. Membungkus sebuah permintaan agar ditolak (reject) jika terlalu lama.
export function withTimeout<T>(request: Promise<T>, timeoutMs = 10000): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("Server terlalu lambat. Periksa internetmu, lalu coba lagi."));
    }, timeoutMs);

    request
      .then((result) => resolve(result))
      .catch((error: unknown) => reject(error))
      .finally(() => clearTimeout(timer));
  });
}
