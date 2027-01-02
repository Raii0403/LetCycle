-- DATA CONTOH untuk demo LetCycle. Minimal 5 baris untuk tiap jenis data:
-- tempat setor, kategori, berita, toko, barang, setoran, pesanan, favorit, dan keranjang.
--
-- CARA PAKAI
-- 1. Jalankan dulu migrations/20270103000000_add_stores_and_orders.sql.
-- 2. Ganti v_email di bawah dengan email akun yang kamu pakai masuk di aplikasi.
-- 3. Supabase Dashboard (project PRAKTIKUM) > SQL Editor > New query > tempel semua isi > Run.
--
-- Kalau SQL Editor menampilkan peringatan RLS, pilih "Run without RLS": file ini tidak membuat tabel.
--
-- Aman dijalankan ulang: baris yang sudah ada dilewati, data asli tidak diubah atau dihapus.
-- Semua nama, alamat, dan berita di sini karangan. Semua id data contoh diawali d0d0d0d0,
-- jadi bisa dihapus bersih dengan query di akhir file.

-- Satu blok do $seed$ = satu transaksi: kalau ada yang gagal, tidak ada data yang masuk setengah.
do $seed$
declare
  v_email text := 'admin@letcycle.test'; -- email akunmu di aplikasi
  v_password text := ''; -- isi kalau mau masuk sebagai penjual contoh; kosong = tidak bisa dipakai masuk

  v_me uuid;
  v_my_store uuid;
  v_store uuid;
  v_order uuid;
  v_seller uuid;
  v_status text;
  v_listing public.listings;
  v_statuses text[] := array['menunggu', 'siap_diambil', 'selesai', 'ditolak', 'dibatalkan'];
  i integer;

  -- Gambar barang disimpan langsung sebagai teks (data URI), jadi tidak perlu diunggah ke Storage.
  v_images jsonb := jsonb_build_object(
    'bangku', 'data:image/png;base64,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',
    'lampu', 'data:image/png;base64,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',
    'tas', 'data:image/png;base64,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',
    'keranjang', 'data:image/png;base64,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',
    'pot', 'data:image/png;base64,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',
    'vas', 'data:image/png;base64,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'
  );
