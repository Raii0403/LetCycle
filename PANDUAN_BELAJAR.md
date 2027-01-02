# Panduan Belajar UAP LetCycle

Panduan ini dipakai untuk memahami kode, berlatih menjawab, dan mendemokan aplikasi. Nomor baris diambil dari kode akhir. Kalau kamu mengubah kode, nomor baris di bawahnya ikut bergeser, jadi cari juga berdasarkan nama fungsinya.

**Isi**

1. [Daftar fitur](#1-daftar-fitur)
2. [Modul 1: TypeScript, komponen, dan styling](#2-modul-1-typescript-komponen-dan-styling)
3. [Modul 2: Hooks dan navigasi](#3-modul-2-hooks-dan-navigasi)
4. [Modul 3: Asynchronous dan API](#4-modul-3-asynchronous-dan-api)
5. [Modul 4: Supabase, login, dan CRUD](#5-modul-4-supabase-login-dan-crud)
6. [Modul 5: Lokasi, kamera, dan file](#6-modul-5-lokasi-kamera-dan-file)
7. [Modul 6: Notifikasi](#7-modul-6-notifikasi)
8. [Autentikasi dan role](#8-autentikasi-dan-role)
9. [Urutan demo 4 menit](#9-urutan-demo-4-menit)
10. [Langkah uji notifikasi](#10-langkah-uji-notifikasi)

## 1. Daftar fitur

| Fitur | Letak di aplikasi | File utama |
|---|---|---|
| Daftar dan masuk | Layar login | [app/(auth)/login.tsx](app/%28auth%29/login.tsx), [context/AuthContext.tsx](context/AuthContext.tsx) |
| Navigasi 5 tab | Bagian bawah layar | [components/home/bottom-nav.tsx](components/home/bottom-nav.tsx), [app/_layout.tsx](app/_layout.tsx) |
| Ringkasan saldo, poin, dan dampak | Beranda, bagian atas | [components/home/home-header.tsx](components/home/home-header.tsx) |
| Lokasi kamu dan TPS terdekat | Beranda, kartu Lokasi Kamu | [components/location/LocationCard.tsx](components/location/LocationCard.tsx) |
| Tiga setoran terakhir | Beranda, kartu Setoran Terakhir | [components/home/data-sections.tsx](components/home/data-sections.tsx) |
| Daftar harga kategori | Beranda, kartu hijau | [components/home/data-sections.tsx](components/home/data-sections.tsx) |
| Artikel Pilihan | Beranda, ketuk artikel untuk membaca | [components/home/home-sections.tsx](components/home/home-sections.tsx), [components/home/ArticleModal.tsx](components/home/ArticleModal.tsx) |
| Peta, daftar TPS, dan rute | Tab Lokasi | [app/(app)/location.tsx](app/%28app%29/location.tsx) |
| Cari, filter, favorit, dan jual barang | Tab Marketplace | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx), [components/AddProductModal.tsx](components/AddProductModal.tsx) |
| Detail barang | Marketplace, tombol Lihat Detail | [app/(app)/product/\[id\].tsx](app/%28app%29/product/%5Bid%5D.tsx) |
| Catat, ubah, dan hapus setoran | Tab Setoran | [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx), [components/home/data-sections.tsx](components/home/data-sections.tsx) |
| Profil, role, dan foto profil | Tab Akun | [app/(app)/account.tsx](app/%28app%29/account.tsx), [app/camera.tsx](app/camera.tsx) |
| Notifikasi lokal dan terjadwal | Akun > Notifikasi, atau ikon lonceng di Beranda | [app/(app)/local.tsx](app/%28app%29/local.tsx) |
| Token push | Akun > Token Push | [app/(app)/push.tsx](app/%28app%29/push.tsx) |
| Panel Admin | Akun > Panel Admin (khusus admin) | [app/(app)/admin.tsx](app/%28app%29/admin.tsx) |

## 2. Modul 1: TypeScript, komponen, dan styling

**Syarat:** fungsi buatan sendiri, loop, type dan interface, array of object, serta tiga cara styling (inline, internal, external).

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Fungsi buatan sendiri | [utils/format.ts](utils/format.ts#L9) | `formatKg()` baris 9 | Mengubah angka 1.5 menjadi teks "1,5 kg". |
| Fungsi buatan sendiri | [utils/distance.ts](utils/distance.ts#L15) | `haversineKm()` baris 15 | Menghitung jarak garis lurus dua titik di bumi. |
| Loop `map` | [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L33) | `summary.map()` baris 33 | Satu kotak ringkasan dibuat untuk tiap isi array. |
| Loop `FlatList` | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L345) | `FlatList` baris 345 | Hanya menggambar barang yang terlihat, cocok untuk daftar panjang. |
| Loop `for...of` | [components/FormModal.tsx](components/FormModal.tsx#L54) | `check()` baris 54 | Memeriksa isian satu per satu, berhenti di kesalahan pertama. |
| Loop `for` | [lib/supabase.ts](lib/supabase.ts#L46) | `setItem()` baris 46 | Menyimpan sesi per potongan memakai nomor urut i. |
| `interface` | [types/location.ts](types/location.ts#L12) | `TpsLocation` baris 12 | Bentuk data satu TPS. Mewarisi latitude dan longitude dari Coordinate. |
| `type` | [types/location.ts](types/location.ts#L24) | `LocationStatus` baris 24 | Hanya boleh salah satu dari empat teks itu. |
| Array of object | [constants/tpsLocations.ts](constants/tpsLocations.ts#L12) | `tpsLocations` baris 12 | Tujuh TPS contoh, tiap isinya berupa object. |
| Inline style | [app/(app)/local.tsx](app/%28app%29/local.tsx#L103) | `style={{ flex: 1 }}` baris 103 | Ditulis langsung di komponen, untuk gaya kecil yang dipakai sekali. |
| Inline style | [app/_layout.tsx](app/_layout.tsx#L38) | `layar memuat` baris 38 | Latar dan posisi tengah saat sesi diperiksa. |
| Inline style dinamis | [components/home/data-sections.tsx](components/home/data-sections.tsx#L297) | `{ backgroundColor: c.color }` baris 297 | Warnanya berasal dari database, jadi tidak bisa ditulis tetap. |
| Internal style | [components/home/bottom-nav.tsx](components/home/bottom-nav.tsx#L61) | `StyleSheet.create()` baris 61 | Gaya ditulis di bagian bawah file yang sama. |
| External style | [styles/common.ts](styles/common.ts#L5) | `commonStyles` baris 5 | Gaya bersama di file terpisah, lalu diimpor banyak layar. |
| Memakai external style | [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L6) | `import depositStyles` baris 6 | Layar Setoran mengambil gaya dari folder styles. |

**Cara mendemokan**

1. Buka tab Setoran, lalu tunjukkan `summary.map()` yang membuat tiga kotak ringkasan.
2. Buka tab Marketplace dan gulir daftarnya (`FlatList`).
3. Ketuk Catat Setoran, kosongkan berat, lalu Simpan. Pesan kesalahan berasal dari `for...of` di `FormModal`.
4. Buka `styles/common.ts` (external), bagian bawah `bottom-nav.tsx` (internal), dan `local.tsx` (inline).

### Pertanyaan yang mungkin diajukan

**1. Apa beda `type` dan `interface`?**

Keduanya menjelaskan bentuk data. `interface` cocok untuk object dan bisa diwariskan dengan `extends`, contohnya `TpsLocation extends Coordinate`. `type` juga bisa membuat gabungan pilihan, contohnya `LocationStatus` yang hanya boleh "loading", "ready", "denied", atau "error".

**2. Apa beda inline, internal, dan external style?**

Inline ditulis di dalam komponen (`style={{ ... }}`). Internal memakai `StyleSheet.create` di file yang sama. External ditaruh di file lain, yaitu folder `styles/`, lalu diimpor. External dipakai kalau gaya yang sama dibutuhkan banyak layar.

**3. Kapan memakai `map` dan kapan `FlatList`?**

`map` menggambar semua isi sekaligus, cocok untuk daftar pendek seperti tiga kotak ringkasan. `FlatList` hanya menggambar yang terlihat di layar, jadi lebih ringan untuk daftar panjang seperti barang Marketplace.

**4. Mengapa setiap item perlu `key`?**

React memakai `key` untuk mengenali item mana yang berubah, ditambah, atau dihapus. Kami memakai `id` karena unik dan tidak berubah.

**5. Mengapa di `FormModal` memakai `for...of`, bukan `forEach`?**

`for...of` bisa dihentikan dengan `return` begitu menemukan satu kesalahan. `forEach` tidak bisa dihentikan di tengah jalan.

### Latihan live code

**Latihan 1.1: Menambah satu TPS ke array of object**

Di [constants/tpsLocations.ts](constants/tpsLocations.ts#L12) baris 12, cari:

```tsx
export const tpsLocations: TpsLocation[] = [
```

Ganti menjadi:

```tsx
export const tpsLocations: TpsLocation[] = [
  {
    id: "kampus",
    name: "Bank Sampah Kampus",
    address: "Jl. Raya Tlogomas 246",
    latitude: -7.9213,
    longitude: 112.5969,
    wasteTypes: ["Plastik", "Kertas"],
    hours: "08.00 - 15.00",
  },
```

Hasil: tab Lokasi menampilkan satu TPS baru dan jumlahnya bertambah satu.

**Latihan 1.2: Membuat fungsi sendiri untuk rata-rata berat**

Di [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L10) baris 10, cari:

```tsx
export default function DepositsScreen() {
```

Ganti menjadi:

```tsx
// Rata-rata berat per setoran. Aman jika belum ada setoran.
function averageKg(total: number, count: number): number {
  return count === 0 ? 0 : total / count;
}

export default function DepositsScreen() {
```

Di [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L17) baris 17, cari:

```tsx
    { label: "Nilai", value: `Rp ${formatNumber(totals.amount)}` },
```

Ganti menjadi:

```tsx
    { label: "Nilai", value: `Rp ${formatNumber(totals.amount)}` },
    { label: "Rata-rata", value: formatKg(averageKg(totals.kg, totals.count)) },
```

Hasil: tab Setoran punya kotak keempat berisi rata-rata berat. Tidak perlu mengubah tampilan karena kotaknya dibuat dengan `map`.

**Latihan 1.3: Mengubah external style**

Di [styles/deposits.ts](styles/deposits.ts#L14) baris 14, cari:

```tsx
    backgroundColor: colors.mint,
```

Ganti menjadi:

```tsx
    backgroundColor: colors.gold,
```

Hasil: semua kotak ringkasan di tab Setoran menjadi kuning.

## 3. Modul 2: Hooks dan navigasi

**Syarat:** useState, useEffect dan cleanup, useMemo, useRef, useContext, `_layout.tsx`, Stack.Screen, push, back, replace, canGoBack, dan dynamic route.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| `useState` | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L170) | `MarketplaceScreen()` baris 170 | Menyimpan teks pencarian. Layar digambar ulang saat nilainya berubah. |
| `useEffect` dan cleanup | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L248) | `debounce pencarian` baris 248 | Menunggu 300 ms, lalu `clearTimeout` membatalkan timer lama. |
| `useMemo` | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L262) | `results` baris 262 | Filter dihitung ulang hanya jika data, kata kunci, kategori, atau favorit berubah. |
| `useRef` | [app/(app)/location.tsx](app/%28app%29/location.tsx#L37) | `mapRef, scrollRef` baris 37 | Memegang peta dan ScrollView agar bisa digerakkan dari kode. |
| `useContext` | [context/AuthContext.tsx](context/AuthContext.tsx#L113) | `useAuth()` baris 113 | Mengambil data login dari mana saja tanpa mengoper props. |
| Provider | [app/_layout.tsx](app/_layout.tsx#L101) | `RootLayout()` baris 101 | Semua provider dipasang satu kali di sini. |
| `Stack.Screen` | [app/_layout.tsx](app/_layout.tsx#L62) | `RootNavigator()` baris 62 | Mendaftarkan layar beserta judulnya. |
| `router.replace` | [components/home/bottom-nav.tsx](components/home/bottom-nav.tsx#L24) | `openTab()` baris 24 | Berpindah tab tanpa menumpuk riwayat. |
| `router.push` | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L230) | `openDetail()` baris 230 | Menumpuk halaman detail di atas Marketplace. |
| `router.back` dan `canGoBack` | [app/(app)/product/\[id\].tsx](app/%28app%29/product/%5Bid%5D.tsx#L44) | `goBack()` baris 44 | Kembali jika ada riwayat. Jika tidak ada, buka Marketplace. |
| Dynamic route | [app/(app)/product/\[id\].tsx](app/%28app%29/product/%5Bid%5D.tsx#L13) | `useLocalSearchParams()` baris 13 | Nama file `[id].tsx` membuat /product/1 dan /product/2 memakai satu file. |
| Route guard | [app/_layout.tsx](app/_layout.tsx#L25) | `useEffect di RootNavigator()` baris 25 | Pengguna yang belum login diarahkan ke layar login. |

**Cara mendemokan**

1. Ketik di pencarian Marketplace. Hasil berubah sesaat setelah berhenti mengetik (debounce).
2. Ketuk Lihat Detail (`push`), lalu tombol Kembali (`back`).
3. Pindah antar tab (`replace`). Tombol kembali di HP tidak menelusuri semua tab yang pernah dibuka.
4. Di tab Lokasi, ketuk salah satu TPS. Peta bergerak dan layar naik ke atas lewat `useRef`.

### Pertanyaan yang mungkin diajukan

**1. Apa beda `push` dan `replace`?**

`push` menumpuk layar baru, jadi bisa kembali dengan `back`. `replace` mengganti layar sekarang, jadi layar lama tidak ada di riwayat. Detail barang memakai `push`, tab memakai `replace`.

**2. Mengapa perlu `canGoBack`?**

Halaman detail bisa dibuka langsung lewat tautan, jadi belum tentu ada layar sebelumnya. Kalau tidak ada riwayat, `back()` tidak punya tujuan, sehingga kami memakai `replace("/marketplace")`.

**3. Apa fungsi cleanup pada `useEffect`?**

Cleanup adalah fungsi yang dikembalikan oleh effect. Ia berjalan sebelum effect diulang dan saat layar ditutup. Contohnya membatalkan timer dengan `clearTimeout` dan melepas listener notifikasi dengan `remove()`.

**4. Apa beda `useRef` dan `useState`?**

Mengubah state membuat layar digambar ulang. Mengubah `ref.current` tidak. Ref cocok untuk memegang komponen seperti peta, state cocok untuk data yang tampil.

**5. Mengapa memakai Context, bukan props?**

Data login dan setoran dibutuhkan banyak layar. Dengan Context, tiap layar cukup memanggil `useAuth()` atau `useHomeData()` tanpa mengoper props lewat banyak komponen.

### Latihan live code

**Latihan 2.1: Tombol tampil dan sembunyi dengan `useState`**

Di [components/home/home-sections.tsx](components/home/home-sections.tsx#L160) baris 160, cari:

```tsx
export function TipCard() {
  return (
```

Ganti menjadi:

```tsx
export function TipCard() {
  const [open, setOpen] = useState(true);
  return (
```

Di [components/home/home-sections.tsx](components/home/home-sections.tsx#L167) baris 167, cari:

```tsx
        <Text style={styles.tipTitle}>Tahukah Anda?</Text>
        <Text style={styles.tipText}>{recyclingFact}</Text>
```

Ganti menjadi:

```tsx
        <Text style={styles.tipTitle} onPress={() => setOpen((v) => !v)}>
          Tahukah Anda? {open ? '(sembunyikan)' : '(tampilkan)'}
        </Text>
        {open ? <Text style={styles.tipText}>{recyclingFact}</Text> : null}
```

Hasil: mengetuk judul tips di bawah Beranda menyembunyikan atau menampilkan isinya.

**Latihan 2.2: Jam berjalan dengan `useEffect` dan cleanup**

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L25) baris 25, cari:

```tsx
  const refresh = useCallback(async () => {
```

Ganti menjadi:

```tsx
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer); // cleanup: hentikan saat layar ditutup
  }, []);

  const refresh = useCallback(async () => {
```

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L70) baris 70, cari:

```tsx
      <Text style={styles.title}>Notifikasi Lokal</Text>
```

Ganti menjadi:

```tsx
      <Text style={styles.title}>Notifikasi Lokal</Text>
      <Text style={styles.subtitle}>Sekarang {now.toLocaleTimeString()}</Text>
```

Hasil: layar Notifikasi menampilkan jam yang berubah setiap detik.

**Latihan 2.3: Tombol baru yang membuka layar lain dengan `push`**

Di [app/(app)/product/\[id\].tsx](app/%28app%29/product/%5Bid%5D.tsx#L85) baris 85, cari:

```tsx
      <Pressable accessibilityRole="button" style={commonStyles.button} onPress={goBack}>
```

Ganti menjadi:

```tsx
      <Pressable
        accessibilityRole="button"
        style={commonStyles.button}
        onPress={() => router.push("/location")}
      >
        <Text style={commonStyles.buttonText}>Lihat Lokasi Setor</Text>
      </Pressable>
      <Pressable accessibilityRole="button" style={commonStyles.button} onPress={goBack}>
```

Hasil: detail barang punya tombol ke Lokasi. Karena memakai `push`, tombol kembali membawa ke detail barang lagi.

## 4. Modul 3: Asynchronous dan API

**Syarat:** Promise buatan sendiri, resolve dan reject, fetch, `.then`, async/await, Promise.all, dan interface untuk data API.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| `new Promise`, `resolve`, `reject` | [services/api.ts](services/api.ts#L6) | `fetchJson()` baris 6 | `resolve` untuk data yang berhasil, `reject` untuk kesalahan atau timeout. |
| `fetch` dan `.then` | [services/api.ts](services/api.ts#L11) | `fetch(url)` baris 11 | Meminta data, memeriksa `response.ok`, lalu mengubahnya menjadi JSON. |
| Promise sederhana | [utils/delay.ts](utils/delay.ts#L2) | `delay()` baris 2 | Promise yang selesai setelah sekian milidetik. |
| `async/await` | [services/productService.ts](services/productService.ts#L100) | `getProducts()` baris 100 | Menunggu data API, lalu menggabungkannya dengan jualan pengguna. |
| `Promise.all` | [services/productService.ts](services/productService.ts#L106) | `getProducts()` baris 106 | Mengambil penjual, barang, dan jualan secara bersamaan agar lebih cepat. |
| `resolve` dan `reject` untuk validasi | [services/productService.ts](services/productService.ts#L34) | `addProduct()` baris 34 | Data salah ditolak dengan `reject`, data benar disimpan. |
| Rantai `.then` | [services/articleService.ts](services/articleService.ts#L22) | `getArticles()` baris 22 | Ambil respons, ambil `posts`, lalu ubah menjadi Article. |
| Interface data API | [types/article.ts](types/article.ts#L3) | `PostApi` baris 3 | Bentuk data mentah dari dummyjson. |
| Interface data API | [types/product.ts](types/product.ts#L1) | `ProductApi` baris 1 | Bentuk barang mentah dari dummyjson. |
| Interface data aplikasi | [data/marketplace.ts](data/marketplace.ts#L2) | `Product` baris 2 | Bentuk barang setelah diubah untuk aplikasi. |
| Memuat, gagal, dan coba lagi | [components/home/home-sections.tsx](components/home/home-sections.tsx#L73) | `loadArticles()` baris 73 | `.then` mengisi data, `.catch` mengisi pesan, `.finally` mematikan tanda memuat. |

**Cara mendemokan**

1. Buka Marketplace. Tulisan "Memuat barang..." tampil saat Promise belum selesai.
2. Buka Beranda dan ketuk satu artikel. Isinya berasal dari API dummyjson.
3. Matikan internet, lalu buka ulang aplikasi. Pesan gagal dan tombol Coba Lagi muncul. Nyalakan internet, lalu ketuk Coba Lagi.

### Pertanyaan yang mungkin diajukan

**1. Mengapa fungsi `async` mengembalikan Promise? Apa beda `return` dan `resolve`?**

Fungsi `async` selalu dibungkus Promise. Nilai `return` menjadi hasil suksesnya. `resolve` dipakai kalau kita membuat Promise sendiri dengan `new Promise`, seperti di `fetchJson`.

**2. Apa beda `.then` dan `await`?**

Keduanya menunggu Promise. `.then` memakai rantai fungsi (`articleService`), `await` membuat kode terbaca berurutan (`productService`). Kesalahan ditangani `.catch` pada rantai, dan `try/catch` pada `await`.

**3. Mengapa memakai `Promise.all`?**

Tiga permintaan dijalankan bersamaan, jadi lama tunggunya sekitar permintaan yang paling lambat, bukan jumlah ketiganya. Kalau satu gagal, semuanya dianggap gagal dan masuk ke `catch`.

**4. Mengapa memeriksa `response.ok`?**

`fetch` tidak menganggap status 404 atau 500 sebagai kesalahan. `response.ok` bernilai true hanya untuk status 200 sampai 299, jadi kita perlu melempar error sendiri.

**5. Mengapa callback `useEffect` tidak boleh langsung `async`?**

`useEffect` mengharapkan hasil berupa fungsi cleanup atau tidak ada. Fungsi `async` mengembalikan Promise. Jadi buat fungsi async terpisah lalu panggil di dalam effect.

### Latihan live code

**Latihan 3.1: Mengubah jumlah artikel dari API**

Di [services/articleService.ts](services/articleService.ts#L23) baris 23, cari:

```tsx
posts?limit=10
```

Ganti menjadi:

```tsx
posts?limit=5
```

Hasil: Artikel Pilihan hanya menampilkan 5 artikel.

**Latihan 3.2: Mengambil data dari API baru**

Buat file baru `services/quoteService.ts`:

```tsx
import { fetchJson } from "@/services/api";

interface QuoteApi {
  id: number;
  quote: string;
  author: string;
}

// Mengambil satu kutipan acak.
export async function getQuote(): Promise<string> {
  const data = await fetchJson<QuoteApi>("https://dummyjson.com/quotes/random");
  return `${data.quote} (${data.author})`;
}
```

Di [components/home/home-sections.tsx](components/home/home-sections.tsx#L16) baris 16, cari:

```tsx
import { getArticles } from '@/services/articleService';
```

Ganti menjadi:

```tsx
import { getArticles } from '@/services/articleService';
import { getQuote } from '@/services/quoteService';
```

Di [components/home/home-sections.tsx](components/home/home-sections.tsx#L160) baris 160, cari:

```tsx
export function TipCard() {
  return (
```

Ganti menjadi:

```tsx
export function TipCard() {
  const [quote, setQuote] = useState('');

  useEffect(() => {
    getQuote()
      .then(setQuote)
      .catch(() => setQuote('Kutipan gagal dimuat.'));
  }, []);

  return (
```

Di [components/home/home-sections.tsx](components/home/home-sections.tsx#L168) baris 168, cari:

```tsx
        <Text style={styles.tipText}>{recyclingFact}</Text>
```

Ganti menjadi:

```tsx
        <Text style={styles.tipText}>{recyclingFact}</Text>
        <Text style={styles.tipText}>{quote}</Text>
```

Hasil: kartu tips di bawah Beranda menampilkan satu kutipan dari API.

**Latihan 3.3: Membuat kondisi gagal untuk menunjukkan `reject`**

Di [services/api.ts](services/api.ts#L4) baris 4, cari:

```tsx
  timeoutMs = 5000,
```

Ganti menjadi:

```tsx
  timeoutMs = 1,
```

Hasil: artikel dan Marketplace menampilkan "Timeout, server terlalu lambat" dengan tombol Coba Lagi. Kembalikan ke 5000 setelah selesai.

## 5. Modul 4: Supabase, login, dan CRUD

**Syarat:** koneksi Supabase, sesi tersimpan di SecureStore, AuthContext, guard halaman, CRUD, dan RLS.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Koneksi Supabase | [lib/supabase.ts](lib/supabase.ts#L72) | `createClient()` baris 72 | Satu koneksi dipakai seluruh aplikasi. Alamat dan kunci dibaca dari `.env`. |
| SecureStore per potongan | [lib/supabase.ts](lib/supabase.ts#L30) | `nativeAdapter` baris 30 | Sesi dipecah 1800 karakter karena satu nilai SecureStore dibatasi sekitar 2048 byte. |
| Memulihkan sesi | [context/AuthContext.tsx](context/AuthContext.tsx#L39) | `getSession()` baris 39 | Dibaca sekali saat aplikasi dibuka, jadi tidak perlu login ulang. |
| Memantau sesi | [context/AuthContext.tsx](context/AuthContext.tsx#L51) | `onAuthStateChange()` baris 51 | Dipanggil saat login, logout, dan token diperbarui. |
| Daftar dan masuk | [app/(auth)/login.tsx](app/%28auth%29/login.tsx#L25) | `handleAuth()` baris 25 | Memeriksa isian, lalu memanggil `signUp` atau `signInWithPassword`. |
| Guard | [app/_layout.tsx](app/_layout.tsx#L24) | `RootNavigator()` baris 24 | Belum login selalu dibawa ke layar login. |
| CRUD umum | [services/crud.ts](services/crud.ts#L5) | `createCrudService()` baris 5 | Satu fungsi membuat getAll, getById, create, update, dan remove untuk sebuah tabel. |
| Create dan Update | [components/home/data-sections.tsx](components/home/data-sections.tsx#L389) | `save() di DepositsSection` baris 389 | Ada baris lama berarti ubah, tidak ada berarti tambah. |
| Delete | [components/home/data-sections.tsx](components/home/data-sections.tsx#L37) | `confirmRemove()` baris 37 | Minta konfirmasi, hapus, lalu muat ulang. |
| Berbagi data | [context/HomeDataContext.tsx](context/HomeDataContext.tsx#L38) | `HomeDataProvider()` baris 38 | Kategori, tempat, dan setoran dimuat sekali untuk semua layar. |
| Kosong saat logout | [context/HomeDataContext.tsx](context/HomeDataContext.tsx#L75) | `cleanup useEffect()` baris 75 | Data akun lama dihapus dari memori. |
| RLS | [supabase/migrations/20270102000000_add_roles_and_policies.sql](supabase/migrations/20270102000000_add_roles_and_policies.sql#L155) | `deposits_select_admin` baris 155 | Aturan di database yang menentukan baris mana yang boleh dibaca. |

**Cara mendemokan**

1. Login, tutup aplikasi dari recent apps, lalu buka lagi. Aplikasi langsung masuk ke Beranda.
2. Di tab Setoran: catat, ubah, lalu hapus satu setoran.
3. Buka Supabase, Table Editor, tabel `deposits`. Tunjukkan baris yang baru dibuat.
4. Tunjukkan kebijakan RLS di menu Authentication, Policies.

### Pertanyaan yang mungkin diajukan

**1. Apa itu RLS dan mengapa perlu?**

Row Level Security adalah aturan di database yang memeriksa setiap baris. Tombol yang disembunyikan di aplikasi masih bisa dilewati orang yang memanggil API langsung, sedangkan RLS tetap menolak di server.

**2. Apakah aman menaruh anon key di aplikasi?**

Anon key memang dibuat untuk aplikasi dan hanya bisa melakukan yang diizinkan RLS. Yang tidak boleh ada di aplikasi adalah `service_role`, karena kunci itu melewati RLS.

**3. Mengapa sesi dipecah menjadi beberapa potongan?**

SecureStore menyarankan nilai tidak lebih dari sekitar 2048 byte, sedangkan sesi Supabase bisa lebih besar. Jadi disimpan sebagai `key_0`, `key_1`, dan seterusnya, ditambah `key_count` untuk jumlahnya.

**4. Apa beda `getSession` dan `onAuthStateChange`?**

`getSession` membaca sesi yang tersimpan satu kali saat aplikasi dibuka. `onAuthStateChange` mendengarkan perubahan setelahnya, misalnya login dan logout.

**5. Mengapa `user_id` tidak dikirim saat menambah data?**

Kolomnya punya nilai bawaan `auth.uid()`, jadi database mengisinya dari token login. Pengguna tidak bisa memalsukan pemilik, dan RLS memeriksanya lagi.

### Latihan live code

**Latihan 4.1: Password minimal 8 karakter**

Di [app/(auth)/login.tsx](app/%28auth%29/login.tsx#L35) baris 35, cari:

```tsx
    if (password.length < 6) {
      Alert.alert("Password terlalu pendek", "Minimal 6 karakter.");
```

Ganti menjadi:

```tsx
    if (password.length < 8) {
      Alert.alert("Password terlalu pendek", "Minimal 8 karakter.");
```

Di [app/(auth)/login.tsx](app/%28auth%29/login.tsx#L119) baris 119, cari:

```tsx
placeholder="Minimal 6 karakter"
```

Ganti menjadi:

```tsx
placeholder="Minimal 8 karakter"
```

Hasil: password 7 karakter ditolak. Akun lama yang passwordnya 6 atau 7 karakter tidak bisa masuk, jadi kembalikan setelah latihan.

**Latihan 4.2: Batas berat setoran 100 kg**

Di [components/home/data-sections.tsx](components/home/data-sections.tsx#L437) baris 437, cari:

```tsx
validate={(v) => (parseDecimal(v.weight) > 0 ? null : "Berat harus lebih dari 0.")}
```

Ganti menjadi:

```tsx
validate={(v) => {
            const weight = parseDecimal(v.weight);
            if (weight <= 0) return "Berat harus lebih dari 0.";
            if (weight > 100) return "Berat maksimal 100 kg.";
            return null;
          }}
```

Hasil: mengisi 150 kg menampilkan "Berat maksimal 100 kg." dan data tidak tersimpan.

**Latihan 4.3: Menampilkan tanggal bergabung dari data login**

Di [app/(app)/account.tsx](app/%28app%29/account.tsx#L21) baris 21, cari:

```tsx
import { confirmAction } from "@/utils/confirm";
```

Ganti menjadi:

```tsx
import { confirmAction } from "@/utils/confirm";
import { formatDate } from "@/utils/format";
```

Di [app/(app)/account.tsx](app/%28app%29/account.tsx#L103) baris 103, cari:

```tsx
            <Text style={styles.email}>{user?.email}</Text>
```

Ganti menjadi:

```tsx
            <Text style={styles.email}>{user?.email}</Text>
            {user ? <Text style={commonStyles.note}>Bergabung {formatDate(user.created_at)}</Text> : null}
```

Hasil: layar Akun menampilkan tanggal akun dibuat.

## 6. Modul 5: Lokasi, kamera, dan file

**Syarat:** expo-location, expo-camera, expo-image-picker, expo-file-system, dan alur izin.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Izin lokasi | [services/LocationService.ts](services/LocationService.ts#L18) | `requestPermission()` baris 18 | Menampilkan dialog izin lokasi dari sistem. |
| Ambil posisi | [services/LocationService.ts](services/LocationService.ts#L26) | `getCurrentPosition()` baris 26 | Membaca latitude dan longitude dari GPS. |
| Nama tempat | [services/LocationService.ts](services/LocationService.ts#L39) | `getPlaceName()` baris 39 | Mengubah koordinat menjadi nama daerah. |
| Alur izin lokasi | [hooks/useUserLocation.ts](hooks/useUserLocation.ts#L22) | `readLocation()` baris 22 | Minta izin, cek hasilnya, ambil posisi, lalu nama tempat. |
| TPS terdekat | [hooks/useNearestTps.ts](hooks/useNearestTps.ts#L32) | `useNearestTps()` baris 32 | Menggabungkan TPS contoh dan data admin, lalu mengurutkan jaraknya. |
| Izin ditolak | [components/location/LocationStatusView.tsx](components/location/LocationStatusView.tsx#L36) | `LocationStatusView()` baris 36 | Jika ditolak permanen, tombol Buka Pengaturan muncul. |
| Izin kamera | [hooks/useCameraCapture.ts](hooks/useCameraCapture.ts#L26) | `useCameraPermissions()` baris 26 | Membaca status izin dan fungsi untuk memintanya. |
| Mengambil foto | [hooks/useCameraCapture.ts](hooks/useCameraCapture.ts#L44) | `takePicture()` baris 44 | Memanggil `takePictureAsync` lewat ref kamera. |
| Tampilan kamera | [app/camera.tsx](app/camera.tsx#L123) | `CameraView` baris 123 | Urutannya: izin dimuat, belum diizinkan, pratinjau, lalu kamera. |
| Galeri | [services/ProfilePhotoService.ts](services/ProfilePhotoService.ts#L38) | `pickFromGallery()` baris 38 | Minta izin, buka galeri, dan potong foto menjadi persegi. |
| Menyimpan file | [services/ProfilePhotoService.ts](services/ProfilePhotoService.ts#L61) | `save()` baris 61 | Menyalin foto dari cache ke folder dokumen agar tidak dihapus sistem. |
| Berbagi foto | [context/ProfilePhotoContext.tsx](context/ProfilePhotoContext.tsx#L35) | `ProfilePhotoProvider()` baris 35 | Foto yang sama tampil di Akun dan di header Beranda. |

**Cara mendemokan**

1. Buka tab Lokasi, izinkan lokasi, lalu tunjukkan TPS berlabel TERDEKAT. Ketuk Rute untuk membuka Google Maps.
2. Buka Akun, ketuk foto profil, Ambil Foto, izinkan kamera, jepret, lalu Gunakan Foto.
3. Tutup aplikasi lalu buka lagi. Foto masih ada karena tersimpan sebagai file.

Peta di dalam aplikasi membutuhkan API key Google Maps saat APK dibuat. Tanpa key, aplikasi menampilkan keterangan pengganti dan daftar TPS tetap bisa dipakai.

### Pertanyaan yang mungkin diajukan

**1. Bagaimana alur izin yang benar?**

Jelaskan kegunaannya, minta izin, lalu cek hasilnya. Jika diizinkan, fitur berjalan. Jika ditolak tetapi masih boleh bertanya, sediakan tombol coba lagi. Jika `canAskAgain` bernilai false, arahkan ke Pengaturan HP.

**2. Mengapa foto disalin dengan expo-file-system?**

Hasil kamera dan galeri berada di folder cache yang bisa dihapus sistem kapan saja. Foto disalin ke `Paths.document` agar tetap ada. SecureStore hanya menyimpan nama filenya.

**3. Bagaimana jarak TPS dihitung?**

Memakai rumus Haversine di `utils/distance.ts`. Hasilnya jarak garis lurus, jadi bisa lebih pendek daripada jarak jalan di Google Maps.

**4. Apa beda expo-camera dan expo-image-picker?**

expo-camera menampilkan kamera di dalam layar buatan kita, jadi tombol dan pratinjaunya kita atur. expo-image-picker membuka galeri bawaan HP untuk memilih foto yang sudah ada.

**5. Apa yang terjadi jika GPS dimatikan?**

`getCurrentPosition` gagal, lalu `readLocation` mengembalikan status "error" beserta pesannya. Layar menampilkan pesan dan tombol Coba Lagi, aplikasi tidak tertutup.

### Latihan live code

**Latihan 5.1: Kamera belakang sebagai bawaan**

Di [hooks/useCameraCapture.ts](hooks/useCameraCapture.ts#L27) baris 27, cari:

```tsx
useState<CameraType>("front")
```

Ganti menjadi:

```tsx
useState<CameraType>("back")
```

Hasil: kamera terbuka langsung memakai kamera belakang.

**Latihan 5.2: Menaikkan akurasi lokasi**

Di [services/LocationService.ts](services/LocationService.ts#L29) baris 29, cari:

```tsx
Location.Accuracy.Balanced
```

Ganti menjadi:

```tsx
Location.Accuracy.High
```

Hasil: posisi lebih teliti, tetapi memakan waktu dan baterai lebih banyak.

**Latihan 5.3: Hanya menampilkan TPS dalam 5 km**

Di [app/(app)/location.tsx](app/%28app%29/location.tsx#L67) baris 67, cari:

```tsx
  const nearestId = nearest?.id ?? null;
```

Ganti menjadi:

```tsx
  const nearestId = nearest?.id ?? null;
  // Sebelum posisi diketahui (null), semua TPS tetap tampil.
  const visiblePoints = rankedPoints.filter(
    (point) => point.distanceKm === null || point.distanceKm <= 5,
  );
```

Di [app/(app)/location.tsx](app/%28app%29/location.tsx#L115) baris 115, cari:

```tsx
Bank sampah dan TPS ({rankedPoints.length})
```

Ganti menjadi:

```tsx
TPS dalam 5 km ({visiblePoints.length})
```

Di [app/(app)/location.tsx](app/%28app%29/location.tsx#L119) baris 119, cari:

```tsx
{rankedPoints.map((point) => (
```

Ganti menjadi:

```tsx
{visiblePoints.map((point) => (
```

Hasil: daftar hanya berisi TPS yang jaraknya paling jauh 5 km. Dari luar Malang, daftarnya bisa kosong.

## 7. Modul 6: Notifikasi

**Syarat:** izin, channel Android, notifikasi lokal dan terjadwal, token push, listener dengan cleanup, serta membuka layar tujuan saat foreground, background, dan cold start.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Handler foreground | [lib/notificationService.ts](lib/notificationService.ts#L15) | `setNotificationHandler()` baris 15 | Banner tetap muncul walau aplikasi sedang dibuka. |
| Channel Android | [lib/notificationService.ts](lib/notificationService.ts#L55) | `ensureChannel()` baris 55 | Android 8 ke atas wajib memakai channel. HIGH membuat banner muncul. |
| Izin | [lib/notificationService.ts](lib/notificationService.ts#L84) | `ensurePermission()` baris 84 | Cek izin dulu, minta hanya jika belum ada. |
| Notifikasi instan | [lib/notificationService.ts](lib/notificationService.ts#L98) | `sendNow()` baris 98 | Langsung tampil. |
| Terjadwal | [lib/notificationService.ts](lib/notificationService.ts#L105) | `sendInSeconds()` baris 105 | Tampil setelah sekian detik. |
| Harian | [lib/notificationService.ts](lib/notificationService.ts#L120) | `scheduleDaily()` baris 120 | ID tetap, jadi tidak pernah dobel. |
| Batal | [lib/notificationService.ts](lib/notificationService.ts#L134) | `cancelById()` baris 134 | Membatalkan satu jadwal. `cancelAll` membatalkan semuanya. |
| Token push | [lib/notificationService.ts](lib/notificationService.ts#L164) | `getPushToken()` baris 164 | Alamat HP untuk menerima push. Membutuhkan projectId EAS dan Firebase. |
| Sesuai tema aplikasi | [lib/notificationService.ts](lib/notificationService.ts#L147) | `notifyDepositSaved()` baris 147 | Muncul setelah setoran baru tersimpan. |
| Daftar tujuan yang boleh | [lib/notificationRouting.ts](lib/notificationRouting.ts#L4) | `ALLOWED_ROUTES` baris 4 | Hanya layar di daftar ini yang bisa dibuka dari notifikasi. |
| Memilih tujuan | [lib/notificationRouting.ts](lib/notificationRouting.ts#L21) | `getNotificationRoute()` baris 21 | Tujuan kosong atau tidak dikenal selalu menjadi Beranda. |
| Foreground | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L44) | `addNotificationReceivedListener` baris 44 | Notifikasi masuk saat aplikasi dibuka. |
| Background | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L49) | `addNotificationResponseReceivedListener` baris 49 | Notifikasi diketuk saat aplikasi di latar belakang. |
| Cold start | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L52) | `getLastNotificationResponse()` baris 52 | Membaca ketukan yang membuka aplikasi dari keadaan tertutup. |
| Cleanup | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L55) | `remove()` baris 55 | Listener dilepas saat tidak dipakai lagi. |

**Urutan saat notifikasi diketuk**

1. Notifikasi membawa `data: { screen: "/location" }`.
2. Observer menerima ketukan dan memastikan ketukan yang sama tidak diproses dua kali.
3. `getNotificationRoute` memeriksa tujuan, lalu menyimpannya di state `pending`.
4. Setelah sesi siap dan pengguna sudah login, `router.replace(pending)` dijalankan.

**Cara mendemokan:** ikuti [bab 10](#10-langkah-uji-notifikasi), minimal Uji 1, 2, dan 3.

### Pertanyaan yang mungkin diajukan

**1. Apa beda foreground, background, dan cold start?**

Foreground: aplikasi sedang terbuka, banner diatur handler. Background: aplikasi masih hidup di belakang, ketukan diterima listener. Cold start: aplikasi sudah mati, jadi ketukan dibaca dengan `getLastNotificationResponse()` saat aplikasi mulai.

**2. Mengapa tidak langsung pindah layar begitu diketuk?**

Saat cold start, sesi Supabase belum selesai dimuat dan Stack belum tampil. Pengguna yang belum login juga harus login dulu. Jadi tujuannya disimpan di `pending` dan dibuka setelah semuanya siap.

**3. Mengapa ID channel memakai `letcycle-reminders-v2`?**

Setelah channel dibuat, tingkat kepentingannya hanya bisa diubah pengguna di Pengaturan, tidak lewat kode. Agar HIGH berlaku, dibuat channel dengan ID baru.

**4. Apa beda notifikasi lokal dan push?**

Notifikasi lokal dibuat oleh aplikasi di HP itu sendiri dan tidak membutuhkan internet. Push dikirim dari server lewat Expo dan Firebase ke token HP tersebut.

**5. Bagaimana jika data notifikasi berisi tujuan yang salah?**

Tujuan tidak pernah dipakai mentah. Hanya rute di `ALLOWED_ROUTES` yang diterima. Nilai lain, termasuk `/admin` atau alamat web, membuka Beranda.

### Latihan live code

**Latihan 6.1: Pengingat harian pukul 07.30**

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L82) baris 82, cari:

```tsx
        label="Pengingat harian 20.00"
        onPress={() => void run(() => scheduleDaily(20, 0), "Pengingat harian 20.00 aktif.")}
```

Ganti menjadi:

```tsx
        label="Pengingat harian 07.30"
        onPress={() => void run(() => scheduleDaily(7, 30), "Pengingat harian 07.30 aktif.")}
```

Hasil: setelah tombol ditekan, jadwal harian tetap satu dan berbunyi pukul 07.30.

**Latihan 6.2: Mengubah layar tujuan**

Di [lib/notificationService.ts](lib/notificationService.ts#L30) baris 30, cari:

```tsx
    body: "Pisahkan plastik, kertas, dan organik sebelum dibuang.",
    screen: "/",
```

Ganti menjadi:

```tsx
    body: "Pisahkan plastik, kertas, dan organik sebelum dibuang.",
    screen: "/marketplace",
```

Hasil: notifikasi "Ayo pilah sampahmu" yang diketuk membuka Marketplace.

**Latihan 6.3: Menambah nilai rupiah di notifikasi setoran**

Di [lib/notificationService.ts](lib/notificationService.ts#L149) baris 149, cari:

```tsx
  points: number,
): Promise<void> {
```

Ganti menjadi:

```tsx
  points: number,
  amountText: string,
): Promise<void> {
```

Di [lib/notificationService.ts](lib/notificationService.ts#L155) baris 155, cari:

```tsx
kamu dapat ${points} poin.`
```

Ganti menjadi:

```tsx
kamu dapat ${points} poin senilai ${amountText}.`
```

Di [components/home/data-sections.tsx](components/home/data-sections.tsx#L393) baris 393, cari:

```tsx
notifyDepositSaved(formatKg(weight), payload.points)
```

Ganti menjadi:

```tsx
notifyDepositSaved(formatKg(weight), payload.points, `Rp ${formatNumber(payload.amount)}`)
```

Hasil: notifikasi setoran berbunyi "... kamu dapat 25 poin senilai Rp 10.000."

## 8. Autentikasi dan role

Role disimpan di tabel `profiles`. Pendaftar baru selalu mendapat role `user`. Role hanya bisa diubah lewat SQL Editor Supabase, tidak dari aplikasi.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Memuat role | [context/AuthContext.tsx](context/AuthContext.tsx#L19) | `readProfile()` baris 19 | Mengambil username dan role dari tabel profiles. |
| isAdmin | [context/AuthContext.tsx](context/AuthContext.tsx#L101) | `isAdmin` baris 101 | Bernilai true hanya jika profil milik akun ini berperan admin. |
| Menjaga Panel Admin | [app/(app)/admin.tsx](app/%28app%29/admin.tsx#L20) | `AdminScreen()` baris 20 | Bukan admin langsung diarahkan ke Beranda. |
| Tombol khusus admin | [components/home/data-sections.tsx](components/home/data-sections.tsx#L251) | `CategoriesSection()` baris 251 | Tombol kelola hanya tampil jika `editable` diisi, yaitu di Panel Admin. |
| Hapus barang | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L226) | `canDelete()` baris 226 | Pemilik atau admin saja. |
| Pemeriksa di database | [supabase/migrations/20270102000000_add_roles_and_policies.sql](supabase/migrations/20270102000000_add_roles_and_policies.sql#L72) | `is_admin()` baris 72 | Dipakai kebijakan RLS untuk memeriksa role. |
| Profil pendaftar baru | [supabase/migrations/20270102000000_add_roles_and_policies.sql](supabase/migrations/20270102000000_add_roles_and_policies.sql#L27) | `create_profile_for_new_user()` baris 27 | Trigger yang membuat profil otomatis dengan role user. |

| Hal | Sebelum login | User | Admin |
|---|---|---|---|
| Layar yang terbuka | Hanya login dan daftar | 5 tab, detail barang, notifikasi, token push | Sama, ditambah Panel Admin |
| Kategori dan harga | Tidak bisa | Membaca | Menambah, mengubah, menghapus |
| Tempat pengumpulan | Tidak bisa | Membaca di tab Lokasi | Menambah, mengubah, menghapus |
| Setoran | Tidak bisa | Mengelola miliknya | Mengelola miliknya, membaca semua |
| Jualan | Tidak bisa | Membaca semua, mengelola miliknya | Sama, ditambah menghapus milik siapa pun |
| Profil | Tidak bisa | Membaca miliknya | Membaca semua |
| Membuka `/admin` | Ke layar login | Kembali ke Beranda | Terbuka |

Ada dua lapis penjagaan. Aplikasi menyembunyikan tombol dan layar agar tampilan rapi. RLS di database menolak permintaan yang tidak diizinkan, dan inilah penjagaan yang sebenarnya.

Mengubah role menjadi admin: jalankan query A di bagian akhir file migrasi, lalu keluar dan masuk lagi di aplikasi.

## 9. Urutan demo 4 menit

Siapkan dulu: sudah login sebagai User, izin lokasi dan notifikasi aktif, dan sudah ada minimal satu setoran. Catat juga akun admin.

| Waktu | Yang dilakukan | Yang dijelaskan |
|---|---|---|
| 0.00-0.30 | Tunjukkan Beranda dan 5 tab | Tujuan aplikasi, sesi tersimpan (Modul 4), navigasi (Modul 2) |
| 0.30-1.10 | Tab Setoran: catat 2,5 kg, ketuk notifikasinya | CRUD (Modul 4) dan notifikasi lokal (Modul 6) |
| 1.10-1.40 | Tab Marketplace: cari, Lihat Detail, Kembali | API (Modul 3), `push` dan `back` (Modul 2) |
| 1.40-2.10 | Tab Lokasi: TPS terdekat dan Rute | Izin dan lokasi (Modul 5) |
| 2.10-2.35 | Akun: ganti foto dengan kamera | Kamera dan penyimpanan file (Modul 5) |
| 2.35-3.05 | Keluar, lalu masuk sebagai Admin | Role dan data yang ikut berganti |
| 3.05-3.35 | Panel Admin: tambah kategori, lihat semua setoran | RLS |
| 3.35-4.00 | Notifikasi 10 detik, tekan Home, ketuk notifikasinya | Background (Modul 6) |

## 10. Langkah uji notifikasi

### Persiapan

1. Uji lokal bisa memakai Expo Go atau APK. Uji push **harus memakai APK**, karena Expo Go di Android tidak mendukung push sejak SDK 53.
2. Buat APK dengan `eas build --profile preview --platform android`, copot versi lama, lalu pasang yang baru.
3. Di HP, buka Pengaturan, Aplikasi, **LetCycle**. Aktifkan semua notifikasi dan atur baterai menjadi Tanpa batasan. Pada Xiaomi, Oppo, Vivo, dan Realme aktifkan juga Autostart.
4. Masuk ke aplikasi, buka **Akun**, lalu **Notifikasi** (atau ketuk lonceng di Beranda). Ketuk Kirim sekarang dan pilih Izinkan.

### Notifikasi lokal dan terjadwal

| No | Kondisi | Langkah | Hasil yang benar |
|---|---|---|---|
| 1 | Aplikasi terbuka | Kirim sekarang, lalu ketuk banner | Membuka Beranda |
| 2 | Latar belakang | Kirim 10 detik lagi, tekan tombol Home, tunggu, lalu ketuk | Membuka Lokasi TPS |
| 3 | Tertutup | Kirim 10 detik lagi, geser aplikasi dari recent apps, tunggu, lalu ketuk | Aplikasi mulai dari awal lalu membuka Lokasi TPS satu kali |
| 4 | Harian | Ketuk Pengingat harian 20.00 dua kali | Daftar Terjadwal tetap berisi satu pengingat harian |
| 5 | Batal satu | Ketuk Batal pada satu jadwal | Hanya jadwal itu yang hilang |
| 6 | Batal semua | Ketuk Batalkan semua | Terjadwal (0) |
| 7 | Setoran baru | Tab Setoran, catat 2,5 kg | Muncul "Setoran berhasil dicatat", diketuk membuka Setoran |
| 8 | Ubah setoran | Ubah beratnya lalu simpan | Tidak ada notifikasi |

### Push lewat expo.dev/notifications

1. Di HP, buka **Akun**, **Token Push**, lalu ketuk Ambil Expo Push Token. Tekan lama untuk menyalin.
2. Di laptop, buka https://expo.dev/notifications.
3. Isi **Recipient** dengan token lengkap termasuk `ExponentPushToken[` dan `]`, lalu isi judul dan pesan.
4. Isi **Channel ID** dengan `default`.
5. Isi **Data (JSON)** sesuai tabel, lalu kirim.

| No | Kondisi | Data | Hasil yang benar |
|---|---|---|---|
| 9 | Aplikasi terbuka | `{"screen":"/marketplace"}` | Banner muncul, diketuk membuka Marketplace |
| 10 | Latar belakang | `{"screen":"/account"}` | Membuka Akun |
| 11 | Tertutup | `{"screen":"/location"}` | Aplikasi mulai lalu membuka Lokasi TPS |
| 12 | Belum login dan tertutup | `{"screen":"/marketplace"}` | Layar login dulu, setelah masuk langsung ke Marketplace |
| 13 | Data kosong | (kosong) | Membuka Beranda |
| 14 | Tujuan tidak dikenal | `{"screen":"/admin"}` | Membuka Beranda, aplikasi tidak error |

Cadangan jika situs Expo bermasalah, jalankan di PowerShell:

```powershell
$body = @{
  to = "ExponentPushToken[TOKEN_KAMU]"
  title = "Tes LetCycle"
  body = "Ketuk untuk membuka layar"
  channelId = "default"
  data = @{ screen = "/marketplace" }
} | ConvertTo-Json
Invoke-RestMethod -Uri "https://exp.host/--/api/v2/push/send" -Method Post -ContentType "application/json" -Body $body
```

### Jika bermasalah

| Masalah | Solusi |
|---|---|
| Dialog izin tidak muncul | Izin pernah ditolak. Aktifkan manual di Pengaturan HP |
| Tidak ada notifikasi saat aplikasi ditutup | Aktifkan Autostart dan baterai Tanpa batasan |
| Notifikasi masuk panel tanpa banner | Cek channel di Pengaturan HP, atau copot lalu pasang ulang aplikasi |
| Selalu membuka Beranda | Periksa JSON: harus memakai kutip ganda dan rutenya ada di `ALLOWED_ROUTES` |
| "projectId EAS belum ada" | Build ulang APK setelah `eas init` |
| "Firebase (FCM) belum dipasang" | Pastikan `google-services.json` ada di akar proyek dan kunci FCM V1 terpasang di EAS, lalu build ulang |
| Expo Go tidak tersambung | Jalankan `npx expo start --tunnel` |
