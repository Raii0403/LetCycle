create table public.notes (
  id uuid primary key default gen_random_uuid(),
  content text
);
alter table public.notes disable row level security;