// INTERNI CJENIK → JSON + SQL za admin
// Izvor:  interno/CJENIK-INTERNI.md   (uređujete samo ovu datoteku)
// Izlaz:  interno/cjenik-interni.json  (strukturirani podaci)
//         interno/cjenik-interni.sql   (zalijepite u Supabase SQL Editor → Run)
//
// Pokretanje: npm run cjenik
//
// VAŽNO: mapa interno/ je u .gitignore i nikad se ne kopira u build.
// Admin čita cjenik iz Supabase tablice internal_pricing (vidljivo samo prijavljenim adminima),
// pa interne cijene NIKAD ne završavaju u JavaScriptu javne stranice.

import { readFileSync, writeFileSync } from 'node:fs'

const src = new URL('../interno/CJENIK-INTERNI.md', import.meta.url)
const lines = readFileSync(src, 'utf8').replace(/\r/g, '').split('\n')

const cells = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim())
const sections = []
let sec = null
let i = 0
const push = (block) => {
  if (!sec) { sec = { title: 'Uvod', blocks: [] }; sections.push(sec) }
  sec.blocks.push(block)
}

while (i < lines.length) {
  const l = lines[i]
  const t = l.trim()
  if (!t || t === '---' || /^## /.test(t)) { i++; continue }
  if (/^### /.test(t)) { sec = { title: t.slice(4), blocks: [] }; sections.push(sec); i++; continue }
  if (t.startsWith('|')) {
    const rows = []
    while (i < lines.length && lines[i].trim().startsWith('|')) { rows.push(cells(lines[i])); i++ }
    const [head, , ...body] = rows
    push({ type: 'table', head, rows: body })
    continue
  }
  if (/^(- |\d+\. )/.test(t)) {
    const ordered = /^\d+\. /.test(t)
    const items = []
    while (i < lines.length && /^(- |\d+\. )/.test(lines[i].trim())) { items.push(lines[i].trim().replace(/^(- |\d+\. )/, '')); i++ }
    push({ type: 'list', ordered, items })
    continue
  }
  if (t.startsWith('> ')) { push({ type: 'quote', text: t.slice(2) }); i++; continue }
  // Podnaslov: redak koji počinje podebljanim tekstom i nije rečenica s ':' na kraju podebljanog dijela
  if (/^\*\*[^*]+\*\*(\s*\(.*\))?$/.test(t)) { push({ type: 'sub', text: t }); i++; continue }
  push({ type: 'p', text: t })
  i++
}

const data = { updated: new Date().toISOString().slice(0, 10), sections }
writeFileSync(new URL('../interno/cjenik-interni.json', import.meta.url), JSON.stringify(data, null, 2) + '\n')

const q = (s) => `'${String(s).replace(/'/g, "''")}'`
const sql = `-- ═══════════════════════════════════════════════════════════
-- INTERNI CJENIK — GENERIRANO iz interno/CJENIK-INTERNI.md (npm run cjenik)
-- Ne objavljivati, ne commitati. Pokretanje: SQL Editor → New query → zalijepi CIJELO → Run.
-- Tablicu može čitati i mijenjati SAMO prijavljeni admin (public.is_admin()).
-- ═══════════════════════════════════════════════════════════

create table if not exists public.internal_pricing (
  id text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.internal_pricing enable row level security;
revoke all on public.internal_pricing from anon;

drop policy if exists "samo admini" on public.internal_pricing;
create policy "samo admini" on public.internal_pricing
  for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into public.internal_pricing (id, content)
values ('main', ${q(JSON.stringify(data))}::jsonb)
on conflict (id) do update set content = excluded.content, updated_at = now();

select id, updated_at, jsonb_array_length(content->'sections') as sekcije from public.internal_pricing;
`
writeFileSync(new URL('../interno/cjenik-interni.sql', import.meta.url), sql)
console.log(`interno/cjenik-interni.json + .sql: ${sections.length} sekcija`)
