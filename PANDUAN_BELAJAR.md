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
8. [Alur toko dan pesanan](#8-alur-toko-dan-pesanan)
9. [Setoran, role, dan cara menjadi admin](#9-setoran-role-dan-cara-menjadi-admin)
10. [Urutan demo 5 menit](#10-urutan-demo-5-menit)
11. [Langkah uji notifikasi](#11-langkah-uji-notifikasi)

## 1. Daftar fitur

| Fitur | Letak di aplikasi | File utama |
|---|---|---|
| Daftar dan masuk | Layar login | [app/(auth)/login.tsx](app/%28auth%29/login.tsx), [context/AuthContext.tsx](context/AuthContext.tsx) |
| Navigasi 5 tab | Bagian bawah layar | [components/home/bottom-nav.tsx](components/home/bottom-nav.tsx), [app/_layout.tsx](app/_layout.tsx) |
| Total kg, nilai, setoran menunggu, barang terbaru, berita | Beranda | [app/(app)/index.tsx](app/%28app%29/index.tsx), [components/home/HomeHero.tsx](components/home/HomeHero.tsx), [components/home/NewsSection.tsx](components/home/NewsSection.tsx) |
| Peta, tempat setor terdekat, rute, Setor di sini | Tab Lokasi | [app/(app)/location.tsx](app/%28app%29/location.tsx) |
| Cari, filter, urutan, dan favorit | Tab Marketplace | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx), [components/shop/ProductCard.tsx](components/shop/ProductCard.tsx) |
| Detail barang dan halaman toko | Ketuk barang, lalu ketuk nama tokonya | [app/(app)/product/\[id\].tsx](app/%28app%29/product/%5Bid%5D.tsx), [app/(app)/store/\[id\].tsx](app/%28app%29/store/%5Bid%5D.tsx) |
| Keranjang dan checkout | Ikon keranjang, atau Beli sekarang | [app/(app)/cart.tsx](app/%28app%29/cart.tsx), [app/(app)/checkout.tsx](app/%28app%29/checkout.tsx) |
| Pesanan saya dan kode ambil | Akun > Pesanan saya | [app/(app)/orders.tsx](app/%28app%29/orders.tsx), [app/(app)/order/\[id\].tsx](app/%28app%29/order/%5Bid%5D.tsx) |
| Buka toko dan atur toko | Akun > Toko saya, atau ajakan di Marketplace | [app/(app)/store-form.tsx](app/%28app%29/store-form.tsx) |
| Toko saya: barang dan pesanan masuk | Akun > Toko saya | [app/(app)/my-store.tsx](app/%28app%29/my-store.tsx), [components/shop/StoreOrderCard.tsx](components/shop/StoreOrderCard.tsx) |
| Jual dan ubah barang | Toko saya > Tambah barang | [app/(app)/sell.tsx](app/%28app%29/sell.tsx) |
| Catat, ubah, dan batalkan setoran | Tab Setoran | [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx), [app/(app)/deposit-form.tsx](app/%28app%29/deposit-form.tsx) |
| Level dari poin | Tab Akun | [app/(app)/account.tsx](app/%28app%29/account.tsx), [constants/levels.ts](constants/levels.ts) |
| Ubah profil, foto profil, kata sandi | Tab Akun | [app/(app)/edit-profile.tsx](app/%28app%29/edit-profile.tsx), [app/camera.tsx](app/camera.tsx), [app/(app)/password.tsx](app/%28app%29/password.tsx) |
| Pengingat setor harian | Akun > Pengingat setor | [app/(app)/reminder.tsx](app/%28app%29/reminder.tsx) |
| Panel admin: Setoran, Kategori, Tempat, Berita, Uji | Akun > Panel admin (khusus admin) | [app/(app)/admin.tsx](app/%28app%29/admin.tsx), [components/admin/DepositsPanel.tsx](components/admin/DepositsPanel.tsx) |
| Notifikasi lokal dan token push | Panel admin > Uji | [app/(app)/local.tsx](app/%28app%29/local.tsx), [app/(app)/push.tsx](app/%28app%29/push.tsx) |

## 2. Modul 1: TypeScript, komponen, dan styling

**Syarat:** fungsi buatan sendiri, loop, type dan interface, array of object, serta tiga cara styling (inline, internal, external).

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Fungsi buatan sendiri | [utils/format.ts](utils/format.ts#L17) | `formatRupiah()` baris 17 | Mengubah 85000 menjadi "Rp85.000". |
| Fungsi buatan sendiri | [utils/distance.ts](utils/distance.ts#L15) | `haversineKm()` baris 15 | Menghitung jarak garis lurus dua titik di bumi. |
| Array of object | [constants/levels.ts](constants/levels.ts#L2) | `levels` baris 2 | Empat level, tiap isinya punya nama dan batas poin. |
| Loop `for` | [constants/levels.ts](constants/levels.ts#L12) | `getLevelIndex()` baris 12 | Mencari level tertinggi yang poinnya sudah cukup. |
| Loop `for` | [utils/format.ts](utils/format.ts#L68) | `getPickupDays()` baris 68 | Membuat tiga pilihan tanggal ambil. |
| Loop `for...of` | [app/(app)/cart.tsx](app/%28app%29/cart.tsx#L28) | `groupByStore()` baris 28 | Mengelompokkan isi keranjang per toko. |
| Loop `for...of` | [components/FormModal.tsx](components/FormModal.tsx#L52) | `check()` baris 52 | Memeriksa isian satu per satu, berhenti di kesalahan pertama. |
| Loop `map` | [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L100) | `shown.map()` baris 100 | Satu kartu dibuat untuk tiap setoran. |
| Loop `FlatList` | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L134) | `FlatList` baris 134 | Hanya menggambar barang yang terlihat, cocok untuk daftar panjang. |
| `interface` | [types/home.ts](types/home.ts#L23) | `DepositRow` baris 23 | Bentuk satu baris setoran dari Supabase. |
| `type` | [types/location.ts](types/location.ts#L19) | `LocationStatus` baris 19 | Hanya boleh salah satu dari teks yang ditulis. |
| Inline style | [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L71) | `style={{ ... }}` baris 71 | Ditulis langsung di komponen, untuk gaya kecil yang dipakai sekali. |
| Inline style | [app/_layout.tsx](app/_layout.tsx#L46) | `layar memuat` baris 46 | Posisi tengah saat sesi diperiksa. |
| Internal style | [components/home/bottom-nav.tsx](components/home/bottom-nav.tsx#L70) | `StyleSheet.create()` baris 70 | Gaya ditulis di bagian bawah file yang sama. |
| Internal style | [app/(auth)/login.tsx](app/%28auth%29/login.tsx#L142) | `StyleSheet.create()` baris 142 | Gaya yang hanya dipakai layar login. |
| External style | [styles/common.ts](styles/common.ts#L5) | `commonStyles` baris 5 | Gaya bersama di file terpisah, lalu diimpor banyak layar. |
| External style | [styles/marketplace.ts](styles/marketplace.ts#L6) | `marketplaceStyles` baris 6 | Gaya layar Marketplace di file sendiri. |

**Cara mendemokan**

1. Buka tab Akun. Level dihitung dari poin memakai loop `for` di `getLevelIndex()`.
2. Buka keranjang berisi barang dari dua toko. Pengelompokannya dibuat `for...of` di `groupByStore()`.
3. Buka tab Marketplace dan gulir daftarnya (`FlatList`).
4. Tunjukkan `styles/marketplace.ts` (external), bagian bawah `bottom-nav.tsx` (internal), dan `deposits.tsx` (inline).

### Pertanyaan yang mungkin diajukan

**1. Apa beda `type` dan `interface`?**

Keduanya menjelaskan bentuk data. `interface` cocok untuk object dan bisa diwariskan dengan `extends`. `type` juga bisa membuat gabungan pilihan, contohnya `LocationStatus` yang hanya boleh berisi beberapa teks tertentu.

**2. Apa beda inline, internal, dan external style?**

Inline ditulis di dalam komponen (`style={{ ... }}`). Internal memakai `StyleSheet.create` di file yang sama. External ditaruh di file lain, yaitu folder `styles/`, lalu diimpor. External dipakai kalau gaya yang sama dibutuhkan banyak layar.

**3. Kapan memakai `map` dan kapan `FlatList`?**

`map` menggambar semua isi sekaligus, cocok untuk daftar pendek. `FlatList` hanya menggambar yang terlihat di layar, jadi lebih ringan untuk daftar panjang seperti barang Marketplace.

**4. Mengapa setiap item perlu `key`?**

React memakai `key` untuk mengenali item mana yang berubah, ditambah, atau dihapus. Kami memakai `id` karena unik dan tidak berubah.

**5. Mengapa di `FormModal` memakai `for...of`, bukan `forEach`?**

`for...of` bisa dihentikan dengan `return` begitu menemukan satu kesalahan. `forEach` tidak bisa dihentikan di tengah jalan.

### Latihan live code

**Latihan 1.1: Mengubah isi array of object**

Di [constants/levels.ts](constants/levels.ts#L4) baris 4, cari:

```tsx
{ name: "Peduli", minPoints: 100 }
```

Ganti menjadi:

```tsx
{ name: "Peduli", minPoints: 50 }
```

Hasil: di tab Akun, batas level Peduli menjadi 50 dan sisa poinnya ikut berubah.

**Latihan 1.2: Membuat fungsi sendiri untuk rata-rata berat**

Di [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L25) baris 25, cari:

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

Di [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L84) baris 84, cari:

```tsx
      <ChipRow options={FILTERS} value={filter} onChange={setFilter} />
```

Ganti menjadi:

```tsx
      <AppText>
        Rata-rata {formatKg(averageKg(totals.kg, deposits.filter((d) => d.status === "selesai").length))}
      </AppText>
      <ChipRow options={FILTERS} value={filter} onChange={setFilter} />
```

Hasil: tab Setoran menampilkan rata-rata berat dari setoran yang selesai.

**Latihan 1.3: Mengubah external style**

Di [styles/marketplace.ts](styles/marketplace.ts#L30) baris 30, cari:

```tsx
    overflow: "hidden",
    backgroundColor: colors.accent,
```

Ganti menjadi:

```tsx
    overflow: "hidden",
    backgroundColor: colors.yellow,
```

Hasil: kotak ajakan di Marketplace menjadi kuning.

## 3. Modul 2: Hooks dan navigasi

**Syarat:** useState, useEffect dan cleanup, useMemo, useRef, useContext, `_layout.tsx`, Stack.Screen, push, back, replace, canGoBack, dan dynamic route.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| `useState` | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L42) | `MarketplaceScreen()` baris 42 | Menyimpan teks pencarian. Layar digambar ulang saat nilainya berubah. |
| `useEffect` dan cleanup | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L50) | `debounce pencarian` baris 50 | Menunggu 300 ms, lalu `clearTimeout` membatalkan timer lama. |
| `useMemo` | [app/(app)/marketplace.tsx](app/%28app%29/marketplace.tsx#L59) | `results` baris 59 | Filter dihitung ulang hanya jika data, kata kunci, kategori, favorit, atau urutan berubah. |
| `useRef` | [app/(app)/location.tsx](app/%28app%29/location.tsx#L48) | `mapRef, scrollRef` baris 48 | Memegang peta dan ScrollView agar bisa digerakkan dari kode. |
| `useRef` tanpa render | [hooks/useSubmit.ts](hooks/useSubmit.ts#L6) | `running` baris 6 | Mengunci tombol seketika supaya ketukan ganda tidak membuat dua pesanan. |
| `useContext` | [context/AuthContext.tsx](context/AuthContext.tsx#L119) | `useAuth()` baris 119 | Mengambil data login dari mana saja tanpa mengoper props. |
| Hook buatan sendiri | [hooks/useLoad.ts](hooks/useLoad.ts#L11) | `useLoad()` baris 11 | State memuat, gagal, dan coba lagi untuk semua layar daftar. |
| Provider | [app/_layout.tsx](app/_layout.tsx#L105) | `RootLayout()` baris 105 | Semua provider dipasang satu kali di sini. |
| `Stack.Screen` | [app/_layout.tsx](app/_layout.tsx#L65) | `RootNavigator()` baris 65 | Mendaftarkan layar beserta judulnya. |
| `router.replace` | [components/home/bottom-nav.tsx](components/home/bottom-nav.tsx#L27) | `openTab()` baris 27 | Berpindah tab tanpa menumpuk riwayat. |
| `router.push` | [components/shop/ProductCard.tsx](components/shop/ProductCard.tsx#L37) | `ProductCard()` baris 37 | Menumpuk halaman detail di atas Marketplace. |
| `router.back` dan `canGoBack` | [components/ui/ScreenHeader.tsx](components/ui/ScreenHeader.tsx#L12) | `useGoBack()` baris 12 | Kembali jika ada riwayat. Jika tidak ada, buka layar cadangan. |
| Dynamic route | [app/(app)/product/\[id\].tsx](app/%28app%29/product/%5Bid%5D.tsx#L30) | `useLocalSearchParams()` baris 30 | Nama file `[id].tsx` membuat semua barang memakai satu file. |
| Route guard | [app/_layout.tsx](app/_layout.tsx#L34) | `useEffect di RootNavigator()` baris 34 | Pengguna yang belum login diarahkan ke layar login. |

**Cara mendemokan**

1. Ketik di pencarian Marketplace. Hasil berubah sesaat setelah berhenti mengetik (debounce).
2. Ketuk sebuah barang (`push`), lalu tombol Kembali (`back`).
3. Pindah antar tab (`replace`). Tombol kembali di HP tidak menelusuri semua tab yang pernah dibuka.
4. Di tab Lokasi, ketuk salah satu tempat lain. Peta bergerak dan layar naik ke atas lewat `useRef`.

### Pertanyaan yang mungkin diajukan

**1. Apa beda `push` dan `replace`?**

`push` menumpuk layar baru, jadi bisa kembali dengan `back`. `replace` mengganti layar sekarang, jadi layar lama tidak ada di riwayat. Detail barang memakai `push`, tab memakai `replace`. Setelah checkout juga memakai `replace`, supaya tombol kembali tidak membuka form yang sudah dikirim.

**2. Mengapa perlu `canGoBack`?**

Halaman detail bisa dibuka langsung lewat tautan atau notifikasi, jadi belum tentu ada layar sebelumnya. Kalau tidak ada riwayat, `back()` tidak punya tujuan, sehingga kami memakai `replace` ke layar cadangan.

**3. Apa fungsi cleanup pada `useEffect`?**

Cleanup adalah fungsi yang dikembalikan oleh effect. Ia berjalan sebelum effect diulang dan saat layar ditutup. Contohnya membatalkan timer dengan `clearTimeout` dan melepas listener notifikasi dengan `remove()`.

**4. Apa beda `useRef` dan `useState`?**

Mengubah state membuat layar digambar ulang. Mengubah `ref.current` tidak, dan nilainya berubah saat itu juga. Karena itu `useSubmit` memakai ref untuk menolak ketukan kedua.

**5. Mengapa memakai Context, bukan props?**

Data login, setoran, dan keranjang dibutuhkan banyak layar. Dengan Context, tiap layar cukup memanggil `useAuth()`, `useHomeData()`, atau `useShop()`.

### Latihan live code

**Latihan 2.1: Tombol tampil dan sembunyi dengan `useState`**

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L29) baris 29, cari:

```tsx
  const [status, setStatus] = useState("");
```

Ganti menjadi:

```tsx
  const [status, setStatus] = useState("");
  const [showHelp, setShowHelp] = useState(true);
```

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L51) baris 51, cari:

```tsx
      <AppText color={colors.muted}>Ketuk notifikasi untuk membuka layar tujuannya.</AppText>
```

Ganti menjadi:

```tsx
      <Button
        kind="outline"
        label={showHelp ? "Sembunyikan bantuan" : "Tampilkan bantuan"}
        onPress={() => setShowHelp((value) => !value)}
      />
      {showHelp ? <AppText color={colors.muted}>Ketuk notifikasi untuk membuka layar tujuannya.</AppText> : null}
```

Hasil: di Panel admin > Uji > Notifikasi lokal, tombol baru menyembunyikan dan menampilkan kalimat bantuan.

**Latihan 2.2: Jam berjalan dengan `useEffect` dan cleanup**

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L24) baris 24, cari:

```tsx
import { useState } from "react";
```

Ganti menjadi:

```tsx
import { useEffect, useState } from "react";
```

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L30) baris 30, cari:

```tsx
  const scheduled = data ?? [];
```

Ganti menjadi:

```tsx
  const scheduled = data ?? [];
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer); // cleanup: hentikan saat layar ditutup
  }, []);
```

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L50) baris 50, cari:

```tsx
      <ScreenHeader title="Notifikasi lokal" fallback="/account" />
```

Ganti menjadi:

```tsx
      <ScreenHeader title="Notifikasi lokal" fallback="/account" />
      <AppText>Sekarang {now.toLocaleTimeString()}</AppText>
```

Hasil: layar Notifikasi lokal menampilkan jam yang berubah setiap detik.

**Latihan 2.3: Tombol baru yang membuka layar lain dengan `push`**

Di [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L84) baris 84, cari:

```tsx
      <ChipRow options={FILTERS} value={filter} onChange={setFilter} />
```

Ganti menjadi:

```tsx
      <Button kind="outline" label="Lihat tempat setor" onPress={() => router.push("/location")} />
      <ChipRow options={FILTERS} value={filter} onChange={setFilter} />
```

Hasil: tab Setoran punya tombol ke Lokasi. Karena memakai `push`, tombol kembali di HP membawa ke Setoran lagi.

## 4. Modul 3: Asynchronous dan API

**Syarat:** Promise buatan sendiri, resolve dan reject, fetch, `.then`, async/await, Promise.all, dan interface untuk data API.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| `new Promise`, `resolve`, `reject` | [services/api.ts](services/api.ts#L3) | `withTimeout()` baris 3 | `resolve` untuk data yang berhasil, `reject` untuk kesalahan atau server yang terlalu lambat. |
| Rantai `.then`, `.catch`, `.finally` | [services/api.ts](services/api.ts#L9) | `withTimeout()` baris 9 | Meneruskan hasil, meneruskan kesalahan, lalu mematikan timer. |
| `.then` dan `Promise.reject` | [services/newsService.ts](services/newsService.ts#L15) | `fetchNewsById()` baris 15 | Mencari satu berita. Ditolak jika beritanya sudah dihapus. |
| `Promise.all` dengan `await` | [context/HomeDataContext.tsx](context/HomeDataContext.tsx#L53) | `fetchAll()` baris 53 | Tempat setor, kategori, dan setoran diminta bersamaan. |
| `Promise.all` dengan `await` | [context/ShopContext.tsx](context/ShopContext.tsx#L38) | `readShop()` baris 38 | Toko, keranjang, dan favorit dibaca bersamaan. |
| `async/await` | [services/orderService.ts](services/orderService.ts#L44) | `createOrder()` baris 44 | Menunggu jawaban Supabase, lalu mengembalikan id pesanan. |
| `fetch` ke API | [services/pushService.ts](services/pushService.ts#L52) | `sendPush()` baris 52 | Mengirim JSON ke server push Expo, lalu memeriksa `response.ok`. |
| Interface data API | [types/news.ts](types/news.ts#L2) | `News` baris 2 | Bentuk satu baris berita dari Supabase. |
| Memuat, gagal, dan coba lagi | [hooks/useLoad.ts](hooks/useLoad.ts#L22) | `useLoad()` baris 22 | `.then` mengisi data, `.catch` mengisi pesan, `.finally` mematikan tanda memuat. |

**Cara mendemokan**

1. Buka Beranda. Tulisan "Memuat berita..." tampil saat Promise belum selesai.
2. Ketuk salah satu berita. Isinya dari tabel `news` di Supabase, yang ditulis admin di Panel admin > Berita.
3. Matikan internet, lalu buka ulang aplikasi. Pesan gagal dan tombol Coba lagi muncul. Nyalakan internet, lalu ketuk Coba lagi.

### Pertanyaan yang mungkin diajukan

**1. Mengapa fungsi `async` mengembalikan Promise? Apa beda `return` dan `resolve`?**

Fungsi `async` selalu dibungkus Promise. Nilai `return` menjadi hasil suksesnya. `resolve` dipakai kalau kita membuat Promise sendiri dengan `new Promise`, seperti di `withTimeout`.

**2. Apa beda `.then` dan `await`?**

Keduanya menunggu Promise. `.then` memakai rantai fungsi (`newsService`), `await` membuat kode terbaca berurutan (`orderService`). Kesalahan ditangani `.catch` pada rantai, dan `try/catch` pada `await`.

**3. `Promise.all` gagal kalau satu saja gagal. Apa akibatnya di aplikasi ini?**

Kalau kategori gagal dimuat, seluruh `Promise.all` di `HomeDataContext` ditolak dan layar menampilkan pesan gagal dengan tombol Coba lagi. Berita dimuat terpisah, jadi berita yang gagal tidak mengganggu data setoran.

**4. Kenapa perlu `withTimeout`?**

Tanpa batas waktu, layar bisa menampilkan tanda memuat sangat lama saat sinyal buruk. Setelah 10 detik Promise ditolak, sehingga pengguna melihat pesan dan tombol Coba lagi.

**5. Mengapa memeriksa `response.ok`?**

`fetch` tidak menganggap status 404 atau 500 sebagai kesalahan. `response.ok` bernilai true hanya untuk status 200 sampai 299, jadi kita perlu melempar error sendiri.

**6. Mengapa callback `useEffect` tidak boleh langsung `async`?**

`useEffect` mengharapkan hasil berupa fungsi cleanup atau tidak ada. Fungsi `async` mengembalikan Promise. Jadi panggil fungsi async di dalam effect, atau pakai `.then`.

### Latihan live code

**Latihan 3.1: Mengubah jumlah berita di Beranda**

Di [components/home/NewsSection.tsx](components/home/NewsSection.tsx#L15) baris 15, cari:

```tsx
const FIRST = 3;
```

Ganti menjadi:

```tsx
const FIRST = 5;
```

Hasil: Beranda langsung menampilkan lima berita sebelum tombol "Lihat semua berita".

**Latihan 3.2: Mengurutkan berita menurut judul**

Di [services/newsService.ts](services/newsService.ts#L10) baris 10, cari:

```tsx
return withTimeout(newsService.getAll());
```

Ganti menjadi:

```tsx
return withTimeout(newsService.getAll()).then((list) =>
    list.sort((a, b) => a.title.localeCompare(b.title)),
  );
```

Hasil: berita di Beranda dan Panel admin berurutan dari A ke Z.

**Latihan 3.3: Membuat kondisi gagal untuk menunjukkan `reject`**

Di [services/api.ts](services/api.ts#L2) baris 2, cari:

```tsx
timeoutMs = 10000
```

Ganti menjadi:

```tsx
timeoutMs = 1
```

Hasil: Beranda menampilkan "Server terlalu lambat" dengan tombol Coba lagi. Kembalikan ke 10000 setelah selesai.

## 5. Modul 4: Supabase, login, dan CRUD

**Syarat:** koneksi Supabase, sesi tersimpan di SecureStore, AuthContext, guard halaman, CRUD, dan RLS.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Koneksi Supabase | [lib/supabase.ts](lib/supabase.ts#L72) | `createClient()` baris 72 | Satu koneksi dipakai seluruh aplikasi. Alamat dan kunci dibaca dari `.env`. |
| SecureStore per potongan | [lib/supabase.ts](lib/supabase.ts#L30) | `nativeAdapter` baris 30 | Sesi dipecah 1800 karakter karena satu nilai SecureStore dibatasi sekitar 2048 byte. |
| Memulihkan sesi | [context/AuthContext.tsx](context/AuthContext.tsx#L40) | `getSession()` baris 40 | Dibaca sekali saat aplikasi dibuka, jadi tidak perlu login ulang. |
| Memantau sesi | [context/AuthContext.tsx](context/AuthContext.tsx#L52) | `onAuthStateChange()` baris 52 | Dipanggil saat login, logout, dan token diperbarui. |
| Daftar dan masuk | [app/(auth)/login.tsx](app/%28auth%29/login.tsx#L34) | `handleAuth()` baris 34 | Memeriksa isian, lalu memanggil `signUp` atau `signInWithPassword`. |
| Guard | [app/_layout.tsx](app/_layout.tsx#L33) | `RootNavigator()` baris 33 | Belum login selalu dibawa ke layar login. |
| CRUD umum | [services/crud.ts](services/crud.ts#L6) | `createCrudService()` baris 6 | Satu fungsi membuat getAll, create, update, dan remove untuk sebuah tabel. |
| Create dan Update | [app/(app)/deposit-form.tsx](app/%28app%29/deposit-form.tsx#L91) | `send()` baris 91 | Ada setoran lama berarti ubah, tidak ada berarti tambah. |
| Delete | [app/(app)/deposits.tsx](app/%28app%29/deposits.tsx#L40) | `cancelDeposit()` baris 40 | Minta konfirmasi, hapus, lalu muat ulang. |
| Baca dengan tabel terkait | [services/listingService.ts](services/listingService.ts#L6) | `fetchListings()` baris 6 | Data toko ikut terbaca bersama barangnya. |
| Fungsi database (RPC) | [services/orderService.ts](services/orderService.ts#L49) | `createOrder()` baris 49 | Pesanan dibuat di database, bukan dengan menulis tabel langsung. |
| Kosong saat logout | [context/HomeDataContext.tsx](context/HomeDataContext.tsx#L76) | `cleanup useEffect()` baris 76 | Data akun lama dihapus dari memori. |
| RLS | [supabase/migrations/20270102000000_add_roles_and_policies.sql](supabase/migrations/20270102000000_add_roles_and_policies.sql#L155) | `deposits_select_admin` baris 155 | Aturan di database yang menentukan baris mana yang boleh dibaca. |
| RLS | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L118) | `listings_update_own` baris 118 | Pemilik hanya bisa mengubah barang yang masih tersedia. |

**Cara mendemokan**

1. Login, tutup aplikasi dari recent apps, lalu buka lagi. Aplikasi langsung masuk ke Beranda.
2. Di tab Setoran: catat, ubah, lalu batalkan satu setoran.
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

**Latihan 4.1: Kata sandi minimal 8 karakter**

Di [app/(auth)/login.tsx](app/%28auth%29/login.tsx#L41) baris 41, cari:

```tsx
if (password.length < 6) throw new Error("Kata sandi minimal 6 karakter.");
```

Ganti menjadi:

```tsx
if (password.length < 8) throw new Error("Kata sandi minimal 8 karakter.");
```

Di [app/(auth)/login.tsx](app/%28auth%29/login.tsx#L113) baris 113, cari:

```tsx
placeholder="Minimal 6 karakter"
```

Ganti menjadi:

```tsx
placeholder="Minimal 8 karakter"
```

Hasil: kata sandi 7 karakter ditolak. Akun lama yang kata sandinya 6 atau 7 karakter tidak bisa masuk, jadi kembalikan setelah latihan.

**Latihan 4.2: Batas berat setoran 100 kg**

Di [components/deposit/WeightStepper.tsx](components/deposit/WeightStepper.tsx#L9) baris 9, cari:

```tsx
export const MAX_WEIGHT = 1000;
```

Ganti menjadi:

```tsx
export const MAX_WEIGHT = 100;
```

Di [components/deposit/WeightStepper.tsx](components/deposit/WeightStepper.tsx#L15) baris 15, cari:

```tsx
"Berat paling banyak 1.000 kg."
```

Ganti menjadi:

```tsx
"Berat paling banyak 100 kg."
```

Hasil: mengisi 150 kg lalu Kirim setoran menampilkan "Berat paling banyak 100 kg." dan data tidak tersimpan.

**Latihan 4.3: Menampilkan tanggal bergabung dari data login**

Di [app/(app)/account.tsx](app/%28app%29/account.tsx#L31) baris 31, cari:

```tsx
import { formatClock, formatNumber } from "@/utils/format";
```

Ganti menjadi:

```tsx
import { formatClock, formatDate, formatNumber } from "@/utils/format";
```

Di [app/(app)/account.tsx](app/%28app%29/account.tsx#L137) baris 137, cari:

```tsx
          <LevelRow points={totals.points} />
```

Ganti menjadi:

```tsx
          {user ? <AppText color={colors.white}>Bergabung {formatDate(user.created_at)}</AppText> : null}
          <LevelRow points={totals.points} />
```

Hasil: layar Akun menampilkan tanggal akun dibuat.

## 6. Modul 5: Lokasi, kamera, dan file

**Syarat:** expo-location, expo-camera, expo-image-picker, expo-file-system, dan alur izin.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Izin lokasi | [services/LocationService.ts](services/LocationService.ts#L18) | `requestPermission()` baris 18 | Menampilkan dialog izin lokasi dari sistem. |
| Ambil posisi | [services/LocationService.ts](services/LocationService.ts#L31) | `getCurrentPosition()` baris 31 | Membaca latitude dan longitude dari GPS. |
| Nama tempat | [services/LocationService.ts](services/LocationService.ts#L44) | `getPlaceName()` baris 44 | Mengubah koordinat menjadi nama daerah. |
| Alur izin lokasi | [hooks/useUserLocation.ts](hooks/useUserLocation.ts#L23) | `readLocation()` baris 23 | Cek izin, ambil posisi, lalu nama tempat. |
| Tempat terdekat | [hooks/useNearestPoints.ts](hooks/useNearestPoints.ts#L16) | `useNearestPoints()` baris 16 | Menghitung jarak ke tiap tempat setor, lalu mengurutkannya. |
| Izin ditolak | [components/location/LocationStatusView.tsx](components/location/LocationStatusView.tsx#L19) | `LocationStatusView()` baris 19 | Jika ditolak permanen, tombol Buka Pengaturan muncul. |
| Izin kamera | [hooks/useCameraCapture.ts](hooks/useCameraCapture.ts#L26) | `useCameraPermissions()` baris 26 | Membaca status izin dan fungsi untuk memintanya. |
| Mengambil foto | [hooks/useCameraCapture.ts](hooks/useCameraCapture.ts#L44) | `takePicture()` baris 44 | Memanggil `takePictureAsync` lewat ref kamera. |
| Tampilan kamera | [app/camera.tsx](app/camera.tsx#L113) | `CameraView` baris 113 | Urutannya: izin dimuat, belum diizinkan, pratinjau, lalu kamera. |
| Kamera dan galeri bawaan HP | [services/ProfilePhotoService.ts](services/ProfilePhotoService.ts#L38) | `pick()` baris 38 | Minta izin, buka kamera atau galeri, dan potong foto menjadi persegi. |
| Menyimpan file | [services/ProfilePhotoService.ts](services/ProfilePhotoService.ts#L68) | `save()` baris 68 | Menyalin foto dari cache ke folder dokumen agar tidak dihapus sistem. |
| Memperkecil dan mengunggah | [services/photoService.ts](services/photoService.ts#L14) | `uploadPhoto()` baris 14 | Foto barang dan setoran diperkecil menjadi 1080 piksel, lalu dikirim ke Supabase Storage. |
| Berbagi foto profil | [context/ProfilePhotoContext.tsx](context/ProfilePhotoContext.tsx#L35) | `ProfilePhotoProvider()` baris 35 | Foto yang sama tampil di Akun dan di Beranda. |

**Cara mendemokan**

1. Buka tab Lokasi, ketuk Gunakan lokasi saya, lalu izinkan. Kartu utama berisi tempat terdekat. Ketuk Buka di Maps untuk melihat rute.
2. Ketuk Setor di sini. Form setoran terbuka dengan tempat yang sudah terisi.
3. Buka Akun, Ubah profil, Ganti foto, Ambil foto, jepret, lalu pakai fotonya. Tutup aplikasi dan buka lagi, fotonya masih ada.

Peta di dalam aplikasi membutuhkan API key Google Maps saat APK dibuat. Tanpa key, aplikasi menampilkan gambar pengganti dan daftar tempat tetap bisa dipakai. Tempat setor ditambahkan admin lewat Panel admin > Tempat.

### Pertanyaan yang mungkin diajukan

**1. Bagaimana alur izin yang benar?**

Jelaskan kegunaannya, minta izin, lalu cek hasilnya. Jika diizinkan, fitur berjalan. Jika ditolak tetapi masih boleh bertanya, sediakan tombol coba lagi. Jika `canAskAgain` bernilai false, arahkan ke Pengaturan HP.

**2. Mengapa foto profil disalin dengan expo-file-system?**

Hasil kamera dan galeri berada di folder cache yang bisa dihapus sistem kapan saja. Foto disalin ke `Paths.document` agar tetap ada. SecureStore hanya menyimpan nama filenya.

**3. Mengapa foto barang diperkecil sebelum diunggah?**

Foto kamera bisa berukuran beberapa MB. Dengan sisi terpanjang 1080 piksel, unggahan lebih cepat, hemat kuota, dan tidak melewati batas 5 MB di Storage.

**4. Bagaimana jarak dihitung?**

Memakai rumus Haversine di `utils/distance.ts`. Hasilnya jarak garis lurus, jadi bisa lebih pendek daripada jarak jalan di Google Maps.

**5. Apa beda expo-camera dan expo-image-picker?**

expo-camera menampilkan kamera di dalam layar buatan kita, dipakai untuk foto profil. expo-image-picker membuka kamera atau galeri bawaan HP, dipakai untuk foto barang dan setoran.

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

Hasil: kamera foto profil terbuka langsung memakai kamera belakang.

**Latihan 5.2: Menaikkan akurasi lokasi**

Di [services/LocationService.ts](services/LocationService.ts#L34) baris 34, cari:

```tsx
Location.Accuracy.Balanced
```

Ganti menjadi:

```tsx
Location.Accuracy.High
```

Hasil: posisi lebih teliti, tetapi memakan waktu dan baterai lebih banyak.

**Latihan 5.3: Hanya menampilkan tempat dalam 5 km**

Di [app/(app)/location.tsx](app/%28app%29/location.tsx#L77) baris 77, cari:

```tsx
  const others = points.filter((point) => point.id !== current?.id);
```

Ganti menjadi:

```tsx
  // Sebelum posisi diketahui (null), semua tempat tetap tampil.
  const others = points.filter(
    (point) => point.id !== current?.id && (point.distanceKm === null || point.distanceKm <= 5),
  );
```

Di [app/(app)/location.tsx](app/%28app%29/location.tsx#L182) baris 182, cari:

```tsx
>Tempat lain<
```

Ganti menjadi:

```tsx
>Tempat lain dalam 5 km<
```

Hasil: daftar di bawah kartu utama hanya berisi tempat yang jaraknya paling jauh 5 km.

## 7. Modul 6: Notifikasi

**Syarat:** izin, channel Android, notifikasi lokal dan terjadwal, token push, listener dengan cleanup, serta membuka layar tujuan saat foreground, background, dan cold start.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Handler foreground | [lib/notificationService.ts](lib/notificationService.ts#L15) | `setNotificationHandler()` baris 15 | Banner tetap muncul walau aplikasi sedang dibuka. |
| Channel Android | [lib/notificationService.ts](lib/notificationService.ts#L55) | `ensureChannel()` baris 55 | Android 8 ke atas wajib memakai channel. HIGH membuat banner muncul. |
| Izin | [lib/notificationService.ts](lib/notificationService.ts#L84) | `ensurePermission()` baris 84 | Cek izin dulu, minta hanya jika belum ada. |
| Notifikasi instan | [lib/notificationService.ts](lib/notificationService.ts#L98) | `sendNow()` baris 98 | Langsung tampil. |
| Terjadwal | [lib/notificationService.ts](lib/notificationService.ts#L105) | `sendInSeconds()` baris 105 | Tampil setelah sekian detik. |
| Harian | [lib/notificationService.ts](lib/notificationService.ts#L121) | `scheduleDaily()` baris 121 | ID tetap, jadi tidak pernah dobel. Dipakai menu Pengingat setor. |
| Membaca jadwal | [lib/notificationService.ts](lib/notificationService.ts#L139) | `getDailyReminder()` baris 139 | Jadwal disimpan sistem HP, jadi tetap ada setelah aplikasi ditutup. |
| Token push | [lib/notificationService.ts](lib/notificationService.ts#L175) | `getPushToken()` baris 175 | Alamat HP untuk menerima push. Membutuhkan projectId EAS dan Firebase. |
| Simpan dan hapus token | [services/pushService.ts](services/pushService.ts#L14) | `registerPushToken(), removePushToken()` baris 14 | Disimpan setelah login, dihapus sebelum logout. |
| Mengirim push | [services/pushService.ts](services/pushService.ts#L41) | `sendPush()` baris 41 | Meminta token penerima ke database, lalu POST ke server Expo. |
| Daftar tujuan yang boleh | [lib/notificationRouting.ts](lib/notificationRouting.ts#L4) | `ALLOWED_ROUTES` baris 4 | Hanya layar di daftar ini yang bisa dibuka dari notifikasi. |
| Memilih tujuan | [lib/notificationRouting.ts](lib/notificationRouting.ts#L23) | `getNotificationRoute()` baris 23 | Tujuan kosong atau tidak dikenal selalu menjadi Beranda. |
| Foreground | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L44) | `addNotificationReceivedListener` baris 44 | Notifikasi masuk saat aplikasi dibuka. |
| Background | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L49) | `addNotificationResponseReceivedListener` baris 49 | Notifikasi diketuk saat aplikasi di latar belakang. |
| Cold start | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L52) | `getLastNotificationResponse()` baris 52 | Membaca ketukan yang membuka aplikasi dari keadaan tertutup. |
| Cleanup | [hooks/useNotificationObserver.ts](hooks/useNotificationObserver.ts#L55) | `remove()` baris 55 | Listener dilepas saat tidak dipakai lagi. |

**Push otomatis antar pengguna**

| Kejadian | Penerima | Layar yang dibuka |
|---|---|---|
| Setoran diselesaikan atau ditolak admin | Penyetor | Setoran |
| Pesanan baru | Pemilik toko | Toko saya |
| Pesanan disetujui atau ditolak | Pembeli | Pesanan saya |
| Pesanan dibatalkan | Pemilik toko | Toko saya |

**Urutan saat notifikasi diketuk**

1. Notifikasi membawa `data: { screen: "/orders" }`.
2. Observer menerima ketukan dan memastikan ketukan yang sama tidak diproses dua kali.
3. `getNotificationRoute` memeriksa tujuan, lalu menyimpannya di state `pending`.
4. Setelah sesi siap dan pengguna sudah login, `router.replace(pending)` dijalankan.

**Cara mendemokan:** ikuti [bab 11](#11-langkah-uji-notifikasi), minimal Uji 1, 2, dan 3.

### Pertanyaan yang mungkin diajukan

**1. Apa beda foreground, background, dan cold start?**

Foreground: aplikasi sedang terbuka, banner diatur handler. Background: aplikasi masih hidup di belakang, ketukan diterima listener. Cold start: aplikasi sudah mati, jadi ketukan dibaca dengan `getLastNotificationResponse()` saat aplikasi mulai.

**2. Mengapa tidak langsung pindah layar begitu diketuk?**

Saat cold start, sesi Supabase belum selesai dimuat dan Stack belum tampil. Pengguna yang belum login juga harus login dulu. Jadi tujuannya disimpan di `pending` dan dibuka setelah semuanya siap.

**3. Apa beda notifikasi lokal dan push?**

Notifikasi lokal dibuat oleh aplikasi di HP itu sendiri dan tidak membutuhkan internet. Push dikirim dari server lewat Expo dan Firebase ke token HP tersebut.

**4. Mengapa token penerima diambil lewat fungsi database?**

Tabel `push_tokens` hanya bisa dibaca pemiliknya. Fungsi `get_order_push_tokens` memeriksa dulu bahwa pengirim adalah pembeli atau penjual di pesanan itu, baru memberikan token pihak lawannya.

**5. Bagaimana jika push gagal terkirim?**

Semua fungsi di `pushService.ts` menangkap kesalahannya sendiri. Status pesanan atau setoran sudah tersimpan lebih dulu, jadi tidak ikut batal.

### Latihan live code

**Latihan 6.1: Pengingat harian pukul 07.30**

Di [app/(app)/local.tsx](app/%28app%29/local.tsx#L63) baris 63, cari:

```tsx
          label="Pengingat harian 20.00"
          onPress={() => void run(() => scheduleDaily(20, 0), "Pengingat harian 20.00 aktif.")}
```

Ganti menjadi:

```tsx
          label="Pengingat harian 07.30"
          onPress={() => void run(() => scheduleDaily(7, 30), "Pengingat harian 07.30 aktif.")}
```

Hasil: setelah tombol ditekan, jadwal harian tetap satu dan menu Pengingat setor di Akun menampilkan 07.30.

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

**Latihan 6.3: Mengubah isi notifikasi setoran**

Di [lib/notificationService.ts](lib/notificationService.ts#L165) baris 165, cari:

```tsx
title: "Setoran terkirim",
```

Ganti menjadi:

```tsx
title: "Terima kasih sudah memilah",
```

Hasil: setelah mencatat setoran baru, judul notifikasinya berubah.

## 8. Alur toko dan pesanan

Satu akun bisa membeli dan berjualan. Yang mau berjualan cukup membuka toko. Barang diambil sendiri dan dibayar tunai.

```text
Pembeli                          Penjual
Keranjang -> Checkout
  create_order   -> MENUNGGU  ->  Setujui (accept_order) -> SIAP DIAMBIL
                                  Tolak   (reject_order) -> DITOLAK
  Batalkan (cancel_order) saat menunggu atau siap diambil -> DIBATALKAN
Datang, bayar tunai, sebut kode
                                  Isi kode (complete_order) -> SELESAI
```

| Status pesanan | Status barang | Yang dilihat pembeli |
|---|---|---|
| Menunggu | Dipesan | Nama toko dan kota saja |
| Siap diambil | Dipesan | Kode ambil, alamat, dan nomor HP toko |
| Selesai | Terjual | Riwayat pesanan |
| Ditolak | Tersedia lagi | Alasan penjual |
| Dibatalkan | Tersedia lagi | Riwayat pesanan |

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Membuat pesanan | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L241) | `create_order()` baris 241 | Mengunci barang, memeriksa syarat, menghitung total, lalu menandai barang dipesan. |
| Mengunci barang | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L275) | `for update` baris 275 | Orang kedua menunggu sampai pesanan pertama selesai, lalu mendapat status terbaru. |
| Menyetujui | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L343) | `accept_order()` baris 343 | Menyalin alamat dan nomor HP ke pesanan, lalu membuat kode 4 karakter. |
| Menolak | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L372) | `reject_order()` baris 372 | Alasan wajib diisi, barang tersedia lagi. |
| Membatalkan | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L393) | `cancel_order()` baris 393 | Hanya pembeli, sebelum pesanan selesai. |
| Menyelesaikan | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L417) | `complete_order()` baris 417 | Hanya pemilik toko, dan kodenya harus cocok. |
| Kode rahasia | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L233) | `order_codes_select_buyer` baris 233 | Penjual tidak bisa membaca kode, jadi harus bertemu pembeli. |
| Memanggil dari aplikasi | [services/orderService.ts](services/orderService.ts#L44) | `createOrder()` baris 44 | Aplikasi hanya memakai `supabase.rpc()` untuk pesanan. |
| Mencegah ketukan ganda | [hooks/useSubmit.ts](hooks/useSubmit.ts#L11) | `useSubmit()` baris 11 | Ketukan kedua diabaikan selama yang pertama berjalan. |

### Pertanyaan yang mungkin diajukan

**1. Mengapa pesanan dibuat lewat fungsi database, bukan insert biasa?**

Membuat pesanan mengubah beberapa tabel sekaligus: pesanan, isinya, status barang, dan keranjang. Di dalam satu fungsi semuanya berhasil bersama atau batal bersama. Harga dan total juga dihitung database, jadi tidak bisa diubah dari aplikasi.

**2. Bagaimana jika dua orang memesan barang yang sama?**

`create_order` mengunci baris barang dengan `for update`. Orang kedua menunggu, lalu melihat statusnya sudah 'dipesan' dan mendapat pesan bahwa barang sudah dipesan orang lain.

**3. Apa gunanya kode ambil?**

Kode membuktikan pembeli benar-benar datang. Hanya pembeli yang bisa membacanya, sedangkan hanya penjual yang bisa memasukkannya. Jadi tidak ada pihak yang bisa menyelesaikan pesanan sendirian.

**4. Di mana alamat dan nomor HP penjual disimpan?**

Di `profiles`, yang hanya bisa dibaca pemilik dan admin. Tabel `stores` bisa dibaca semua orang, jadi hanya berisi nama, tentang, dan kota. Alamat baru disalin ke pesanan saat penjual menyetujui.

**5. Mengapa pemilik toko bukan role baru?**

Role menentukan hak khusus seperti admin. Berjualan boleh dilakukan siapa saja, jadi cukup diperiksa apakah akun itu punya baris di tabel `stores`.

## 9. Setoran, role, dan cara menjadi admin

Setoran baru selalu berstatus menunggu. Admin menimbang, lalu menyelesaikan atau menolaknya. Hanya setoran selesai yang masuk ke total nilai, berat, dan poin.

| Syarat | File | Fungsi dan baris | Penjelasan |
|---|---|---|---|
| Nilai dan poin dihitung database | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L453) | `calculate_deposit()` baris 453 | Trigger menghitung harga kategori x berat, jadi angka dari aplikasi tidak dipercaya. |
| Memproses setoran | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L524) | `verify_deposit()` baris 524 | Memeriksa `is_admin()` sebelum mengubah status. |
| Timbangan | [components/art/ScaleDial.tsx](components/art/ScaleDial.tsx#L21) | `ScaleDial()` baris 21 | Sudut jarum dihitung dari berat. Skalanya membesar jika lebih dari 10 kg. |
| Kartu verifikasi | [components/admin/DepositsPanel.tsx](components/admin/DepositsPanel.tsx#L26) | `VerifyCard()` baris 26 | Berat akhir, nilai akhir, tombol Selesai dan Tolak. |
| Total hanya yang selesai | [context/HomeDataContext.tsx](context/HomeDataContext.tsx#L104) | `totals` baris 104 | Setoran menunggu dan ditolak tidak dihitung. |
| Memuat role | [context/AuthContext.tsx](context/AuthContext.tsx#L20) | `readProfile()` baris 20 | Mengambil profil dan role dari tabel profiles. |
| Menjaga Panel admin | [app/(app)/admin.tsx](app/%28app%29/admin.tsx#L41) | `AdminScreen()` baris 41 | Bukan admin langsung diarahkan ke Beranda. |
| Pemeriksa di database | [supabase/migrations/20270102000000_add_roles_and_policies.sql](supabase/migrations/20270102000000_add_roles_and_policies.sql#L72) | `is_admin()` baris 72 | Dipakai kebijakan RLS untuk memeriksa role. |
| Izin per kolom | [supabase/migrations/20270103000000_add_stores_and_orders.sql](supabase/migrations/20270103000000_add_stores_and_orders.sql#L18) | `grant update` baris 18 | Kolom `role` tidak ada di daftar, jadi tidak bisa diubah dari aplikasi. |

### Cara menjadi admin

Role hanya bisa diubah lewat Supabase, tidak dari aplikasi.

1. Daftar lewat aplikasi seperti biasa.
2. Buka Supabase Dashboard, SQL Editor, lalu jalankan perintah ini dengan emailmu:

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'ganti@email.com');
```

3. Keluar lalu masuk lagi di aplikasi. Menu Panel admin muncul di tab Akun.
4. Jalankan `supabase/seed_data_contoh.sql` (ganti `v_email` dulu) atau isi Panel admin > Tempat, supaya tab Lokasi dan pilihan tempat setor tidak kosong.

| Hal | Sebelum login | User | Admin |
|---|---|---|---|
| Layar yang terbuka | Hanya login dan daftar | Semua kecuali Panel admin | Semua |
| Kategori, tempat, dan berita | Tidak bisa | Membaca | Menambah, mengubah, menghapus |
| Setoran | Tidak bisa | Mengelola miliknya saat menunggu | Membaca semua, memproses |
| Barang | Tidak bisa | Membaca semua, mengelola miliknya | Sama, ditambah menghapus barang orang lain yang tidak sedang dipesan |
| Pesanan | Tidak bisa | Yang ia beli atau yang masuk ke tokonya | Membaca semua |
| Nomor HP dan alamat | Tidak bisa | Miliknya, atau toko yang sudah menyetujui pesanannya | Membaca semua |

Ada dua lapis penjagaan. Aplikasi menyembunyikan tombol dan layar agar tampilan rapi. RLS dan fungsi database menolak permintaan yang tidak diizinkan, dan inilah penjagaan yang sebenarnya.

## 10. Urutan demo 5 menit

Siapkan dua HP atau dua akun: **akun A** punya toko dengan minimal dua barang dan menjadi admin, **akun B** sebagai pembeli dengan izin lokasi dan notifikasi aktif. Tambahkan juga minimal satu tempat setor. Cara tercepat: jalankan `supabase/seed_data_contoh.sql` dengan email akun A, yang mengisi semua jenis data.

| Waktu | Yang dilakukan | Yang dijelaskan |
|---|---|---|
| 0.00-0.30 | B: Beranda, buka satu berita | Sesi tersimpan (Modul 4), Promise dan batas waktu (Modul 3) |
| 0.30-1.10 | B: Lokasi, Setor di sini, catat 2,5 kg | Izin lokasi (Modul 5), CRUD (Modul 4), notifikasi lokal (Modul 6) |
| 1.10-1.40 | A: Panel admin, ubah berat, Selesai | Role, RLS, nilai dihitung database |
| 1.40-2.30 | B: Marketplace, cari, detail, keranjang, checkout | `push` dan `back` (Modul 2), `create_order` |
| 2.30-3.10 | A: Toko saya, Pesanan baru, Setujui | Status barang berubah, push ke pembeli |
| 3.10-3.50 | B: Pesanan saya, tunjukkan kode. A: isi kode | Kode ambil, hasil penjualan bertambah |
| 3.50-4.20 | B: Akun, level tanaman, ganti foto | Loop dan array (Modul 1), kamera dan file (Modul 5) |
| 4.20-5.00 | A: Uji, notifikasi 10 detik, tekan Home, ketuk | Background (Modul 6) |

## 11. Langkah uji notifikasi

### Persiapan

1. Uji lokal bisa memakai Expo Go atau APK. Uji push **harus memakai APK**, karena Expo Go di Android tidak mendukung push sejak SDK 53.
2. Buat APK dengan `eas build --profile preview --platform android`, copot versi lama, lalu pasang yang baru.
3. Di HP, buka Pengaturan, Aplikasi, **LetCycle**. Aktifkan semua notifikasi dan atur baterai menjadi Tanpa batasan. Pada Xiaomi, Oppo, Vivo, dan Realme aktifkan juga Autostart.
4. Masuk sebagai admin, buka **Akun**, **Panel admin**, **Uji**, lalu **Notifikasi lokal**. Ketuk Kirim sekarang dan pilih Izinkan.

### Notifikasi lokal dan terjadwal

| No | Kondisi | Langkah | Hasil yang benar |
|---|---|---|---|
| 1 | Aplikasi terbuka | Kirim sekarang, lalu ketuk banner | Membuka Beranda |
| 2 | Latar belakang | Kirim 10 detik lagi, tekan tombol Home, tunggu, lalu ketuk | Membuka Lokasi |
| 3 | Tertutup | Kirim 10 detik lagi, geser aplikasi dari recent apps, tunggu, lalu ketuk | Aplikasi mulai dari awal lalu membuka Lokasi satu kali |
| 4 | Harian | Ketuk Pengingat harian 20.00 dua kali | Daftar Terjadwal tetap berisi satu pengingat harian |
| 5 | Batal satu | Ketuk tanda silang pada satu jadwal | Hanya jadwal itu yang hilang |
| 6 | Batal semua | Ketuk Batalkan semua | Terjadwal (0) |
| 7 | Setoran baru | Tab Setoran, catat 2,5 kg | Muncul "Setoran terkirim", diketuk membuka Setoran |
| 8 | Pengingat setor | Akun > Pengingat setor, nyalakan, tutup aplikasi, buka lagi | Jamnya masih tersimpan |

### Push lewat expo.dev/notifications

1. Di HP, buka **Akun**, **Panel admin**, **Uji**, **Token push**, lalu ketuk Ambil Expo push token. Tekan lama untuk menyalin.
2. Di laptop, buka https://expo.dev/notifications.
3. Isi **Recipient** dengan token lengkap termasuk `ExponentPushToken[` dan `]`, lalu isi judul dan pesan.
4. Isi **Channel ID** dengan `default`.
5. Isi **Data (JSON)** sesuai tabel, lalu kirim.

| No | Kondisi | Data | Hasil yang benar |
|---|---|---|---|
| 9 | Aplikasi terbuka | `{"screen":"/marketplace"}` | Banner muncul, diketuk membuka Marketplace |
| 10 | Latar belakang | `{"screen":"/account"}` | Membuka Akun |
| 11 | Tertutup | `{"screen":"/location"}` | Aplikasi mulai lalu membuka Lokasi |
| 12 | Belum login dan tertutup | `{"screen":"/marketplace"}` | Layar login dulu, setelah masuk langsung ke Marketplace |
| 13 | Data kosong | (kosong) | Membuka Beranda |
| 14 | Tujuan tidak diizinkan | `{"screen":"/admin"}` | Membuka Beranda, aplikasi tidak error |

### Push antar pengguna (dua HP, dua akun, APK)

| No | Langkah | Hasil yang benar |
|---|---|---|
| 15 | Akun B memesan barang akun A | HP A menerima "Pesanan baru", diketuk membuka Toko saya |
| 16 | Akun A menyetujui | HP B menerima "Pesanan disetujui", diketuk membuka Pesanan saya |
| 17 | Akun B membatalkan | HP A menerima "Pesanan dibatalkan" |
| 18 | Admin menyelesaikan setoran B | HP B menerima "Setoran selesai", diketuk membuka Setoran |
| 19 | Akun B keluar, lalu A menyetujui pesanan B lainnya | HP B tidak menerima apa pun |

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
