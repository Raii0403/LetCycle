# Panduan Uji Modul 6 — Push Notification LetCycle

Perangkat: **1 HP Android** (menerima notifikasi) dan **1 laptop** (menjalankan Expo, build APK, mengirim push).

Daftar isi:

- Bagian 1 — Persiapan sekali saja
- Bagian 2 — Membuka aplikasi di HP (pilih Expo Go atau APK)
- Bagian 3 — Login dan memberi izin notifikasi
- Bagian 4 — Tes notifikasi lokal (tes 1–6)
- Bagian 5 — Tes notifikasi setoran (tes 7–8)
- Bagian 6 — Menyiapkan push dari laptop
- Bagian 7 — Tes push notification (tes 9–14)
- Bagian 8 — Lembar ceklis dan pemecahan masalah

---

## Bagian 1 — Persiapan sekali saja

### 1.1 Akun login aplikasi

Aplikasi butuh akun Supabase (email + password). Jika belum punya:

1. Di laptop, buka **https://supabase.com**, lalu login.
2. Pilih proyek LetCycle.
3. Di menu kiri, klik **Authentication**, lalu **Users**.
4. Klik tombol **Add user**, lalu pilih **Create new user**.
5. Isi **Email** dan **Password** (minimal 6 karakter).
6. Centang **Auto Confirm User** agar tidak perlu konfirmasi email.
7. Klik **Create user**.
8. Catat email dan password itu di tempat aman.

Cara lain: di layar login aplikasi, ketuk **"Belum punya akun? Daftar di sini"**. Jika setelah itu belum bisa masuk, klik link konfirmasi di email.

### 1.2 Pengaturan HP

Lakukan setelah aplikasi terpasang (Bagian 2). Buka **Pengaturan**, lalu **Aplikasi**, lalu pilih **Letcycle** (jika memakai APK) atau **Expo Go** (jika memakai Expo Go):

1. **Notifikasi**: aktifkan semua.
2. **Baterai** atau **Penghemat daya**: pilih **Tanpa batasan**.
3. Khusus Xiaomi, Oppo, Vivo, dan Realme: aktifkan **Autostart** atau **Mulai otomatis**.

Tanpa langkah ini, tes "aplikasi ditutup" (tes 3 dan 11) sering gagal.

---

## Bagian 2 — Membuka aplikasi di HP

| | Expo Go | APK |
|---|---|---|
| Tes 1–8 (lokal dan setoran) | ✅ bisa | ✅ bisa |
| Tes 9–14 (push dari laptop) | ❌ tidak bisa | ✅ bisa |
| Diminta tugas | untuk mencoba | **untuk demo akhir** |

### 2A. Lewat Expo Go (cepat, tanpa build)

