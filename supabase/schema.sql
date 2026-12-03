-- ═══════════════════════════════════════════════════════════
-- WEB VIZIJA — Supabase shema za admin (kalendar, galerije, postavke)
--
-- Pokretanje: Supabase Dashboard → SQL Editor → New query → zalijepi cijeli
-- ovaj fajl → Run. Sigurno je pokrenuti ga više puta.
--
-- Sigurnosni model:
--  • Sve tablice imaju RLS. Pristup imaju SAMO korisnici upisani u tablicu `admins`.
--  • Anonimni posjetitelji nemaju nikakav izravan pristup tablicama ni slikama.
--  • Klijenti galeriju vide isključivo preko Edge funkcije `gallery`, koja provjeri
--    tajni token iz linka i izda privremene (1 h) potpisane linkove na slike.
-- ═══════════════════════════════════════════════════════════

create extension if not exists pgcrypto with schema extensions;

-- ── Admini ────────────────────────────────────────────────
create table if not exists public.admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public, anon;
grant execute on function public.is_admin() to authenticated;

drop policy if exists "admin vidi sebe" on public.admins;
create policy "admin vidi sebe" on public.admins
  for select to authenticated using (user_id = auth.uid());

-- ── Postavke studija (jedan red) ──────────────────────────
create table if not exists public.settings (
  id int primary key default 1 check (id = 1),
  studio_name text not null default 'Web Vizija',
  contact_email text default 'webbvizija@gmail.com',
  contact_phone text default '+387 63 685 787',
  default_expiry_days int not null default 30 check (default_expiry_days between 0 and 365),
  default_message text default 'Hvala na povjerenju! Vaše fotografije možete pregledati i preuzeti u punoj kvaliteti.',
  updated_at timestamptz not null default now()
);
insert into public.settings (id) values (1) on conflict (id) do nothing;
alter table public.settings enable row level security;

-- ── Kalendar slikanja ─────────────────────────────────────
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  session_type text not null default 'product'
    check (session_type in ('product', 'food', 'christmas', 'easter', 'birthday', 'studio', 'other')),
  theme text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  client_name text,
  client_email text,
  client_phone text,
  location text,
  price numeric(10, 2),
  notes text,
  status text not null default 'planned'
    check (status in ('planned', 'confirmed', 'done', 'cancelled')),
  created_at timestamptz not null default now(),
  check (ends_at is null or ends_at >= starts_at)
);
create index if not exists sessions_starts_at_idx on public.sessions (starts_at);
alter table public.sessions enable row level security;

-- ── Blokirani termini (neradni dani, zauzeto, godišnji) ────
-- Jedan red = raspon dana; bez sati = cijeli dan, sa satima = taj dio svakog dana.
-- Za postojeću bazu pokrenuti supabase/blocked-times.sql.
create table if not exists public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  date_from date not null,
  date_to date not null,
  time_from time,
  time_to time,
  reason text not null default 'closed'
    check (reason in ('closed', 'busy', 'vacation', 'other')),
  note text check (note is null or char_length(note) <= 300),
  created_at timestamptz not null default now(),
  check (date_to >= date_from),
  check (
    (time_from is null and time_to is null)
    or (time_from is not null and time_to is not null and time_to > time_from)
  )
);
create index if not exists blocked_times_dates_idx on public.blocked_times (date_from, date_to);
alter table public.blocked_times enable row level security;

-- ── Galerije (gotova slikanja) ────────────────────────────
create table if not exists public.galleries (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 160),
  client_name text,
  client_email text,
  shoot_date date,
  session_id uuid references public.sessions (id) on delete set null,
  message text,
  -- tajni token za link (192 bita slučajnosti, base64url)
  token text not null unique default
    replace(replace(rtrim(encode(extensions.gen_random_bytes(24), 'base64'), '='), '+', '-'), '/', '_'),
  is_active boolean not null default true,
  allow_download boolean not null default true,
  expires_at timestamptz,
  cover_photo_id uuid,
  view_count int not null default 0,
  last_viewed_at timestamptz,
  created_at timestamptz not null default now(),
  check (char_length(token) >= 24)
);
alter table public.galleries enable row level security;

create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  gallery_id uuid not null references public.galleries (id) on delete cascade,
  file_name text not null,
  full_path text not null,      -- original u punoj kvaliteti
  preview_path text,            -- ~2000 px WebP za pregled
  thumb_path text,              -- ~700 px WebP za mrežu
  width int,
  height int,
  size_bytes bigint,
  position int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists gallery_photos_gallery_idx on public.gallery_photos (gallery_id, position);
alter table public.gallery_photos enable row level security;

-- ── RLS: samo admini, sve operacije ───────────────────────
do $$
declare t text;
begin
  foreach t in array array['settings', 'sessions', 'blocked_times', 'galleries', 'gallery_photos'] loop
    execute format('drop policy if exists "samo admini" on public.%I', t);
    execute format(
      'create policy "samo admini" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

-- ── Spremište: privatni bucket za fotografije ─────────────
-- 50 MB je maksimum po datoteci na besplatnom planu.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('galleries', 'galleries', false, 52428800,
        array['image/jpeg', 'image/png', 'image/webp', 'image/tiff'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "galerije: admini citaju" on storage.objects;
drop policy if exists "galerije: admini dodaju" on storage.objects;
drop policy if exists "galerije: admini mijenjaju" on storage.objects;
drop policy if exists "galerije: admini brisu" on storage.objects;

create policy "galerije: admini citaju" on storage.objects
  for select to authenticated using (bucket_id = 'galleries' and public.is_admin());
create policy "galerije: admini dodaju" on storage.objects
  for insert to authenticated with check (bucket_id = 'galleries' and public.is_admin());
create policy "galerije: admini mijenjaju" on storage.objects
  for update to authenticated using (bucket_id = 'galleries' and public.is_admin());
create policy "galerije: admini brisu" on storage.objects
  for delete to authenticated using (bucket_id = 'galleries' and public.is_admin());

-- ═══════════════════════════════════════════════════════════
-- NAKON POKRETANJA: dodaj sebe kao admina.
-- 1. Authentication → Users → Add user → Create new user (e-mail + lozinka, "Auto Confirm User")
-- 2. Pokreni (zamijeni e-mail):
--
--    insert into public.admins (user_id)
--    select id from auth.users where email = 'tvoj@email.com'
--    on conflict do nothing;
-- ═══════════════════════════════════════════════════════════
