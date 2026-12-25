# Catatan Demo Modul 3

## Langkah 1 — Fondasi asynchronous dan tipe

**File yang ditambahkan**

- `utils/delay.ts`
- `types/api.ts`
- `types/product.ts`
- `types/article.ts`
- `services/api.ts`
- `components/Loading.tsx`
- `components/ErrorMessage.tsx`

**Cara kerjanya**

- `delay(ms)` membuat Promise yang selesai setelah `setTimeout`.
- `fetchJson<T>()` mengambil data dengan `fetch`, memeriksa `response.ok`, lalu mengubah respons menjadi JSON bertipe `T`. Fungsi ini memakai `resolve` jika berhasil dan `reject` jika server, jaringan, atau timeout bermasalah.
- Interface mendeskripsikan bentuk respons produk dan post dari API, serta bentuk artikel yang dipakai aplikasi.
- `Loading` dan `ErrorMessage` adalah tampilan bersama agar layar bisa menunjukkan proses memuat atau menawarkan tombol coba lagi.

**Kaitan dengan rubrik**

- **Async function dan Promise:** `delay` adalah custom Promise; `fetchJson` membungkus proses fetch dalam Promise.
- **`.then()`, `resolve()`, dan `reject()`:** `fetchJson` memakai `.then()` untuk memproses respons, `resolve()` untuk hasil sukses, dan `reject()` untuk kegagalan.
- **Interface:** `ApiResponse<T>`, `ProductApi`, `PostApi`, dan `Article` memberi bentuk yang jelas pada data.

## Langkah 2 — Marketplace dari API

**File yang ditambahkan atau diubah**

- `services/productService.ts`
- `app/marketplace.tsx`

**Cara kerjanya**

- `getProducts()` memakai `await` untuk mengambil respons produk, menunggu satu detik agar tampilan loading terlihat, lalu memetakan data mentah ke interface `Product` yang sudah ada. Contohnya, `title` API menjadi `name` aplikasi.
- Hasil yang berhasil disimpan dalam cache sederhana di dalam modul. Pemanggilan berikutnya memakai `Promise.resolve(cache)`.
- Marketplace memakai state untuk daftar produk, status loading, dan pesan error. Tombol coba lagi menjalankan pemuatan ulang.
- Filter memakai daftar dari state `products` dan `keyword`. Debounce 300 ms, cleanup `clearTimeout`, dan `useMemo` tetap dipakai.

**Kaitan dengan rubrik**

- **Mengambil data External API dengan Interface:** `ProductApi` menjadi bentuk data mentah, lalu mapper membuat object `Product`.
- **Async function:** `getProducts()` memakai `async/await`; `delay()` adalah custom async helper berbasis Promise.
- **Modifikasi langsung:** bagian URL, jeda, ikon default, atau aturan pemetaan dapat diubah sebagai latihan yang mudah diamati.

## Langkah 3 — Berita dan tips dari API

**File yang ditambahkan atau diubah**

- `services/articleService.ts`
- `components/home/home-sections.tsx`
- `app/index.tsx`

**Cara kerjanya**

- `getArticles()` mengambil daftar post dan memakai rantai `.then()` untuk memetakan tiap post ke `Article`, tanpa `async/await`.
- Tag pertama menjadi kategori. Waktu baca dihitung dari jumlah kata pada `body` dengan perkiraan 200 kata per menit dan minimal satu menit. Tanggal, ikon, dan warna memakai nilai default.
- `NewsSection` memiliki state loading dan error, serta tombol untuk mencoba mengambil artikel lagi. Chip filter dibentuk dari kategori unik yang berhasil diterima, ditambah “Semua”.
- Data statis di `data/home.ts` tetap disimpan.

**Kaitan dengan rubrik**

- **Mengambil data External API dengan Interface:** respons post bertipe `PostsApiResponse` dan hasil pemetaan bertipe `Article`.
- **`.then()`:** alur service memproses respons dan hasil pemetaan secara berantai; kegagalan diteruskan ke `.catch()`.
- **Modifikasi langsung:** tag kategori atau rumus waktu baca dapat diubah lalu hasilnya dilihat pada kartu berita.

## Langkah 4 — Profil Akun dari API

**File yang ditambahkan atau diubah**

- `types/user.ts`
- `app/account.tsx`

**Cara kerjanya**

- Halaman Akun mengambil `/users/1` dengan `fetchJson<User>()`.
- `.then()` menyimpan data pengguna ke state. Halaman menunjukkan nama dari `firstName` dan `lastName`, serta menyediakan loading, pesan error, dan coba lagi.
- Navigasi kembali yang sudah ada tetap berjalan.

**Kaitan dengan rubrik**

- **Mengambil data External API dengan Interface:** respons pengguna diketik dengan interface `User`.
- **`.then()`:** hasil fetch disimpan ke state melalui `.then()`, sedangkan kegagalan ditangani dengan `.catch()`.
- **Modifikasi langsung:** ganti ID pada URL untuk meminta profil lain, atau ubah field nama yang ditampilkan.

