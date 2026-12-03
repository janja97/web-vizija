-- ═══════════════════════════════════════════════════════════
-- Blokirani termini u kalendaru (neradni dani, zauzeto, godišnji odmor)
-- Pokrenuti JEDNOM u Supabase → SQL Editor (za postojeću bazu).
-- Isti dio je i u schema.sql, za nove instalacije. Sigurno je pokrenuti više puta.
--
-- Jedan red = raspon dana (date_from–date_to). Bez sati = cijeli dan;
-- sa satima (time_from–time_to) = taj dio dana, svaki dan u rasponu.
-- ═══════════════════════════════════════════════════════════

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

drop policy if exists "samo admini" on public.blocked_times;
create policy "samo admini" on public.blocked_times
  for all to authenticated using (public.is_admin()) with check (public.is_admin());