begin
  -- Id tetap dari sebuah nama, supaya menjalankan ulang tidak menggandakan data.
  create or replace function pg_temp.demo_id(p_key text) returns uuid
  language sql immutable as $$ select ('d0d0d0d0' || substr(md5(p_key), 9))::uuid $$;

  v_me := (select id from auth.users where lower(email) = lower(trim(v_email)));
  if v_me is null then
    raise exception 'Akun % tidak ditemukan. Ganti v_email dengan email akunmu, lalu Run lagi.', v_email;
  end if;

  -- 1. Tempat setor ----------------------------------------------------------
  insert into public.collection_points (id, name, address, phone, latitude, longitude)
  select pg_temp.demo_id('place ' || name), name, address, null, latitude, longitude
  from (values
    ('Bank Sampah Lowokwaru (contoh)', 'Lowokwaru, Malang', -7.9425, 112.6205),
    ('Bank Sampah Dinoyo (contoh)', 'Dinoyo, Malang', -7.9440, 112.6080),
    ('Pos Daur Ulang Blimbing (contoh)', 'Blimbing, Malang', -7.9390, 112.6460),
    ('Bank Sampah Klojen (contoh)', 'Klojen, Malang', -7.9700, 112.6290),
    ('Rumah Kompos Sukun (contoh)', 'Sukun, Malang', -7.9930, 112.6180),
    ('Bank Sampah Sawojajar (contoh)', 'Sawojajar, Malang', -7.9720, 112.6580)
  ) as t (name, address, latitude, longitude)
  on conflict (id) do nothing;

  -- 2. Kategori sampah: hanya yang belum ada ---------------------------------
  insert into public.waste_categories (id, name, price_per_kg, icon, color)
  select pg_temp.demo_id('category ' || name), name, price, 'package', '#3A7D44'
  from (values
    ('Plastik PET', 4000), ('Plastik HDPE', 3500), ('Kertas', 2000), ('Logam', 12000), ('Kaca', 500)
  ) as t (name, price)
  where not exists (select 1 from public.waste_categories c where c.name = t.name)
  on conflict (id) do nothing;

  -- 3. Berita ----------------------------------------------------------------
  insert into public.news (id, title, body, created_at)
  select pg_temp.demo_id('news ' || title), title, body, now() - make_interval(days => days_ago)
  from (values
    ('Cara memilah sampah di rumah',
     E'Siapkan tiga wadah: sisa makanan, sampah yang bisa didaur ulang, dan sisanya.\n\nBotol, kardus, kaleng, dan kaca masuk wadah daur ulang. Bilas dulu supaya tidak berbau, lalu keringkan.\n\nKalau wadahnya sudah penuh, catat setoran di aplikasi dan bawa ke tempat setor terdekat.', 0),
    ('Lepas tutup botol sebelum menyetor',
     E'Botol PET dan tutupnya terbuat dari plastik yang berbeda, jadi diolah terpisah.\n\nKosongkan botol, lepas tutup dan labelnya, lalu tekan sampai pipih. Botol yang pipih lebih hemat tempat saat dibawa.', 2),
    ('Mengubah sisa dapur jadi kompos',
     E'Sisa sayur dan kulit buah bisa menjadi pupuk. Campurkan dengan daun kering di wadah berlubang.\n\nAduk seminggu sekali dan jaga tetap lembap. Kompos siap dipakai saat warnanya gelap dan baunya seperti tanah.', 4),
    ('Kenapa kertas basah ditolak?',
     E'Serat kertas yang basah mudah rusak dan berjamur, sehingga sulit diolah lagi.\n\nSimpan kertas dan kardus di tempat kering. Pisahkan juga kertas yang terkena minyak atau sisa makanan.', 7),
    ('Ide barang bekas yang laku dijual',
     E'Botol kaca bisa menjadi lampu meja, kain perca menjadi tas, dan kayu palet menjadi bangku.\n\nFoto barangmu di tempat terang, tulis ukurannya, lalu tayangkan dari menu Toko saya.', 10),
    ('Menyimpan kaca bekas dengan aman',
     E'Bungkus pecahan kaca dengan koran tebal dan beri tulisan "kaca" di luarnya.\n\nBotol dan stoples yang masih utuh cukup dibilas dan dikeringkan sebelum dibawa.', 14)
  ) as t (title, body, days_ago)
  on conflict (id) do nothing;

  -- 4. Lima penjual contoh. Trigger membuatkan profilnya, lalu masing-masing diberi toko.
  insert into auth.users (
    id, instance_id, aud, role, email, encrypted_password, email_confirmed_at,
    raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
    confirmation_token, recovery_token, email_change, email_change_token_new
  )
  select pg_temp.demo_id('user ' || name), '00000000-0000-0000-0000-000000000000',
    'authenticated', 'authenticated', lower(name) || '@letcycle.test',
    extensions.crypt(coalesce(nullif(v_password, ''), gen_random_uuid()::text), extensions.gen_salt('bf')),
    now(), '{"provider": "email", "providers": ["email"]}', jsonb_build_object('username', name),
    now(), now(), '', '', '', ''
  from unnest(array['Rani', 'Bima', 'Sari', 'Doni', 'Maya']) as name
  on conflict (id) do nothing;

  insert into auth.identities (id, user_id, provider_id, provider, identity_data, created_at, updated_at)
  select pg_temp.demo_id('identity ' || u.id), u.id, u.id::text, 'email',
    jsonb_build_object('sub', u.id::text, 'email', u.email, 'email_verified', true), now(), now()
  from auth.users u
  where u.email like '%@letcycle.test' and u.id::text like 'd0d0d0d0-%'
  on conflict (id) do nothing;

  update public.profiles
  set phone = '08000000000', city = 'Malang', pickup_address = 'Jalan Contoh No. 1, Malang'
  where id::text like 'd0d0d0d0-%' and pickup_address is null;

  insert into public.stores (id, owner_id, name, description, city)
  select pg_temp.demo_id('store ' || owner), pg_temp.demo_id('user ' || owner), name, description, city
  from (values
    ('Rani', 'Toko Rani', 'Perabot kecil dari kayu palet dan botol bekas.', 'Lowokwaru, Malang'),
    ('Bima', 'Bengkel Bima', 'Lampu dan hiasan dari botol kaca.', 'Blimbing, Malang'),
    ('Sari', 'Perca Sari', 'Tas dan dompet dari sisa kain jahitan.', 'Klojen, Malang'),
    ('Doni', 'Anyam Doni', 'Keranjang anyaman dari tali plastik bekas.', 'Sukun, Malang'),
    ('Maya', 'Kebun Maya', 'Pot dan vas dari kaleng dan botol bekas.', 'Dinoyo, Malang')
  ) as t (owner, name, description, city)
  on conflict do nothing;

  -- Tokomu sendiri dibuat hanya kalau belum ada.
  insert into public.stores (id, owner_id, name, description, city)
  select pg_temp.demo_id('store ' || v_me), v_me, 'Toko ' || left(trim(p.username), 35),
    'Barang buatan sendiri dari bahan bekas.', 'Malang'
  from public.profiles p where p.id = v_me
  on conflict (owner_id) do nothing;
  v_my_store := (select id from public.stores where owner_id = v_me);

  -- 5. Barang: tiga per penjual contoh, delapan di tokomu. Nomor = urutan di tokonya.
  insert into public.listings
    (id, user_id, store_id, name, price, category, condition, description, thumbnail, created_at)
  select pg_temp.demo_id('listing ' || s.id || t.no), s.owner_id, s.id, t.name, t.price, t.category,
    t.condition, t.description, v_images ->> t.kind, now() - make_interval(hours => t.no * 5 + length(t.owner))
  from (values
    ('Rani', 1, 'bangku', 'Bangku kayu palet', 85000, 'Furnitur', 'Seperti baru', 'Tinggi 40 cm, kuat untuk duduk orang dewasa.'),
    ('Rani', 2, 'lampu', 'Lampu botol kaca', 60000, 'Dekorasi', 'Baru', 'Lampu meja dari botol sirup, kabel 1,5 meter.'),
    ('Rani', 3, 'pot', 'Pot kaleng cat', 25000, 'Dekorasi', 'Bekas', 'Kaleng cat bekas yang sudah dilubangi bawahnya.'),
    ('Bima', 1, 'lampu', 'Lampu tidur hijau', 70000, 'Dekorasi', 'Baru', 'Cahayanya hangat, cocok di samping tempat tidur.'),
    ('Bima', 2, 'vas', 'Vas botol kaca', 30000, 'Dekorasi', 'Seperti baru', 'Tinggi 25 cm, sudah dibersihkan dan dihaluskan.'),
    ('Bima', 3, 'bangku', 'Bangku kayu jati', 145000, 'Furnitur', 'Bekas', 'Kayu jati bekas, ukuran 40 x 40 cm.'),
    ('Sari', 1, 'tas', 'Tas kain perca', 45000, 'Fashion', 'Baru', 'Jahitan dobel, muat buku ukuran A4.'),
    ('Sari', 2, 'tas', 'Tas belanja jeans', 55000, 'Fashion', 'Baru', 'Dari celana jeans bekas, kuat membawa 5 kg.'),
    ('Sari', 3, 'keranjang', 'Keranjang mainan', 28000, 'Lainnya', 'Baru', 'Dilapisi kain sisa supaya tidak tajam.'),
    ('Doni', 1, 'keranjang', 'Keranjang anyaman', 55000, 'Dapur', 'Baru', 'Anyaman tali plastik, tahan air.'),
    ('Doni', 2, 'keranjang', 'Keranjang cucian', 75000, 'Lainnya', 'Seperti baru', 'Tinggi 45 cm dengan dua pegangan.'),
    ('Doni', 3, 'tas', 'Tas pasar anyam', 40000, 'Aksesoris', 'Baru', 'Ringan dan bisa dicuci.'),
    ('Maya', 1, 'pot', 'Pot kaleng susu', 20000, 'Dekorasi', 'Bekas', 'Sudah dicat ulang dan dilubangi.'),
    ('Maya', 2, 'vas', 'Vas botol kecap', 22000, 'Dapur', 'Bekas', 'Pas untuk dua tangkai bunga.'),
    ('Maya', 3, 'pot', 'Tiga pot kaleng', 50000, 'Dekorasi', 'Seperti baru', 'Tiga ukuran berbeda, tanpa tanaman.'),
    ('saya', 1, 'bangku', 'Bangku teras palet', 95000, 'Furnitur', 'Baru', 'Panjang 60 cm, sudah dipernis.'),
    ('saya', 2, 'lampu', 'Lampu gantung', 65000, 'Dekorasi', 'Baru', 'Dari botol kaca bening, tanpa bohlam.'),
    ('saya', 3, 'tas', 'Tas kecil perca', 25000, 'Aksesoris', 'Baru', 'Muat HP dan dompet, memakai resleting.'),
    ('saya', 4, 'keranjang', 'Keranjang buah', 35000, 'Dapur', 'Baru', 'Diameter 25 cm.'),
    ('saya', 5, 'pot', 'Pot kaleng biskuit', 18000, 'Dekorasi', 'Bekas', 'Cocok untuk tanaman kaktus.'),
    ('saya', 6, 'vas', 'Vas botol sirup', 27000, 'Dekorasi', 'Seperti baru', 'Tinggi 30 cm.'),
    ('saya', 7, 'tas', 'Tas laptop perca', 80000, 'Fashion', 'Baru', 'Muat laptop 14 inci, berlapis busa.'),
    ('saya', 8, 'bangku', 'Bangku tinggi palet', 120000, 'Furnitur', 'Bekas', 'Tinggi 70 cm, cocok untuk meja dapur.')
  ) as t (owner, no, kind, name, price, category, condition, description)
  join public.stores s
    on s.owner_id = case when t.owner = 'saya' then v_me else pg_temp.demo_id('user ' || t.owner) end
  on conflict (id) do nothing;

  -- 6. Sepuluh pesanan: lima kamu beli, lima masuk ke tokomu. Setiap status ada satu.
  --    Kode ambil pesanan yang siap diambil di tokomu: DEM7.
  for i in 1..10 loop
    v_status := v_statuses[(i - 1) % 5 + 1];
    v_seller := pg_temp.demo_id('user ' || (array['Rani', 'Bima', 'Sari', 'Doni', 'Maya'])[(i - 1) % 5 + 1]);
    if i <= 5 then
      v_store := (select id from public.stores where owner_id = v_seller);
      v_listing := (select l from public.listings l where l.id = pg_temp.demo_id('listing ' || v_store || 1));
    else
      v_store := v_my_store;
      v_listing := (select l from public.listings l where l.id = pg_temp.demo_id('listing ' || v_store || (i - 5)));
    end if;
    v_order := pg_temp.demo_id('order ' || v_me || i);
    continue when v_listing.id is null or exists (select 1 from public.orders where id = v_order);
    -- Barangnya sudah dipesan orang lain (data contoh untuk akun kedua): lewati.
    continue when v_listing.status <> 'tersedia';

    insert into public.orders (
      id, buyer_id, buyer_name, store_id, status, pickup_date, note, total, reject_reason,
      pickup_address, seller_phone, created_at, accepted_at, completed_at, rejected_at, cancelled_at
    )
    select v_order, b.id, b.username, v_store, v_status, current_date + 1, 'Diambil sore hari.',
      v_listing.price,
      case when v_status = 'ditolak' then 'Barangnya retak saat dibersihkan.' end,
      case when v_status in ('siap_diambil', 'selesai') then 'Jalan Contoh No. 1, Malang' end,
      case when v_status in ('siap_diambil', 'selesai') then '08000000000' end,
      now() - make_interval(hours => i * 3),
      case when v_status in ('siap_diambil', 'selesai') then now() - interval '2 hours' end,
      case when v_status = 'selesai' then now() - interval '1 hour' end,
      case when v_status = 'ditolak' then now() - interval '1 hour' end,
      case when v_status = 'dibatalkan' then now() - interval '1 hour' end
    from public.profiles b where b.id = case when i <= 5 then v_me else v_seller end;

    insert into public.order_items (order_id, listing_id, name, price, image_path)
    values (v_order, v_listing.id, v_listing.name, v_listing.price, v_listing.thumbnail);
    if v_status in ('siap_diambil', 'selesai') then
      insert into public.order_codes (order_id, code) values (v_order, 'DEM' || i % 10);
    end if;
    update public.listings
    set status = case v_status when 'selesai' then 'terjual' else 'dipesan' end
    where id = v_listing.id and v_status in ('menunggu', 'siap_diambil', 'selesai');
  end loop;

  -- 7. Setoran: enam milikmu, dan satu dari tiap penjual contoh untuk ditimbang admin.
  --    Nilai dan poin dihitung sendiri oleh trigger.
  insert into public.deposits (
    id, user_id, category_id, category_name, weight_kg, place_name, note, status, admin_note,
    verified_at, created_at
  )
  select pg_temp.demo_id('deposit ' || v_me || t.no || t.owner),
    case when t.owner = 'saya' then v_me else pg_temp.demo_id('user ' || t.owner) end,
    (select c.id from public.waste_categories c where c.name = t.category limit 1), t.category,
    t.weight, 'Bank Sampah Lowokwaru (contoh)', 'Sudah dibersihkan', t.status, t.admin_note,
    case when t.status <> 'menunggu' then now() - make_interval(days => t.no) end,
    now() - make_interval(days => t.no)
  from (values
    ('saya', 0, 'Kertas', 3, 'menunggu', null),
    ('saya', 1, 'Plastik PET', 1.5, 'menunggu', null),
    ('saya', 3, 'Logam', 2, 'selesai', null),
    ('saya', 5, 'Plastik HDPE', 4, 'selesai', null),
    ('saya', 8, 'Kertas', 6.5, 'selesai', null),
    ('saya', 9, 'Kaca', 2, 'ditolak', 'Kacanya pecah dan belum dibungkus.'),
    ('Rani', 0, 'Plastik PET', 2.5, 'menunggu', null),
    ('Bima', 0, 'Kaca', 7, 'menunggu', null),
    ('Sari', 1, 'Kertas', 4, 'menunggu', null),
    ('Doni', 1, 'Plastik HDPE', 3, 'menunggu', null),
    ('Maya', 2, 'Logam', 1.2, 'menunggu', null)
  ) as t (owner, no, category, weight, status, admin_note)
  on conflict (id) do nothing;

  -- 8. Favorit dan isi keranjangmu: barang kedua tiap penjual contoh.
  insert into public.favorites (user_id, listing_id)
  select v_me, l.id from public.stores s
  join public.listings l on l.id = pg_temp.demo_id('listing ' || s.id || 2)
  where s.owner_id <> v_me
  on conflict (user_id, listing_id) do nothing;

  insert into public.cart_items (user_id, listing_id)
  select v_me, l.id from public.stores s
  join public.listings l on l.id = pg_temp.demo_id('listing ' || s.id || 3)
  where s.owner_id <> v_me and l.status = 'tersedia'
  on conflict (user_id, listing_id) do nothing;
