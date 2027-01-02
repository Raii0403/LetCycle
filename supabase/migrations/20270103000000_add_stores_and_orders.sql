-- Toko, keranjang, pesanan, status setoran, token push, berita, dan foto untuk LetCycle.
-- Jalankan di Supabase Dashboard (project PRAKTIKUM) > SQL Editor > New query > Run.
-- Aman dijalankan ulang: tidak menghapus tabel atau data.
-- Syarat: tiga file migrasi sebelumnya sudah dijalankan. Kalau file role (20270102...)
-- dijalankan lagi, jalankan juga file ini sesudahnya karena izin profiles diatur ulang.

begin;

-- ---------------------------------------------------------------
-- 1. profiles: nomor HP, kota, dan alamat pengambilan.
--    Dibaca pemilik dan admin saja (kebijakan "profiles_select_own_or_admin").
-- ---------------------------------------------------------------
alter table public.profiles add column if not exists phone text;
alter table public.profiles add column if not exists city text;
alter table public.profiles add column if not exists pickup_address text;

-- Izin per kolom: role, id, dan created_at tidak ada di daftar, jadi tidak bisa diubah aplikasi.
grant update (username, phone, city, pickup_address) on public.profiles to authenticated;

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()) and length(trim(username)) between 1 and 40);

-- ---------------------------------------------------------------
-- 2. stores: satu akun satu toko. Tanpa alamat lengkap dan nomor HP,
--    karena tabel ini boleh dibaca semua pengguna yang login.
-- ---------------------------------------------------------------
create table if not exists public.stores (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null unique default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (length(trim(name)) between 3 and 40),
  description text not null default '',
  city text not null default '',
  is_open boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.stores enable row level security;
revoke all on public.stores from anon, authenticated;
grant select on public.stores to authenticated;
grant insert (name, description, city, is_open) on public.stores to authenticated;
grant update (name, description, city, is_open) on public.stores to authenticated;

drop policy if exists "stores_select_all" on public.stores;
drop policy if exists "stores_insert_own" on public.stores;
drop policy if exists "stores_update_own" on public.stores;
create policy "stores_select_all" on public.stores
  for select to authenticated using (true);
create policy "stores_insert_own" on public.stores
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "stores_update_own" on public.stores
  for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));

-- ---------------------------------------------------------------
-- 3. listings: barang milik toko, dengan foto, deskripsi, dan status.
-- ---------------------------------------------------------------
alter table public.listings add column if not exists store_id uuid references public.stores (id) on delete cascade;
alter table public.listings add column if not exists description text not null default '';
alter table public.listings add column if not exists image_path text;
alter table public.listings add column if not exists status text not null default 'tersedia'
  check (status in ('tersedia', 'dipesan', 'terjual'));

-- Kolom lama tetap ada, tetapi barang baru memakai data dari stores dan image_path.
alter table public.listings alter column seller_name drop not null;
alter table public.listings alter column city drop not null;
alter table public.listings alter column thumbnail drop not null;

-- Nama kategori lama disamakan dengan pilihan kategori di aplikasi.
update public.listings set category = case category
    when 'furniture' then 'Furnitur'
    when 'home-decoration' then 'Dekorasi'
    when 'kitchen-accessories' then 'Dapur'
  end
where category in ('furniture', 'home-decoration', 'kitchen-accessories');

-- Pemilik barang lama dibuatkan toko dari username-nya, lalu barangnya dimasukkan ke toko itu.
insert into public.stores (owner_id, name, city)
select p.id, 'Toko ' || left(trim(p.username), 35), coalesce(p.city, (
    select l.city from public.listings l
    where l.user_id = p.id and l.city is not null
    order by l.created_at desc limit 1
  ), '')
from public.profiles p
where exists (select 1 from public.listings l where l.user_id = p.id and l.store_id is null)
on conflict (owner_id) do nothing;

update public.listings l set store_id = s.id
from public.stores s
where l.store_id is null and s.owner_id = l.user_id;

create index if not exists listings_store_id_idx on public.listings (store_id);

