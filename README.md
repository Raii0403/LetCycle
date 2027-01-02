# LetCycle

Aplikasi mobile bank sampah. Pengguna mencatat setoran sampah dan mengumpulkan poin, mencari tempat setor terdekat, serta menjual barang bekas layak pakai. Admin mengelola kategori, harga, dan tempat pengumpulan.

Dibuat untuk Ujian Akhir Praktikum Pemrograman Mobile.

- [Panduan belajar dan demo](PANDUAN_BELAJAR.md)
- [Dokumentasi aplikasi (PDF)](docs/Dokumentasi-LetCycle.pdf)

## Fitur

- Daftar, masuk, dan sesi yang tersimpan aman di perangkat.
- Role User dan Admin yang dijaga Row Level Security di Supabase.
- Setoran: catat, ubah, hapus, serta ringkasan berat, poin, dan nilai.
- Lokasi: peta, TPS terdekat, dan rute ke Google Maps.
- Marketplace: cari, filter, favorit, jual barang, dan detail barang.
- Foto profil dari kamera atau galeri.
- Notifikasi lokal, terjadwal, dan push yang membuka layar tujuan.
- Panel Admin: kategori, tempat pengumpulan, dan semua setoran.

Artikel dan sebagian barang Marketplace adalah contoh data dari API dummyjson. TPS bawaan juga data contoh.

## Teknologi

Expo SDK 58, React Native, Expo Router, TypeScript, Supabase (Auth dan Postgres), expo-location, expo-camera, expo-image-picker, expo-file-system, expo-secure-store, expo-notifications, dan react-native-maps.

## Menjalankan

```bash
npm install
npx expo start
```

Pindai kode QR dengan Expo Go. Push notification hanya bisa diuji lewat APK.

## Variabel `.env`

Salin `.env.example` menjadi `.env`, lalu isi:

| Variabel | Isi |
|---|---|
| `EXPO_PUBLIC_SUPABASE_URL` | Alamat project Supabase |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` | Anon key project Supabase |

Jangan pernah memasukkan `service_role` ke `.env` atau ke kode aplikasi.

## Menjalankan migrasi

Buka Supabase Dashboard > SQL Editor, lalu jalankan isi file di `supabase/migrations/` sesuai urutan:

1. `20261127061718_create_app_tables.sql`
2. `20261127070000_create_home_data_tables.sql`
3. `20270102000000_add_roles_and_policies.sql`

File 1 dan 2 cukup dijalankan sekali. Lewati keduanya jika tabelnya sudah ada. File 3 aman dijalankan ulang. Query untuk menjadikan sebuah email sebagai admin ada di bagian akhir file 3.

## Membuat APK

```bash
npm install -g eas-cli
eas login
eas build --profile preview --platform android
```

Karena `.env` tidak ikut terunggah, isi dulu kedua variabel `EXPO_PUBLIC_...` di EAS untuk environment `preview`. Variabel `GOOGLE_MAPS_API_KEY` bersifat opsional. Tanpa variabel itu, peta di APK diganti keterangan dan fitur lain tetap berjalan.

## Struktur folder

| Folder | Isi |
|---|---|
| `app/` | Layar dan rute Expo Router |
| `components/` | Komponen tampilan |
| `context/` | Data bersama: login dan role, data beranda, foto profil |
| `hooks/` | Logika lokasi, kamera, galeri, dan notifikasi |
| `services/` | Akses API, Supabase, lokasi, dan file |
| `lib/` | Koneksi Supabase dan layanan notifikasi |
| `styles/` | External style |
| `types/`, `constants/`, `data/`, `utils/` | Tipe data, nilai tetap, dan fungsi bantu |
| `supabase/migrations/` | Tabel dan kebijakan RLS |

## Pemeriksaan kode

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
```