end;
$seed$;

-- Ringkasan isi database sesudah dijalankan.
select
  (select count(*) from public.collection_points) as tempat,
  (select count(*) from public.waste_categories) as kategori,
  (select count(*) from public.news) as berita,
  (select count(*) from public.stores) as toko,
  (select count(*) from public.listings) as barang,
  (select count(*) from public.orders) as pesanan,
  (select count(*) from public.deposits) as setoran,
  (select count(*) from public.favorites) as favorit,
  (select count(*) from public.cart_items) as keranjang;

-- ===============================================================
-- MENGHAPUS SEMUA DATA CONTOH (jalankan terpisah, hapus tanda -- di depannya).
-- Barang dan pesanan yang dibuat di toko contoh ikut terhapus.
-- ===============================================================
-- begin;
-- delete from public.orders where id::text like 'd0d0d0d0-%';
-- delete from public.deposits where id::text like 'd0d0d0d0-%';
-- delete from public.news where id::text like 'd0d0d0d0-%';
-- delete from public.collection_points where id::text like 'd0d0d0d0-%';
-- delete from auth.users where id::text like 'd0d0d0d0-%'; -- toko, barang, dan pesanannya ikut
-- delete from public.listings where id::text like 'd0d0d0d0-%';
-- delete from public.stores where id::text like 'd0d0d0d0-%';
-- commit;