1. Di HP, buka **Play Store**, cari **Expo Go**, lalu pasang atau perbarui.
2. Sambungkan HP dan laptop ke **Wi-Fi yang sama**.
3. Di laptop, buka VS Code, lalu buka terminal dengan **Ctrl + `**.
4. Jalankan:
   ```
   npx expo start
   ```
5. Tunggu sampai muncul **QR code** di terminal.
6. Di HP, buka **Expo Go**, ketuk **Scan QR code**, lalu arahkan ke QR di laptop.
7. Tunggu proses bundling (hanya lama di awal). Layar login LetCycle akan muncul.
8. Jika gagal terhubung, tekan **Ctrl + C** di terminal, lalu jalankan `npx expo start --tunnel` dan scan ulang.

Biarkan terminal tetap terbuka selama tes. Jika terminal ditutup, aplikasi di Expo Go berhenti.

### 2B. Lewat APK (untuk demo akhir dan tes push)

1. Di terminal laptop, jalankan:
   ```
   eas build --profile preview --platform android
   ```
2. Jawab pertanyaan yang muncul dengan **Enter** atau **Y**.
3. Tunggu 10–20 menit sampai muncul tulisan **Build finished**, lalu link dan QR code.
4. Di HP, **copot** dulu Letcycle versi lama jika ada: tekan lama ikonnya, lalu pilih **Copot pemasangan**.
5. Scan QR atau buka link build di browser HP, lalu ketuk **Install** atau **Download**.
6. Buka file **.apk** yang terunduh dari notifikasi unduhan atau aplikasi **File**.
7. Jika muncul peringatan, ketuk **Pengaturan**, aktifkan **Izinkan dari sumber ini**, lalu kembali dan ketuk **Pasang**.
8. Setelah terpasang, ketuk **Buka**.
9. Lakukan pengaturan HP di langkah 1.2 untuk aplikasi **Letcycle**.

---

## Bagian 3 — Login dan memberi izin notifikasi

1. Buka aplikasi. Layar login **LetsCycle** muncul.
2. Isi **Email** dan **Password** dari langkah 1.1, lalu ketuk **Masuk**.
3. Halaman **Home** muncul. Di APK, tempat peta berisi tulisan "Peta belum aktif di versi APK ini". Itu normal.
4. Di bagian bawah layar, ketuk tab **Account** (ikon orang).
5. Di bawah foto profil ada dua tombol hijau: **Notifikasi Lokal** dan **Push Notification**.
6. Ketuk **Notifikasi Lokal**.
7. Ketuk **Kirim sekarang (ajakan memilah)**.
8. Muncul dialog izin dari Android: pilih **Izinkan**.
9. Notifikasi "Ayo pilah sampahmu" muncul. Izin sudah aktif.

**Mulai rekam layar sekarang:** tarik panel notifikasi dari atas, ketuk **Perekam layar**, lalu **Mulai**.

---

## Bagian 4 — Tes notifikasi lokal

Semua tes dimulai dari halaman **Account**, lalu **Notifikasi Lokal**.

### Tes 1 — Notifikasi instan saat aplikasi terbuka (foreground)

1. Di halaman Notifikasi Lokal, ketuk **Kirim sekarang (ajakan memilah)**.
2. Tulisan hijau "Notifikasi instan dikirim." muncul di bawah tombol.
3. Banner **"Ayo pilah sampahmu ♻️"** muncul di atas layar.
4. Ketuk banner itu. Jika banner sudah hilang, tarik panel notifikasi dari atas, lalu ketuk notifikasinya.

**Harus terjadi:** aplikasi pindah ke halaman **Home**.

### Tes 2 — Notifikasi 10 detik saat aplikasi di latar belakang (background)

1. Buka lagi **Account**, lalu **Notifikasi Lokal**.
2. Ketuk **Kirim 10 detik lagi (ajakan setor)**.
3. **Langsung** tekan tombol **Home** HP (atau usap ke atas dari bawah layar). Jangan menutup aplikasi.
4. Tunggu sekitar 10 detik di layar utama HP.
5. Notifikasi **"Saatnya setor sampah 🚮"** muncul.
6. Ketuk notifikasi itu.

**Harus terjadi:** aplikasi muncul lagi dan langsung di halaman **Lokasi TPS**.

### Tes 3 — Notifikasi 10 detik saat aplikasi ditutup (cold start)

1. Buka **Account**, lalu **Notifikasi Lokal**.
2. Ketuk **Kirim 10 detik lagi (ajakan setor)**.
3. **Langsung** buka **recent apps**: tombol kotak di bawah, atau usap dari bawah lalu tahan di tengah.
4. **Geser kartu aplikasi ke atas** sampai hilang. Aplikasi sekarang benar-benar tertutup.
5. Kembali ke layar utama HP dan tunggu notifikasi (sekitar 10 detik).
6. Ketuk notifikasi **"Saatnya setor sampah 🚮"**.

**Harus terjadi:** aplikasi mulai dari awal (sebentar ada loading), lalu **langsung** ke **Lokasi TPS**, cukup **sekali**, tidak bolak-balik.

Jika notifikasi tidak muncul setelah aplikasi ditutup, ulangi langkah 1.2 (Autostart dan baterai).

### Tes 4 — Pengingat harian 20.00 tidak dobel

1. Buka **Account**, lalu **Notifikasi Lokal**.
2. Ketuk **Pengingat harian 20.00**. Tulisan "Pengingat harian 20.00 aktif." muncul.
3. Lihat bagian **Terjadwal**: ada item **"Sudah setor hari ini?"** dengan tulisan **(harian)**.
4. Ketuk **Pengingat harian 20.00** sekali lagi.

**Harus terjadi:** jumlah **Terjadwal (…)** tidak bertambah. Pengingat harian tetap hanya **1**.

(Opsional) Notifikasinya baru muncul pukul 20.00. Ketuk saat muncul: halaman **Lokasi TPS** terbuka.

### Tes 5 — Batalkan satu notifikasi berdasarkan ID

1. Pastikan ada minimal 2 item di **Terjadwal**. Ketuk **Pengingat harian 20.00**, lalu ketuk **Kirim 10 detik lagi** dan segera lanjut ke langkah 2 sebelum 10 detik.
2. Pada salah satu item, lihat tulisan **ID: …**, lalu ketuk tombol **Batal** di kanannya.
3. Tulisan "Satu jadwal dibatalkan." muncul.

**Harus terjadi:** hanya item itu yang hilang, item lain masih ada.

### Tes 6 — Batalkan semua

1. Pastikan ada minimal 1 item di **Terjadwal** (ketuk **Pengingat harian 20.00**).
2. Ketuk **Batalkan semua** (tombol putih bergaris hijau).
3. Tulisan "Semua jadwal dibatalkan." muncul.

**Harus terjadi:** tulisan **Terjadwal (0)** dan "Belum ada notifikasi terjadwal."

---

## Bagian 5 — Tes notifikasi setoran

### Tes 7 — Setoran baru memunculkan notifikasi

1. Ketuk tab **Home** di bawah.
2. Gulir ke bagian **Riwayat Setoran**.
3. Ketuk tombol **Catat setoran**.
   - Jika muncul "Belum ada kategori", gulir ke **Kategori Sampah yang diterima**, ketuk **Tambah kategori sampah**, isi nama dan harga, lalu **Simpan**. Setelah itu ulangi langkah 3.
4. Di formulir:
   - **Kategori sampah**: pilih salah satu.
   - **Berat (kg)**: isi `2,5`.
   - **Jumlah botol PET**: boleh dikosongkan.
5. Ketuk **Simpan**.

**Harus terjadi:**

- Setoran baru muncul di Riwayat Setoran.
- Notifikasi **"Setoran berhasil dicatat"** muncul, berisi **"2,5 kg sampah tercatat, kamu dapat 25 poin."**
- Notifikasi itu diketuk membuka **Home**.

### Tes 8 — Edit setoran tidak memunculkan notifikasi

1. Di **Riwayat Setoran**, ketuk ikon **pensil** pada setoran dari tes 7.
2. Ubah **Berat (kg)** menjadi `3`.
3. Ketuk **Simpan**.

**Harus terjadi:** data berubah menjadi 3 kg, dan **tidak ada** notifikasi yang muncul.

---

## Bagian 6 — Menyiapkan push dari laptop (hanya APK)

### 6.1 Ambil token di HP

1. Buka **Account**, lalu ketuk **Push Notification**.
2. Ketuk **Ambil Expo Push Token**.
3. Tunggu sebentar. Muncul teks seperti `ExponentPushToken[AbCdEf123...]`.
4. **Tekan lama** teks token, pilih **Pilih semua**, lalu **Salin**.
5. Kirim token ke laptop, misalnya:
   - Buka **WhatsApp**, lalu chat ke nomor sendiri (fitur "Kirim pesan ke diri sendiri") dan tempel token.
   - Di laptop, buka **web.whatsapp.com** dan salin token dari sana.

Jika yang muncul tulisan merah "projectId EAS belum ada", berarti APK dibuat sebelum `eas init`. Build ulang (Bagian 2B).

### 6.2 Kirim push lewat situs Expo

1. Di laptop, buka **https://expo.dev/notifications**.
2. Isi formulir (halaman ini tidak perlu login):
   - **Recipient**: tempel token, termasuk `ExponentPushToken[` dan `]`.
   - **Access token**: kosongkan.
   - **Message title**: misalnya `Tes LetCycle`.
   - **Message body**: misalnya `Ketuk untuk membuka layar`.
   - **Data (JSON string)**: diisi sesuai tes di Bagian 7.
   - **TTL (seconds)**: kosongkan.
   - Bagian **iOS** (Message subtitle, Badge count, Sound name): kosongkan.
   - Bagian **Android**, kolom **Channel ID**: `default`.
3. Klik **Send a notification**.

### 6.3 Cara cadangan: kirim lewat PowerShell

Jika situs Expo bermasalah, buka terminal PowerShell di laptop. Ganti `TOKEN_KAMU` dan nilai `screen`:

```powershell
$body = @{
  to = "ExponentPushToken[TOKEN_KAMU]"
  title = "Tes LetCycle"
  body = "Ketuk untuk membuka layar"
  channelId = "letcycle-reminders-v2"
  data = @{ screen = "/marketplace" }
} | ConvertTo-Json
Invoke-RestMethod -Uri "https://exp.host/--/api/v2/push/send" -Method Post -ContentType "application/json" -Body $body
```

Jika balasannya berisi `status = ok`, push sudah terkirim. Untuk data kosong, hapus baris `data = ...`.

---

## Bagian 7 — Tes push notification (tes 9–14)

### Tes 9 — Push saat aplikasi terbuka (foreground)

1. Di HP, buka aplikasi dan biarkan di halaman **Home**.
2. Di laptop, isi **Data**: `{"screen":"/marketplace"}`, lalu kirim.
3. Banner muncul di HP. Ketuk banner itu.

**Harus terjadi:** pindah ke **Marketplace**.

### Tes 10 — Push saat aplikasi di latar belakang (background)

1. Di HP, buka aplikasi, lalu tekan tombol **Home** HP (jangan ditutup dari recent apps).
2. Di laptop, isi **Data**: `{"screen":"/account"}`, lalu kirim.
3. Di HP, ketuk notifikasi yang muncul.

**Harus terjadi:** aplikasi muncul di halaman **Akun Saya**.

### Tes 11 — Push saat aplikasi ditutup dari recent apps

1. Di HP, buka **recent apps**, lalu geser **Letcycle** ke atas sampai hilang.
2. Di laptop, isi **Data**: `{"screen":"/location"}`, lalu kirim.
3. Di HP, ketuk notifikasi yang muncul.

**Harus terjadi:** aplikasi mulai dari awal lalu **langsung** ke **Lokasi TPS**.

### Tes 12 — Push saat belum login

1. Di HP, buka **Home**, lalu ketuk ikon **keluar** (panah keluar di pojok kanan atas, sebelah lonceng). Layar login muncul.
2. Tutup aplikasi dari **recent apps**.
3. Di laptop, isi **Data**: `{"screen":"/marketplace"}`, lalu kirim.
4. Di HP, ketuk notifikasi yang muncul.
5. Layar **login** muncul lebih dulu. Itu benar, karena halaman lain butuh login.
6. Isi email dan password, lalu ketuk **Masuk**.

**Harus terjadi:** setelah login, aplikasi **langsung** membuka **Marketplace**, tidak berhenti di Home.

### Tes 13 — `data.screen` kosong

1. Aplikasi boleh dalam kondisi apa saja (terbuka, di belakang, atau tertutup). Pastikan sudah login.
2. Di laptop, **kosongkan** kolom **Data**, lalu kirim.
3. Di HP, ketuk notifikasinya.

**Harus terjadi:** membuka **Home**.

### Tes 14 — `data.screen` tidak valid

1. Pastikan sudah login.
2. Di laptop, isi **Data**: `{"screen":"/admin"}`, lalu kirim.
3. Di HP, ketuk notifikasinya.

**Harus terjadi:** membuka **Home**. Aplikasi **tidak** error dan **tidak** tertutup.

(Opsional) Coba juga `{"screen":"https://google.com"}`: hasilnya harus tetap **Home**.

---

## Bagian 8 — Lembar ceklis dan pemecahan masalah

### Ceklis

| No | Tes | Uji wajib tugas | Expo Go | APK |
|---|---|---|---|---|
| 1 | Instan, ketuk ke Home | Foreground | ☐ | ☐ |
| 2 | 10 detik, background, ke Lokasi TPS | Background | ☐ | ☐ |
| 3 | 10 detik, ditutup, ke Lokasi TPS | Ditutup dari recent apps | ☐ | ☐ |
| 4 | Harian 20.00 tidak dobel | — | ☐ | ☐ |
| 5 | Batal satu | — | ☐ | ☐ |
| 6 | Batal semua | — | ☐ | ☐ |
| 7 | Setoran baru, ada notifikasi | — | ☐ | ☐ |
| 8 | Edit setoran, tidak ada notifikasi | — | ☐ | ☐ |
| 9 | Push foreground, ke Marketplace | Foreground | — | ☐ |
| 10 | Push background, ke Akun | Background | — | ☐ |
| 11 | Push ditutup, ke Lokasi TPS | Ditutup dari recent apps | — | ☐ |
| 12 | Push belum login, login lalu ke Marketplace | Belum login | — | ☐ |
| 13 | Data kosong, ke Home | data.screen kosong | — | ☐ |
| 14 | Data `/admin`, ke Home | data.screen tidak valid | — | ☐ |

### Pemecahan masalah

| Masalah | Penyebab yang mungkin | Solusi |
|---|---|---|
| Aplikasi langsung tertutup saat dibuka atau setelah login | APK lama (sebelum perbaikan peta) | Build ulang, copot APK lama, pasang yang baru |
| Dialog izin tidak muncul | Izin pernah ditolak | Buka Pengaturan, Aplikasi, Letcycle, Notifikasi, lalu aktifkan manual |
| Notifikasi tidak muncul sama sekali | Notifikasi atau baterai dibatasi | Ulangi langkah 1.2 |
| Notifikasi hanya masuk panel, tanpa banner | Channel lama atau importance rendah | Pastikan Channel ID `letcycle-reminders-v2`. Jika masih, copot lalu pasang ulang aplikasi |
| Tes 3 atau 11 gagal (tidak ada notifikasi saat ditutup) | HP membunuh aplikasi | Aktifkan Autostart, baterai "Tanpa batasan" |
| Notifikasi diketuk tapi hanya membuka Home | `data` salah ketik | JSON harus pakai tanda kutip ganda: `{"screen":"/marketplace"}` |
| "projectId EAS belum ada" | APK dibuat sebelum `eas init` | Build ulang APK |
| Push terkirim tapi tidak sampai | Token salah atau terpotong | Salin ulang token utuh dari HP |
| Muncul error `setNotificationChannelAsync ... NullPointerException` | Expo Go mengatur channel sendiri | Sudah ditangani di kode: notifikasi memakai channel bawaan. Muat ulang aplikasi (tekan `r` di terminal) |
| "Push token tidak tersedia di Expo Go Android" | Batasan Expo Go sejak SDK 53 | Normal. Uji push (tes 9–14) memakai APK |
| Expo Go tidak bisa terhubung | Beda Wi-Fi atau diblokir firewall | Pakai `npx expo start --tunnel` |
