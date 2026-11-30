-- ═══════════════════════════════════════════════════════════
-- WEB VIZIJA — QR cjenici (webvizija.com/meni/<adresa>)
--
-- Pokretanje: SQL Editor → New query → zalijepi cijeli fajl → Run.
-- Preduvjet: schema.sql je već pokrenut (koristi tablicu admins i funkciju is_admin()).
-- Sigurno je pokrenuti više puta.
--
-- Sigurnost:
--  • Objavljene cjenike može čitati svatko (to je svrha QR koda).
--  • Neobjavljene cjenike i sve izmjene vide/rade samo admini.
--  • Slike su u javnom bucketu `menus`; upload/brisanje samo admini.
-- ═══════════════════════════════════════════════════════════

create table if not exists public.menus (
  id uuid primary key default gen_random_uuid(),
  -- adresa: webvizija.com/meni/<slug> (mala slova, brojevi, crtice)
  slug text not null unique
    check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) between 2 and 60),
  name text not null check (char_length(name) between 1 and 120),
  theme text not null default 'elegant',
  content jsonb not null default '{}'::jsonb,
  is_published boolean not null default false,
  view_count int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
alter table public.menus enable row level security;

drop policy if exists "admini upravljaju cjenicima" on public.menus;
create policy "admini upravljaju cjenicima" on public.menus
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "svi citaju objavljene cjenike" on public.menus;
create policy "svi citaju objavljene cjenike" on public.menus
  for select to anon, authenticated using (is_published);

-- Brojač otvaranja (posjetitelji ne mogu mijenjati ništa drugo)
create or replace function public.menu_viewed(p_slug text)
returns void
language sql
security definer
set search_path = public
as $$
  update public.menus set view_count = view_count + 1 where slug = p_slug and is_published;
$$;
revoke all on function public.menu_viewed(text) from public;
grant execute on function public.menu_viewed(text) to anon, authenticated;

-- ── Slike cjenika: javni bucket ───────────────────────────
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('menus', 'menus', true, 10485760, array['image/jpeg', 'image/png', 'image/webp'])
on conflict (id) do update
  set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "cjenici: admini dodaju" on storage.objects;
drop policy if exists "cjenici: admini mijenjaju" on storage.objects;
drop policy if exists "cjenici: admini brisu" on storage.objects;
drop policy if exists "cjenici: admini citaju" on storage.objects;

create policy "cjenici: admini citaju" on storage.objects
  for select to authenticated using (bucket_id = 'menus' and public.is_admin());
create policy "cjenici: admini dodaju" on storage.objects
  for insert to authenticated with check (bucket_id = 'menus' and public.is_admin());
create policy "cjenici: admini mijenjaju" on storage.objects
  for update to authenticated using (bucket_id = 'menus' and public.is_admin());
create policy "cjenici: admini brisu" on storage.objects
  for delete to authenticated using (bucket_id = 'menus' and public.is_admin());