## Tiga pertanyaan yang mungkin ditanyakan

### 1. Kenapa fungsi `async` mengembalikan Promise? Apa beda `return` dan `resolve`?

Fungsi yang diberi `async` selalu menghasilkan Promise. Nilai yang dikembalikan dengan `return` menjadi hasil sukses Promise tersebut; kalau terjadi error, Promise ditolak. `resolve` adalah fungsi yang diberikan oleh `new Promise((resolve, reject) => ...)` untuk menandai bahwa Promise selesai dengan hasil sukses. Jadi `return` dipakai di dalam fungsi, sedangkan `resolve` dipakai untuk menyelesaikan Promise yang dibuat manual. `reject` menyelesaikan Promise dengan kondisi gagal.

### 2. Kenapa `useEffect` tidak bisa langsung `async`? Apa fungsi dependency array `[]`, dan apa arti `response.ok`? Apa beda GET dan POST?

Callback `useEffect` dipakai untuk pekerjaan efek dan boleh mengembalikan fungsi cleanup. Fungsi `async` selalu mengembalikan Promise, bukan fungsi cleanup, jadi buat fungsi `async` di dalam effect lalu panggil dari sana. Dependency array `[]` berarti effect berjalan saat komponen dipasang (mount), bukan setiap render. `response.ok` bernilai `true` untuk status HTTP sukses, yaitu rentang 200–299. GET biasanya meminta atau membaca data; POST biasanya mengirim data baru ke server lewat body request.

### 3. Kenapa debounce memakai `setTimeout` dan `clearTimeout`? Apa bedanya dengan `setTimeout` pada API?

Debounce menunda pemrosesan pencarian selama 300 ms supaya pencarian hanya diperbarui setelah pengguna berhenti mengetik. Setiap perubahan input membersihkan timer sebelumnya dengan `clearTimeout`, sehingga timer lama tidak ikut berjalan. Timer debounce hanya mengatur waktu pemrosesan input di aplikasi; fetch API adalah permintaan jaringan yang berjalan asynchronous dan waktunya bergantung pada server serta jaringan. Timeout di `fetchJson` berbeda lagi: timer itu menolak Promise jika permintaan belum selesai dalam batas waktu yang ditentukan.

---

# Catatan Demo Modul 6 — Push Notification

Fokus: notifikasi yang diketuk membuka aplikasi (termasuk versi `.apk`) langsung ke layar yang sesuai.

## Alur kode

**File yang ditambahkan**

- `lib/notificationService.ts`: handler foreground, channel Android `letcycle-reminders-v2` (importance HIGH), izin, kirim instan, 10 detik, harian 20.00, batal satu atau semua, notifikasi setoran, dan Expo Push Token.
- `lib/notificationRouting.ts`: `getNotificationRoute(data)` membaca `data.screen` dan mencocokkannya dengan `ALLOWED_ROUTES`. Nilai kosong atau tidak dikenal menghasilkan `"/"`.
- `hooks/useNotificationObserver.ts`: tiga listener plus tujuan tertunda.
- `app/(app)/local.tsx`: layar demo notifikasi lokal.
- `app/(app)/push.tsx`: layar untuk mengambil Expo Push Token.
- `eas.json`: profil `preview` untuk membangun APK.

**File yang diubah**

- `app.json`: plugin `expo-notifications`.
- `app/_layout.tsx`: memanggil `useNotificationObserver` dan mendaftarkan layar `local` dan `push`.
- `components/home/data-sections.tsx`: notifikasi "Setoran berhasil dicatat".
- `app/(app)/account.tsx`: tombol menuju kedua layar demo.
- `context/ProfilePhotoContext.tsx`: pengecekan izin diperbaiki (`status === "granted"`) dan notifikasi dibungkus try/catch.

**Urutan saat notifikasi diketuk**

1. Isi notifikasi membawa `data: { screen: "/location" }`.
2. Pengetukan ditangkap salah satu jalur berikut:
   - **Foreground:** `addNotificationReceivedListener`. Notifikasi hanya dicatat, banner diatur oleh `setNotificationHandler`.
   - **Background:** `addNotificationResponseReceivedListener` menerima ketukan.
   - **Cold start** (aplikasi ditutup dari recent apps): `getLastNotificationResponse()` dibaca sekali saat `RootNavigator` dipasang.
