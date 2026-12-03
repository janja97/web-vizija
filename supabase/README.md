# Postavljanje Supabasea (admin, kalendar, galerije)

Jednokratno, ~15 minuta. Sve se radi u pregledniku na https://supabase.com/dashboard.

## 1. Projekt
1. **New project** → ime npr. `webvizija`, regija **Frankfurt (eu-central-1)** (najbliže Mostaru), jaka lozinka baze (spremite je).

## 2. Baza i spremište
1. **SQL Editor → New query** → zalijepite cijeli sadržaj [`schema.sql`](schema.sql) → **Run**.
   Kreira tablice, sigurnosna pravila (RLS) i privatni bucket `galleries`.
2. **Postojeća baza** (ako je `schema.sql` već pokrenut ranije): za blokiranje dana u kalendaru
   pokrenite još i [`blocked-times.sql`](blocked-times.sql) — dodaje tablicu `blocked_times`.

## 3. Admin račun
1. **Authentication → Sign In / Providers** → isključite **Allow new users to sign up**
   (nitko se ne može sam registrirati).
2. **Authentication → Users → Add user → Create new user** → vaš e-mail + jaka lozinka, uključite **Auto Confirm User**.
3. **SQL Editor** → pokrenite (s vašim e-mailom):
   ```sql
   insert into public.admins (user_id)
   select id from auth.users where email = 'vas@email.com'
   on conflict do nothing;
   ```
   Samo korisnici u tablici `admins` mogu u administraciju — čak i da netko ima račun, bez ovoga nema pristup.

## 4. Linkovi za lozinku
**Authentication → URL Configuration**
- **Site URL:** `https://webvizija.com`
- **Redirect URLs:** dodajte `https://webvizija.com/admin/nova-lozinka` i `http://localhost:5173/admin/nova-lozinka`

## 5. Edge funkcija za galerije
**Edge Functions → Deploy a new function → Via Editor**
- Ime: `gallery` (točno ovako)
- Zalijepite sadržaj [`functions/gallery/index.ts`](functions/gallery/index.ts) → **Deploy**
- Zatim u funkciji **Details / Settings** → **isključite „Verify JWT“ (Enforce JWT verification)** → Save.
  Novi `sb_publishable_…` ključevi nisu JWT pa bi ih ta provjera odbila. Funkcija je namjerno javna —
  pristup štiti tajni token galerije koji sama provjerava.

`SUPABASE_URL` i `SUPABASE_SERVICE_ROLE_KEY` funkcija dobiva automatski — ništa ne upisujete.

*(Alternativa preko terminala: `npx supabase login` pa `npx supabase functions deploy gallery --project-ref <ref>`.)*

## 5b. QR cjenici
**SQL Editor → New query** → zalijepite cijeli [`menus.sql`](menus.sql) → **Run**.
Kreira tablicu `menus` i javni bucket `menus` za slike artikala. Objavljene cjenike može
čitati svatko (to je svrha QR koda), a uređivati ih mogu samo admini.

## 6. Ključevi u stranicu
**Project Settings → API Keys** (ili Data API):
- **Project URL** → `VITE_SUPABASE_URL`
- **anon / publishable** ključ → `VITE_SUPABASE_ANON_KEY`

Upišite ih:
- lokalno: kopirajte `.env.example` u `.env`
- **Netlify → Site configuration → Environment variables** → ista dva ključa → **Trigger deploy**

⚠️ Nikad ne upisujte `service_role` / `secret` ključ u `.env` ili Netlify — on zaobilazi sva sigurnosna pravila.

## 7. Test
1. Otvorite `https://webvizija.com/admin` → prijava.
2. Kalendar → dodajte slikanje → „Kreiraj galeriju”.
3. Dodajte fotografije → **Kopiraj link** → otvorite link u privatnom prozoru preglednika (kao klijent).
4. **Ugasi link** → isti link sada mora prikazati „Galerija nije dostupna”.

---

## Kako je zaštićeno
| Što | Kako |
|---|---|
| Admin | Prijava e-mailom i lozinkom + upis u tablicu `admins`. Registracija isključena. |
| Baza | RLS na svim tablicama — anonimni posjetitelji ne vide ništa. |
| Fotografije | Privatni bucket. Nema javnih URL-ova. |
| Link galerije | Tajni token od 32 znaka (192 bita) — nemoguće pogoditi. Edge funkcija provjerava je li galerija aktivna i nije li istekla, pa izdaje linkove na slike koji vrijede **1 sat**. |
| Opoziv | „Ugasi link” ili „Novi link” — stari link odmah prestaje raditi. |
| Tražilice | `/admin` i `/galerija/*` imaju `noindex`, zabranjeni su u `robots.txt` i ne šalju link kao referrer. |

Važno: link je kao ključ — tko ga ima, vidi galeriju. Šaljite ga samo klijentu i postavite datum isteka.

## Ograničenja besplatnog plana
- **1 GB prostora** (originali + manje verzije) — otprilike 1–2 galerije fotografija u punoj kvaliteti. Potrošnju vidite u **Admin → Postavke**.
- **5 GB prometa mjesečno** — svako preuzimanje originala troši promet.
- **50 MB** maksimalno po fotografiji.
- Projekt se **pauzira nakon 7 dana bez aktivnosti** (ponovno se pokreće jednim klikom u dashboardu).
- Ugrađeni e-mail za resetiranje lozinke šalje samo nekoliko poruka na sat i samo na adrese članova vašeg Supabase tima. Za pravi rad postavite vlastiti SMTP (Authentication → Emails → SMTP Settings).

Za produkciju: **Supabase Pro** (25 $/mj.) — 100 GB prostora, 250 GB prometa, bez pauziranja.
