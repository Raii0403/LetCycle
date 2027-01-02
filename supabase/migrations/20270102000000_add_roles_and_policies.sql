-- Role admin dan user untuk LetCycle.
-- Jalankan di Supabase Dashboard (project PRAKTIKUM) > SQL Editor > New query > Run.
-- Aman dijalankan ulang: tidak menghapus tabel atau data.
-- Syarat: dua file migrasi sebelumnya sudah pernah dijalankan.

begin;

-- ---------------------------------------------------------------
-- 1. Tabel profiles: satu baris untuk tiap akun, berisi role.
-- ---------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null,
  role text not null default 'user' check (role in ('user', 'admin')),
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

-- Aplikasi hanya boleh MEMBACA profiles. Karena tidak ada izin insert/update/delete,
-- pengguna tidak bisa mengubah role miliknya. Role hanya diubah lewat SQL Editor.
revoke all on public.profiles from anon, authenticated;
grant select on public.profiles to authenticated;

-- Membuat profil otomatis setiap ada pendaftar baru. Role selalu 'user':
-- role tidak pernah diambil dari data yang dikirim aplikasi.
create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, username)
  values (
    new.id,
    coalesce(
      nullif(trim(new.raw_user_meta_data ->> 'username'), ''),
      nullif(split_part(new.email, '@', 1), ''),
      'Pengguna'
    )
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

revoke all on function public.create_profile_for_new_user() from public, anon, authenticated;

drop trigger if exists create_profile_after_signup on auth.users;
create trigger create_profile_after_signup
  after insert on auth.users
  for each row execute function public.create_profile_for_new_user();

-- Mengisi profil untuk akun lama. Profil yang sudah ada tidak diubah.
insert into public.profiles (id, username)
select
  u.id,
  coalesce(
    nullif(trim(u.raw_user_meta_data ->> 'username'), ''),
    nullif(split_part(u.email, '@', 1), ''),
    'Pengguna'
  )
from auth.users u
on conflict (id) do nothing;

-- ---------------------------------------------------------------
-- 2. Fungsi is_admin(): true jika pengguna yang login adalah admin.
-- security definer = membaca profiles tanpa terkena RLS (mencegah rekursi).
-- search_path kosong = nama tabel harus lengkap, jadi tidak bisa dibelokkan.
-- ---------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.profiles
    where id = (select auth.uid()) and role = 'admin'
  );
$$;

revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "profiles_select_own_or_admin" on public.profiles;
create policy "profiles_select_own_or_admin" on public.profiles
  for select to authenticated
  using (id = (select auth.uid()) or (select public.is_admin()));

-- ---------------------------------------------------------------
-- 3. waste_categories: semua yang login membaca, hanya admin mengelola.
-- ---------------------------------------------------------------
-- Data bersama tidak harus punya pemilik, dan tidak ikut hilang saat akun pembuatnya dihapus.
alter table public.waste_categories alter column user_id drop not null;
alter table public.waste_categories drop constraint if exists waste_categories_user_id_fkey;
alter table public.waste_categories add constraint waste_categories_user_id_fkey
  foreign key (user_id) references auth.users (id) on delete set null;

-- Kebijakan lama (per pemilik).
drop policy if exists "waste_categories_select_own" on public.waste_categories;
drop policy if exists "waste_categories_insert_own" on public.waste_categories;
drop policy if exists "waste_categories_update_own" on public.waste_categories;
drop policy if exists "waste_categories_delete_own" on public.waste_categories;
-- Kebijakan baru (dihapus dulu agar file ini bisa dijalankan ulang).
drop policy if exists "waste_categories_select_all" on public.waste_categories;
drop policy if exists "waste_categories_insert_admin" on public.waste_categories;
drop policy if exists "waste_categories_update_admin" on public.waste_categories;
drop policy if exists "waste_categories_delete_admin" on public.waste_categories;

create policy "waste_categories_select_all" on public.waste_categories
  for select to authenticated using (true);
create policy "waste_categories_insert_admin" on public.waste_categories
  for insert to authenticated with check ((select public.is_admin()));
