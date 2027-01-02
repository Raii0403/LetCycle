# LetCycle

Aplikasi mobile bank sampah dan pasar barang daur ulang. Pengguna mencatat setoran sampah, mengumpulkan poin, mencari tempat setor terdekat, serta menjual dan membeli barang hasil daur ulang. Admin menimbang setoran dan mengelola kategori, harga, tempat setor, dan berita.

Dibuat untuk Ujian Akhir Praktikum Pemrograman Mobile.

- [Panduan belajar dan demo](PANDUAN_BELAJAR.md)
- [Dokumentasi aplikasi (PDF)](docs/Dokumentasi-LetCycle.pdf)

## Fitur

- Daftar, masuk, dan sesi yang tersimpan aman di perangkat.
- Setoran: pilih bahan, berat, tempat, foto, dan catatan. Nilai masuk setelah ditimbang admin.
- Poin dan empat level: Pemula, Peduli, Pejuang, Pahlawan.
- Lokasi: peta, tempat setor terdekat, dan rute ke Google Maps.
- Marketplace: cari, filter, urutan, favorit, keranjang, dan checkout per toko.
- Toko: satu akun satu toko, jual barang dengan foto, setujui atau tolak pesanan.
- Pesanan diambil sendiri dan dibayar tunai, diselesaikan dengan kode ambil.
- Notifikasi lokal, pengingat harian, dan push untuk perubahan setoran dan pesanan.
- Panel admin: setoran, kategori, tempat, berita, dan uji notifikasi.
- Berita di Beranda yang ditulis admin.

## Alur pesanan

1. Pembeli memilih barang dan tanggal ambil. Status: **menunggu**.
2. Penjual menyetujui. Status: **siap diambil**. Pembeli melihat kode ambil, alamat, dan nomor HP toko.
3. Pembeli datang, membayar tunai, dan menyebutkan kode. Penjual memasukkannya. Status: **selesai**.

Penjual bisa menolak saat masih menunggu. Pembeli bisa membatalkan sebelum selesai. Pada keduanya, barang tersedia lagi.

## Teknologi

Expo SDK 58, React Native, Expo Router, TypeScript, Supabase (Auth, Postgres, dan Storage), expo-location, expo-camera, expo-image-picker, expo-image-manipulator, expo-file-system, expo-secure-store, expo-notifications, react-native-maps, dan react-native-svg.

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
4. `20270103000000_add_stores_and_orders.sql`

File 1 dan 2 cukup dijalankan sekali. Lewati keduanya jika tabelnya sudah ada. File 3 dan 4 aman dijalankan ulang. Kalau file 3 dijalankan ulang, jalankan juga file 4 sesudahnya.

## Menjadi admin

Daftar lewat aplikasi, lalu jalankan di SQL Editor dengan emailmu. Setelah itu keluar dan masuk lagi.

```sql
update public.profiles set role = 'admin'
where id = (select id from auth.users where email = 'ganti@email.com');
```

Setelah menjadi admin, tambahkan tempat setor di Panel admin > Tempat.

## Data contoh

File `supabase/seed_data_contoh.sql` mengisi minimal 5 baris untuk tempat setor, kategori, berita, toko, barang, setoran, pesanan, favorit, dan keranjang.

1. Jalankan keempat migrasi, lalu daftar satu akun lewat aplikasi.
2. Ganti `v_email` di file itu dengan email akunmu, lalu jalankan di SQL Editor.

Aman dijalankan ulang. Query untuk menghapus semua data contoh ada di akhir file. Kode ambil pesanan contoh yang siap diambil di tokomu adalah `DEM7`.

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
| `context/` | Data bersama: login dan role, setoran, belanja, foto profil |
| `hooks/` | Logika memuat data, mengirim form, lokasi, kamera, dan notifikasi |
| `services/` | Akses Supabase, foto, push, dan lokasi |
| `lib/` | Koneksi Supabase dan layanan notifikasi |
| `styles/` | External style |
| `types/`, `constants/`, `utils/` | Tipe data, nilai tetap, dan fungsi bantu |
| `supabase/` | Migrasi (tabel, fungsi, kebijakan RLS) dan data contoh |

## Pemeriksaan kode

```bash
npx tsc --noEmit
npx expo lint
npx expo-doctor
npx expo export --platform android
```