-- Aplikasi tidak diberi izin menulis kolom status: 'dipesan' dan 'terjual' hanya lewat fungsi pesanan.
revoke all on public.listings from anon, authenticated;
grant select, delete on public.listings to authenticated;
grant insert (store_id, name, price, category, condition, description, image_path)
  on public.listings to authenticated;
grant update (name, price, category, condition, description, image_path)
  on public.listings to authenticated;

drop policy if exists "listings_insert_own" on public.listings;
drop policy if exists "listings_update_own" on public.listings;
drop policy if exists "listings_delete_own" on public.listings;
drop policy if exists "listings_delete_admin" on public.listings;
-- Foto wajib, dan harus berada di folder milik penjual sendiri.
create policy "listings_insert_own" on public.listings
  for insert to authenticated
  with check (
    user_id = (select auth.uid())
    and exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
    and image_path is not null
    and image_path like (select auth.uid())::text || '/%'
  );
-- Barang yang sedang dipesan atau sudah terjual tidak bisa diubah atau dihapus pemiliknya.
create policy "listings_update_own" on public.listings
  for update to authenticated
  using (user_id = (select auth.uid()) and status = 'tersedia')
  with check (
    user_id = (select auth.uid())
    and status = 'tersedia'
    and (image_path is null or image_path like (select auth.uid())::text || '/%')
  );
create policy "listings_delete_own" on public.listings
  for delete to authenticated
  using (user_id = (select auth.uid()) and status = 'tersedia');
create policy "listings_delete_admin" on public.listings
  for delete to authenticated
  using ((select public.is_admin()) and status <> 'dipesan');

-- ---------------------------------------------------------------
-- 4. cart_items dan favorites: hanya pemilik yang membaca dan mengubah.
-- ---------------------------------------------------------------
create table if not exists public.cart_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  listing_id uuid not null references public.listings (id) on delete cascade,
  created_at timestamptz not null default now(),
  unique (user_id, listing_id)
);

alter table public.cart_items enable row level security;
revoke all on public.cart_items from anon, authenticated;
grant select, delete on public.cart_items to authenticated;
grant insert (listing_id) on public.cart_items to authenticated;

drop policy if exists "cart_items_select_own" on public.cart_items;
drop policy if exists "cart_items_insert_own" on public.cart_items;
drop policy if exists "cart_items_delete_own" on public.cart_items;
create policy "cart_items_select_own" on public.cart_items
  for select to authenticated using (user_id = (select auth.uid()));
create policy "cart_items_insert_own" on public.cart_items
  for insert to authenticated with check (user_id = (select auth.uid()));
create policy "cart_items_delete_own" on public.cart_items
  for delete to authenticated using (user_id = (select auth.uid()));

-- favorites sudah ada sejak migrasi pertama. Favorit baru memakai listing_id;
-- baris lama yang menunjuk barang contoh tetap disimpan tetapi tidak ditampilkan.
alter table public.favorites add column if not exists listing_id uuid references public.listings (id) on delete cascade;
alter table public.favorites alter column product_id drop not null;
alter table public.favorites alter column name drop not null;
alter table public.favorites alter column price drop not null;
update public.favorites f set listing_id = l.id
from public.listings l
where f.listing_id is null and f.product_id = l.id::text;
create unique index if not exists favorites_user_listing_key on public.favorites (user_id, listing_id);

-- ---------------------------------------------------------------
-- 5. Pesanan. Aplikasi hanya boleh MEMBACA tiga tabel ini;
--    semua perubahan lewat fungsi di bagian 6.
-- ---------------------------------------------------------------
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid not null references auth.users (id) on delete cascade,
  buyer_name text not null,
  store_id uuid not null references public.stores (id) on delete cascade,
  status text not null default 'menunggu'
    check (status in ('menunggu', 'siap_diambil', 'selesai', 'ditolak', 'dibatalkan')),
  pickup_date date not null,
  note text not null default '',
  total bigint not null check (total > 0),
  reject_reason text,
  pickup_address text, -- diisi setelah penjual setuju
  seller_phone text,   -- diisi setelah penjual setuju
  created_at timestamptz not null default now(),
  accepted_at timestamptz,
  completed_at timestamptz,
  rejected_at timestamptz,
  cancelled_at timestamptz
);
create index if not exists orders_buyer_id_idx on public.orders (buyer_id);
create index if not exists orders_store_id_idx on public.orders (store_id);