create policy "waste_categories_update_admin" on public.waste_categories
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "waste_categories_delete_admin" on public.waste_categories
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------
-- 4. collection_points: aturan sama dengan kategori.
-- ---------------------------------------------------------------
alter table public.collection_points alter column user_id drop not null;
alter table public.collection_points drop constraint if exists collection_points_user_id_fkey;
alter table public.collection_points add constraint collection_points_user_id_fkey
  foreign key (user_id) references auth.users (id) on delete set null;

drop policy if exists "collection_points_select_own" on public.collection_points;
drop policy if exists "collection_points_insert_own" on public.collection_points;
drop policy if exists "collection_points_update_own" on public.collection_points;
drop policy if exists "collection_points_delete_own" on public.collection_points;
drop policy if exists "collection_points_select_all" on public.collection_points;
drop policy if exists "collection_points_insert_admin" on public.collection_points;
drop policy if exists "collection_points_update_admin" on public.collection_points;
drop policy if exists "collection_points_delete_admin" on public.collection_points;

create policy "collection_points_select_all" on public.collection_points
  for select to authenticated using (true);
create policy "collection_points_insert_admin" on public.collection_points
  for insert to authenticated with check ((select public.is_admin()));
create policy "collection_points_update_admin" on public.collection_points
  for update to authenticated
  using ((select public.is_admin())) with check ((select public.is_admin()));
create policy "collection_points_delete_admin" on public.collection_points
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------
-- 5. deposits: kebijakan pemilik yang lama tetap dipakai,
--    ditambah izin admin untuk MEMBACA semua setoran.
-- ---------------------------------------------------------------
drop policy if exists "deposits_select_admin" on public.deposits;
create policy "deposits_select_admin" on public.deposits
  for select to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------
-- 6. listings: semua yang login membaca, pemilik mengelola miliknya
--    (kebijakan lama insert/update/delete), admin boleh menghapus.
-- ---------------------------------------------------------------
drop policy if exists "listings_select_own" on public.listings;
drop policy if exists "listings_select_all" on public.listings;
drop policy if exists "listings_delete_admin" on public.listings;

create policy "listings_select_all" on public.listings
  for select to authenticated using (true);
create policy "listings_delete_admin" on public.listings
  for delete to authenticated using ((select public.is_admin()));

-- ---------------------------------------------------------------
-- 7. Lima kategori awal, hanya jika tabel masih kosong.
-- ---------------------------------------------------------------
insert into public.waste_categories (user_id, name, price_per_kg, icon, color, created_at)
select null, v.name, v.price, v.icon, v.color, now() - v.urutan * interval '1 second'
from (values
  (1, 'Plastik PET',  4000,  'water-outline',         '#DDF0EA'),
  (2, 'Plastik HDPE', 3500,  'water-outline',         '#DDF0EA'),
  (3, 'Kertas',       2000,  'document-text-outline', '#F5E8D4'),
  (4, 'Logam',        12000, 'cube-outline',          '#E9EDE5'),
  (5, 'Kaca',         500,   'wine-outline',          '#E3EAF5')
) as v (urutan, name, price, icon, color)
where not exists (select 1 from public.waste_categories);

-- ---------------------------------------------------------------
-- 8. Tabel latihan public.nota (jika ada): aktifkan RLS.
--    Tanpa kebijakan, isinya tidak bisa dibaca dari aplikasi. Data tidak dihapus.
-- ---------------------------------------------------------------
do $$
begin
  if to_regclass('public.nota') is not null then
    execute 'alter table public.nota enable row level security';
  end if;
end;
$$;

commit;

-- ===============================================================
-- QUERY BANTUAN (jalankan terpisah, hapus tanda -- di depannya)
-- ===============================================================

-- A. Menjadikan satu email sebagai admin (ganti emailnya), lalu cek hasilnya.
--    Setelah itu keluar dan masuk lagi di aplikasi.
-- update public.profiles set role = 'admin'
-- where id = (select id from auth.users where email = 'ganti@email.com');
-- select p.username, u.email, p.role from public.profiles p join auth.users u on u.id = p.id;

-- B. Melihat kategori ganda dari data lama (dulu tiap pengguna punya kategori sendiri).
-- select lower(trim(name)) as nama, count(*) as jumlah,
--        array_agg(price_per_kg) as harga, array_agg(id) as daftar_id
-- from public.waste_categories
-- group by lower(trim(name))
-- having count(*) > 1;