3. `handleResponse` membuat kunci `identifier:date:action`. Kunci yang sudah ada di `handled` diabaikan, sehingga satu ketukan tidak diproses dua kali. Tanggal ikut dipakai karena pengingat harian memakai ID yang sama setiap hari.
4. Rute hasil `getNotificationRoute` disimpan di state `pending`.
5. Effect kedua menunggu sampai `isLoading === false`, user sudah login, dan sudah tidak berada di grup `(auth)`. Setelah itu ia memanggil `router.replace(pending)` (sama seperti bottom nav) lalu `clearLastNotificationResponse()`.
6. Jika user belum login, guard lama membawanya ke `/login`. Setelah login berhasil, guard pindah ke `/`, lalu `pending` membuka tujuan.
7. Saat cleanup, kedua listener dilepas dengan `.remove()`.

## Kaitan dengan rubrik

| Rubrik | Bukti di kode |
| --- | --- |
| Izin notifikasi | `ensurePermission()`: `getPermissionsAsync` lalu `requestPermissionsAsync` |
| Channel Android | `ensureChannel()`: `AndroidImportance.HIGH`, ID baru `-v2` |
| Notifikasi lokal instan / terjadwal | `sendNow`, `sendInSeconds(10)`, `scheduleDaily(20, 0)` |
| Batal notifikasi | `cancelById(id)` dan `cancelAll()` di layar `/local` |
| Push notification | `getPushToken()` → `getExpoPushTokenAsync({ projectId })` di layar `/push` |
| Listener dan cleanup | `useNotificationObserver`: dua listener dilepas dengan `.remove()` |
| Deep link dari notifikasi | `data.screen` → `getNotificationRoute` → `router.replace` |
| Sesuai tema aplikasi | notifikasi "Setoran berhasil dicatat" berisi berat dan poin |
| APK | `eas.json` profil `preview` dengan `buildType: "apk"` |

## 5 pertanyaan yang mungkin ditanyakan

### 1. Kenapa `channelId` ditaruh di `trigger`, bukan di `content`?

Di SDK 58, `channelId` adalah bagian dari tipe trigger (`ChannelAwareTriggerInput`, `DailyTriggerInput`, dan lainnya), bukan isi pesan. Untuk notifikasi instan, Android memakai `{ channelId }`, sedangkan iOS memakai `null` karena iOS tidak mengenal channel.

### 2. Kenapa ID channel diganti menjadi `letcycle-reminders-v2`?

Setelah channel dibuat, Android menyerahkan pengaturan importance ke pengguna, sehingga aplikasi tidak bisa menaikkannya lewat kode. Agar importance HIGH berlaku (notifikasi muncul sebagai banner di atas layar), dipakai ID channel baru.

### 3. Apa beda foreground, background, dan cold start?

- **Foreground:** aplikasi sedang terbuka. Notifikasi masuk lewat `addNotificationReceivedListener`, dan `setNotificationHandler` menentukan banner tetap tampil.
- **Background:** aplikasi masih hidup di belakang. Ketukan datang lewat `addNotificationResponseReceivedListener`.
- **Cold start:** aplikasi sudah mati. Listener belum terpasang saat notifikasi diketuk, jadi ketukan dibaca dengan `getLastNotificationResponse()` saat aplikasi mulai, lalu dihapus dengan `clearLastNotificationResponse()` agar tidak terbuka ulang.

### 4. Kenapa tidak langsung `router.replace` begitu notifikasi diketuk?

Saat cold start, sesi Supabase belum selesai dimuat (`isLoading`) dan `Stack` belum dirender, sehingga navigasi bisa gagal. User yang belum login juga harus tetap ke halaman login dulu. Karena itu tujuan disimpan di `pending` dan baru dibuka saat semua syarat terpenuhi.

### 5. Bagaimana mencegah data notifikasi yang berbahaya atau salah?

`data.screen` tidak pernah dipakai mentah. `getNotificationRoute` hanya menerima rute di `ALLOWED_ROUTES`. Nilai lain, seperti string kosong, bukan string, `/admin`, atau URL luar, dibelokkan ke `"/"`.

## 5 latihan live code

1. **Ubah jam pengingat harian** menjadi 07.30: di `app/(app)/local.tsx`, ganti `scheduleDaily(20, 0)` menjadi `scheduleDaily(7, 30)` dan sesuaikan label tombolnya.
2. **Ubah jeda notifikasi** dari 10 menjadi 5 detik: ganti `sendInSeconds(10)` menjadi `sendInSeconds(5)` beserta teks statusnya.
3. **Ubah layar tujuan** ajakan memilah ke Marketplace: di `lib/notificationService.ts`, ubah `messages.sort.screen` menjadi `"/marketplace"`.
4. **Tambah rute yang diizinkan**: tambahkan `"/camera"` ke `ALLOWED_ROUTES`, lalu kirim push dengan data `{"screen": "/camera"}`. Coba juga kirim rute yang tidak ada di daftar dan tunjukkan bahwa aplikasi membuka Home.
5. **Ubah isi notifikasi setoran**: di `notifyDepositSaved`, tambahkan nilai rupiah, misalnya parameter `amount` yang dikirim dari `payload.amount` di `data-sections.tsx` dan diformat dengan `formatCompactRupiah`.