-- Nama, harga, dan foto disalin supaya riwayat tidak berubah walau barangnya diubah atau dihapus.
create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  listing_id uuid references public.listings (id) on delete set null,
  name text not null,
  price integer not null,
  image_path text
);
create index if not exists order_items_order_id_idx on public.order_items (order_id);

-- Kode ambil dipisah dari orders supaya penjual tidak bisa membacanya.
create table if not exists public.order_codes (
  order_id uuid primary key references public.orders (id) on delete cascade,
  code text not null
);

alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_codes enable row level security;
revoke all on public.orders, public.order_items, public.order_codes from anon, authenticated;
grant select on public.orders, public.order_items, public.order_codes to authenticated;

drop policy if exists "orders_select_related" on public.orders;
create policy "orders_select_related" on public.orders
  for select to authenticated
  using (
    buyer_id = (select auth.uid())
    or exists (select 1 from public.stores s where s.id = store_id and s.owner_id = (select auth.uid()))
    or (select public.is_admin())
  );
-- Ikut aturan orders: barang terbaca hanya jika pesanannya terbaca.
drop policy if exists "order_items_select_related" on public.order_items;
create policy "order_items_select_related" on public.order_items
  for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id));
drop policy if exists "order_codes_select_buyer" on public.order_codes;
create policy "order_codes_select_buyer" on public.order_codes
  for select to authenticated
  using (exists (select 1 from public.orders o where o.id = order_id and o.buyer_id = (select auth.uid())));

-- ---------------------------------------------------------------
-- 6. Fungsi pesanan. security definer = berjalan sebagai pemilik tabel,
--    jadi setiap fungsi wajib memeriksa auth.uid() dan status sendiri.
-- ---------------------------------------------------------------
create or replace function public.create_order(
  p_listing_ids uuid[],
  p_pickup_date date,
  p_note text default ''
)
returns uuid
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_buyer uuid := auth.uid();
  v_ids uuid[];
  v_count integer;
  v_store_count integer;
  v_store_id uuid;
  v_store public.stores;
  v_taken text;
  v_total bigint;
  v_today date := (now() at time zone 'Asia/Jakarta')::date;
  v_order_id uuid;
begin
  if v_buyer is null then
    raise exception 'Masuk dulu untuk memesan.';
  end if;
  select array_agg(distinct x) into v_ids from unnest(p_listing_ids) as x where x is not null;
  if v_ids is null then
    raise exception 'Pilih barang yang mau dipesan.';
  end if;
  if p_pickup_date is null or p_pickup_date < v_today or p_pickup_date > v_today + 4 then
    raise exception 'Tanggal ambil tidak berlaku. Pilih tanggal lain.';
  end if;

  -- Kunci barisnya: pembeli lain yang memesan barang sama harus menunggu sampai fungsi ini selesai.
  perform 1 from public.listings where id = any (v_ids) order by id for update;

  select count(*), count(distinct store_id), min(store_id::text)::uuid, sum(price)
  into v_count, v_store_count, v_store_id, v_total
  from public.listings where id = any (v_ids);

  if v_count <> cardinality(v_ids) then
    raise exception 'Ada barang yang sudah dihapus penjual. Periksa lagi keranjangmu.';
  end if;
  select name into v_taken from public.listings
  where id = any (v_ids) and status <> 'tersedia' limit 1;
  if v_taken is not null then
    raise exception '% sudah dipesan orang lain.', v_taken;
  end if;
  if v_store_count <> 1 then
    raise exception 'Satu pesanan hanya untuk barang dari satu toko.';
  end if;

  select * into v_store from public.stores where id = v_store_id for share;
  if v_store.owner_id = v_buyer then
    raise exception 'Kamu tidak bisa membeli barang dari tokomu sendiri.';
  end if;
  if not v_store.is_open then
    raise exception '% sedang tutup.', v_store.name;
  end if;

  insert into public.orders (buyer_id, buyer_name, store_id, pickup_date, note, total)
  values (
    v_buyer,
    coalesce((select username from public.profiles where id = v_buyer), 'Pengguna'),
    v_store.id, p_pickup_date, left(trim(coalesce(p_note, '')), 300), v_total
  )
  returning id into v_order_id;

  insert into public.order_items (order_id, listing_id, name, price, image_path)
  select v_order_id, l.id, l.name, l.price, coalesce(l.image_path, l.thumbnail)
  from public.listings l where l.id = any (v_ids);

  update public.listings set status = 'dipesan' where id = any (v_ids);
  delete from public.cart_items where user_id = v_buyer and listing_id = any (v_ids);
  return v_order_id;
