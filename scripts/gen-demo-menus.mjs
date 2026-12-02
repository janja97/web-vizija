// Generira supabase/demo-menus.sql iz src/data/demoMenus.js
// Pokretanje: npm run demo-menus  → zatim zalijepite supabase/demo-menus.sql u Supabase SQL Editor.

import { writeFileSync } from 'node:fs'
import { demoMenus, removedDemoSlugs } from '../src/data/demoMenus.js'

const q = (s) => `'${String(s).replace(/'/g, "''")}'`

const sql = [
  '-- ═══════════════════════════════════════════════════════════',
  '-- PRIMJERI QR CJENIKA (izmišljeni lokali) — GENERIRANO, ne uređivati ručno.',
  '-- Izvor: src/data/demoMenus.js · regeneriranje: npm run demo-menus',
  '-- Pokretanje: SQL Editor → New query → zalijepi → Run. Preduvjet: menus.sql.',
  '-- Ponovno pokretanje vraća primjere na sadržaj iz koda.',
  "-- Brisanje svih primjera:  delete from public.menus where slug like 'primjer-%';",
  '-- ═══════════════════════════════════════════════════════════',
  '',
  ...(removedDemoSlugs.length ? [`-- Uklonjeni/preimenovani primjeri\ndelete from public.menus where slug in (${removedDemoSlugs.map(q).join(', ')});\n`] : []),
  ...demoMenus.map((m) => `insert into public.menus (slug, name, theme, content, is_published)
values (${q(m.slug)}, ${q(m.name)}, ${q(m.theme)}, ${q(JSON.stringify(m.content))}::jsonb, true)
on conflict (slug) do update set name = excluded.name, theme = excluded.theme, content = excluded.content,
  is_published = true, updated_at = now();
`),
  "select slug, name, theme, jsonb_array_length(content->'categories') as kategorije from public.menus where slug like 'primjer-%' order by slug;",
  '',
].join('\n')

writeFileSync(new URL('../supabase/demo-menus.sql', import.meta.url), sql)
const items = demoMenus.reduce((s, m) => s + m.content.categories.reduce((a, c) => a + c.items.length, 0), 0)
console.log(`supabase/demo-menus.sql: ${demoMenus.length} cjenika, ${items} artikala`)