end;
$$;

-- Dipakai tiga fungsi penjual: mengunci pesanan dan memastikan yang memanggil adalah pemilik tokonya.
create or replace function public.lock_store_order(p_order_id uuid, p_status text)
returns public.orders
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders;
begin
  select o.* into v_order
  from public.orders o join public.stores s on s.id = o.store_id
  where o.id = p_order_id and s.owner_id = auth.uid()
  for update of o;
  if not found then
    raise exception 'Pesanan tidak ditemukan di tokomu.';
  end if;
  if v_order.status <> p_status then
    raise exception 'Status pesanan sudah berubah. Muat ulang daftar pesanan.';
  end if;
  return v_order;
end;
$$;

create or replace function public.accept_order(p_order_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders := public.lock_store_order(p_order_id, 'menunggu');
  v_seller public.profiles;
  -- Tanpa huruf dan angka yang mirip (0 O 1 I L).
  v_letters text := 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  v_code text := '';
begin
  select * into v_seller from public.profiles where id = auth.uid();
  if coalesce(trim(v_seller.pickup_address), '') = '' or coalesce(trim(v_seller.phone), '') = '' then
    raise exception 'Isi alamat pengambilan dan nomor HP di Atur toko sebelum menyetujui pesanan.';
  end if;
  for i in 1..4 loop
    v_code := v_code || substr(v_letters, 1 + floor(random() * length(v_letters))::integer, 1);
  end loop;

  update public.orders
  set status = 'siap_diambil', accepted_at = now(),
      pickup_address = trim(v_seller.pickup_address), seller_phone = trim(v_seller.phone)
  where id = v_order.id;
  insert into public.order_codes (order_id, code) values (v_order.id, v_code);
end;
$$;

create or replace function public.reject_order(p_order_id uuid, p_reason text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders := public.lock_store_order(p_order_id, 'menunggu');
begin
  if coalesce(trim(p_reason), '') = '' then
    raise exception 'Alasan penolakan wajib diisi.';
  end if;
  update public.orders
  set status = 'ditolak', rejected_at = now(), reject_reason = left(trim(p_reason), 300)
  where id = v_order.id;
  update public.listings set status = 'tersedia'
  where status = 'dipesan'
    and id in (select listing_id from public.order_items where order_id = v_order.id);
end;
$$;

create or replace function public.cancel_order(p_order_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders;
begin
  select * into v_order from public.orders
  where id = p_order_id and buyer_id = auth.uid() for update;
  if not found then
    raise exception 'Pesanan tidak ditemukan.';
  end if;
  if v_order.status not in ('menunggu', 'siap_diambil') then
    raise exception 'Pesanan ini sudah tidak bisa dibatalkan.';
  end if;
  update public.orders set status = 'dibatalkan', cancelled_at = now() where id = v_order.id;
  update public.listings set status = 'tersedia'
  where status = 'dipesan'
    and id in (select listing_id from public.order_items where order_id = v_order.id);
end;
$$;

create or replace function public.complete_order(p_order_id uuid, p_code text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_order public.orders := public.lock_store_order(p_order_id, 'siap_diambil');
begin
  if not exists (
    select 1 from public.order_codes
    where order_id = v_order.id and code = upper(trim(coalesce(p_code, '')))
  ) then
    raise exception 'Kode ambil tidak cocok. Minta pembeli menunjukkan kodenya.';
  end if;
  update public.orders set status = 'selesai', completed_at = now() where id = v_order.id;
  update public.listings set status = 'terjual'
  where id in (select listing_id from public.order_items where order_id = v_order.id);
end;
$$;

-- ---------------------------------------------------------------
-- 7. deposits: status dan hasil timbangan admin.
-- ---------------------------------------------------------------
-- Saat kolom dibuat, data lama terisi 'selesai'. Sesudahnya bawaannya 'menunggu'.
alter table public.deposits add column if not exists status text not null default 'selesai'
  check (status in ('menunggu', 'selesai', 'ditolak'));
alter table public.deposits alter column status set default 'menunggu';
alter table public.deposits add column if not exists place_name text not null default '';
alter table public.deposits add column if not exists photo_path text;
alter table public.deposits add column if not exists note text not null default '';
alter table public.deposits add column if not exists admin_note text;
alter table public.deposits add column if not exists verified_at timestamptz;
alter table public.deposits add column if not exists verified_by uuid references auth.users (id) on delete set null;

-- Nilai dan poin selalu dihitung di sini, bukan di aplikasi. 1 kg = 10 poin.
create or replace function public.calculate_deposit()
returns trigger
language plpgsql
set search_path = ''
as $$
declare
  v_category public.waste_categories;
  v_price numeric;
begin
  -- Kategori yang dihapus admin mengosongkan category_id; nilai setoran lama tidak ikut berubah.
  if tg_op = 'UPDATE' and new.status = old.status and new.weight_kg = old.weight_kg
     and (new.category_id is null or new.category_id = old.category_id) then
    return new;
  end if;
  if new.status = 'ditolak' then
    new.amount := 0;
    new.points := 0;
    return new;
  end if;
  if new.weight_kg <= 0 or new.weight_kg > 1000 then
    raise exception 'Berat harus lebih dari 0 dan paling banyak 1.000 kg.';
  end if;

  select * into v_category from public.waste_categories where id = new.category_id;
  if found then
    v_price := v_category.price_per_kg;
    new.category_name := v_category.name;
  elsif tg_op = 'UPDATE' then
    v_price := old.amount / old.weight_kg; -- kategorinya sudah dihapus: pakai harga saat dicatat
  else
    raise exception 'Pilih bahan yang disetor.';
  end if;
  new.amount := round(v_price * new.weight_kg);
  new.points := round(new.weight_kg * 10);
  return new;
end;
$$;

drop trigger if exists calculate_deposit_before_save on public.deposits;
create trigger calculate_deposit_before_save
  before insert or update on public.deposits
  for each row execute function public.calculate_deposit();

revoke all on public.deposits from anon, authenticated;
grant select, delete on public.deposits to authenticated;
grant insert (category_id, weight_kg, bottle_count, place_name, photo_path, note)
  on public.deposits to authenticated;
grant update (category_id, weight_kg, bottle_count, place_name, photo_path, note)
  on public.deposits to authenticated;

drop policy if exists "deposits_insert_own" on public.deposits;
drop policy if exists "deposits_update_own" on public.deposits;
drop policy if exists "deposits_delete_own" on public.deposits;
create policy "deposits_insert_own" on public.deposits
  for insert to authenticated
  with check (
    user_id = (select auth.uid()) and status = 'menunggu'
    and (photo_path is null or photo_path like (select auth.uid())::text || '/%')
  );
create policy "deposits_update_own" on public.deposits
  for update to authenticated
  using (user_id = (select auth.uid()) and status = 'menunggu')
  with check (
    user_id = (select auth.uid()) and status = 'menunggu'
    and (photo_path is null or photo_path like (select auth.uid())::text || '/%')
  );
create policy "deposits_delete_own" on public.deposits
  for delete to authenticated
  using (user_id = (select auth.uid()) and status = 'menunggu');

-- Satu-satunya cara mengubah status setoran.
create or replace function public.verify_deposit(
  p_deposit_id uuid,
  p_status text,
  p_weight_kg numeric default null,
  p_reason text default null
)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not public.is_admin() then
    raise exception 'Hanya admin yang boleh memproses setoran.';
  end if;
  if p_status is null or p_status not in ('selesai', 'ditolak') then
    raise exception 'Status setoran tidak dikenal.';
  end if;
  if p_status = 'ditolak' and coalesce(trim(p_reason), '') = '' then
    raise exception 'Alasan penolakan wajib diisi.';
  end if;

  update public.deposits
  set status = p_status,
      weight_kg = case when p_status = 'selesai' then coalesce(p_weight_kg, weight_kg) else weight_kg end,
      admin_note = nullif(left(trim(coalesce(p_reason, '')), 300), ''),
      verified_at = now(),
      verified_by = auth.uid()
  where id = p_deposit_id and status = 'menunggu';
  if not found then
    raise exception 'Setoran ini sudah diproses atau dibatalkan. Muat ulang daftar.';
  end if;
end;
$$;

-- ---------------------------------------------------------------
-- 8. push_tokens: satu baris untuk tiap perangkat.
-- ---------------------------------------------------------------
create table if not exists public.push_tokens (
  token text primary key,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.push_tokens enable row level security;
revoke all on public.push_tokens from anon, authenticated;
grant select, delete on public.push_tokens to authenticated;

drop policy if exists "push_tokens_select_own" on public.push_tokens;
drop policy if exists "push_tokens_delete_own" on public.push_tokens;
create policy "push_tokens_select_own" on public.push_tokens
  for select to authenticated using (user_id = (select auth.uid()));
create policy "push_tokens_delete_own" on public.push_tokens
  for delete to authenticated using (user_id = (select auth.uid()));

-- Menyimpan lewat fungsi: kalau HP yang sama dipakai akun lain, token berpindah ke akun yang sekarang
-- login, sehingga notifikasi akun lama tidak muncul di HP itu.
create or replace function public.save_push_token(p_token text)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if auth.uid() is null then
    raise exception 'Masuk dulu untuk menyimpan token.';
  end if;
  if p_token is null or p_token not like 'ExponentPushToken[%]' or length(p_token) > 200 then
    raise exception 'Token push tidak dikenal.';
  end if;
  insert into public.push_tokens (token, user_id) values (p_token, auth.uid())
  on conflict (token) do update set user_id = excluded.user_id, created_at = now();
end;
$$;

-- Token penyetor: hanya untuk admin.
create or replace function public.get_deposit_push_tokens(p_deposit_id uuid)
returns setof text
language sql
stable
security definer
set search_path = ''
as $$
  select t.token
  from public.deposits d join public.push_tokens t on t.user_id = d.user_id
  where d.id = p_deposit_id and public.is_admin();
$$;

-- Pembeli mendapat token pemilik toko, pemilik toko mendapat token pembeli. Selain itu kosong.
create or replace function public.get_order_push_tokens(p_order_id uuid)
returns setof text
language sql
stable
security definer
set search_path = ''
as $$
  select t.token
  from public.orders o
  join public.stores s on s.id = o.store_id
  join public.push_tokens t
    on (o.buyer_id = auth.uid() and t.user_id = s.owner_id)
    or (s.owner_id = auth.uid() and t.user_id = o.buyer_id)
  where o.id = p_order_id;
$$;

-- ---------------------------------------------------------------
-- 9. news: berita di Beranda. Semua yang login membaca, hanya admin yang menulis.
-- ---------------------------------------------------------------
create table if not exists public.news (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(trim(title)) between 3 and 100),
  body text not null check (length(trim(body)) between 1 and 5000),
  image_path text,
  created_at timestamptz not null default now()
);

alter table public.news enable row level security;
revoke all on public.news from anon, authenticated;
grant select, delete on public.news to authenticated;
grant insert (title, body, image_path) on public.news to authenticated;
grant update (title, body, image_path) on public.news to authenticated;

drop policy if exists "news_select_all" on public.news;
drop policy if exists "news_insert_admin" on public.news;
drop policy if exists "news_update_admin" on public.news;
drop policy if exists "news_delete_admin" on public.news;
create policy "news_select_all" on public.news
  for select to authenticated using (true);
create policy "news_insert_admin" on public.news
  for insert to authenticated with check ((select public.is_admin()));
create policy "news_update_admin" on public.news
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "news_delete_admin" on public.news
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------
-- 10. Siapa yang boleh menjalankan fungsi: hanya pengguna yang login.
-- ---------------------------------------------------------------
revoke all on function public.lock_store_order(uuid, text) from public, anon, authenticated;
revoke all on function public.calculate_deposit() from public, anon, authenticated;

revoke all on function public.create_order(uuid[], date, text) from public, anon;
revoke all on function public.accept_order(uuid) from public, anon;
revoke all on function public.reject_order(uuid, text) from public, anon;
revoke all on function public.cancel_order(uuid) from public, anon;
revoke all on function public.complete_order(uuid, text) from public, anon;
revoke all on function public.verify_deposit(uuid, text, numeric, text) from public, anon;
revoke all on function public.save_push_token(text) from public, anon;
revoke all on function public.get_deposit_push_tokens(uuid) from public, anon;
revoke all on function public.get_order_push_tokens(uuid) from public, anon;

grant execute on function public.create_order(uuid[], date, text) to authenticated;
grant execute on function public.accept_order(uuid) to authenticated;
grant execute on function public.reject_order(uuid, text) to authenticated;
grant execute on function public.cancel_order(uuid) to authenticated;
grant execute on function public.complete_order(uuid, text) to authenticated;
grant execute on function public.verify_deposit(uuid, text, numeric, text) to authenticated;
grant execute on function public.save_push_token(text) to authenticated;
grant execute on function public.get_deposit_push_tokens(uuid) to authenticated;
grant execute on function public.get_order_push_tokens(uuid) to authenticated;

-- ---------------------------------------------------------------
-- 11. Storage: foto barang dan berita (publik), foto setoran (privat).
--     Nama file selalu <id pengguna>/<nama>.jpg.
-- ---------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('listing-photos', 'listing-photos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('deposit-photos', 'deposit-photos', false, 5242880, array['image/jpeg', 'image/png', 'image/webp']),
  ('news-photos', 'news-photos', true, 5242880, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "letcycle_photos_insert_own" on storage.objects;
drop policy if exists "letcycle_photos_delete_own" on storage.objects;
drop policy if exists "letcycle_photos_select_own_or_admin" on storage.objects;
create policy "letcycle_photos_insert_own" on storage.objects
  for insert to authenticated
  with check (
    bucket_id in ('listing-photos', 'deposit-photos', 'news-photos')
    and (storage.foldername(name))[1] = (select auth.uid())::text
    and (bucket_id <> 'news-photos' or (select public.is_admin()))
  );
create policy "letcycle_photos_delete_own" on storage.objects
  for delete to authenticated
  using (
    bucket_id in ('listing-photos', 'deposit-photos', 'news-photos')
    and (storage.foldername(name))[1] = (select auth.uid())::text
  );
-- Foto di bucket publik tetap bisa dilihat lewat alamat publiknya tanpa kebijakan ini.
create policy "letcycle_photos_select_own_or_admin" on storage.objects
  for select to authenticated
  using (
    bucket_id in ('listing-photos', 'deposit-photos', 'news-photos')
    and ((storage.foldername(name))[1] = (select auth.uid())::text or (select public.is_admin()))
  );

commit;

-- ===============================================================
-- QUERY BANTUAN (jalankan terpisah, hapus tanda -- di depannya)
-- ===============================================================

-- A. Menjadikan satu email sebagai admin (ganti emailnya), lalu cek hasilnya.
--    Setelah itu keluar dan masuk lagi di aplikasi.
-- update public.profiles set role = 'admin'
-- where id = (select id from auth.users where email = 'ganti@email.com');
-- select p.username, u.email, p.role from public.profiles p join auth.users u on u.id = p.id;
