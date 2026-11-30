# Web Vizija — Creative Digital Studio

Vue 3 + Vue Router + Vite, sa statičkim prerenderom svake rute (SEO) i objavom na Netlifyju.

## Pokretanje

```bash
npm install
npm run dev       # razvoj
npm run build     # produkcija: klijent + SSR build + prerender (HTML, sitemap.xml, _redirects)
npm run preview   # pregled produkcijskog builda
```

## Gdje se što mijenja

Sav sadržaj je u `src/data/` — komponente ne sadrže tvrdo kodirane tekstove, cijene ni slike.

| Datoteka | Sadržaj |
|---|---|
| `data/site.js` | Kontakt podaci, navigacija, footer linkovi |
| `data/images.js` | **Registar svih fotografija** (privremene Pexels slike) |
| `data/pricing.js` | Svi cjenici i napomene uz cijene, satnica dodatnog rada |
| `data/services.js` | Tekstovi usluga, kategorije fotografije, web usluge, proces, opcije obrasca |
| `data/portfolio.js` | Klijentski projekti (svaki dobiva `/portfolio/<slug>`) i inspiracijska galerija |
| `data/faq.js` | Česta pitanja po stranicama (prikaz + FAQ JSON-LD) |
| `data/markets.js` | Lokalne SEO stranice (BiH, HR, SRB, CG, Mostar) — URL-ovi se ne mijenjaju |
| `data/reviews.js` | Iskustva klijenata (stranica O nama) |
| `data/seo.js` | Naslovi, opisi, canonical, hreflang i strukturirani podaci po ruti |

## Zamjena privremenih fotografija vlastitima

1. Spremite fotografiju u `public/img/foto/` (npr. `parfem.jpg`, ~2000 px po duljoj strani, JPG/WebP).
2. U `src/data/images.js` zamijenite `pexels(…)` s `local(…)`:
   ```js
   perfumeSand: local('/img/foto/parfem.jpg', 2 / 3, 'Opis fotografije na hrvatskom'),
   ```
   Drugi argument je omjer širina/visina. Za brže učitavanje možete dodati i manje verzije:
   `local('/img/foto/parfem.jpg', 2/3, 'Opis', { 800: '/img/foto/parfem-800.jpg', 1600: '/img/foto/parfem.jpg' })`
3. Vlastite fotografije automatski gube oznaku „Ilustracija/Inspiracija”.
4. Kad imate gotove foto projekte, dodajte ih u `projects` u `data/portfolio.js` i uklonite odgovarajuće stavke iz `inspiration`.

## Struktura

```
src/
├── data/          # sav sadržaj (vidi gore)
├── pages/         # Home, Photography(+Category), Web(+Service), Management, Portfolio(+Project),
│                  # About, Contact, Privacy, LocalLandingPage, NotFound
├── components/    # WvHeader, WvFooter, WvPageHero, WvSectionHead, WvPricing, WvGallery,
│                  # WvLightbox, WvProjectCard, WvContactForm, WvFaq, WvProcess, WvCtaBand, WvImage, WvLogo
├── directives/    # v-reveal (animacija otkrivanja, poštuje prefers-reduced-motion)
├── styles/        # global.css — dizajnerski sustav (boje, tipografija, gumbi)
└── composables/   # useSeoMeta — ažurira <head> pri navigaciji
scripts/prerender.mjs  # generira HTML po ruti, sitemap.xml i Netlify _redirects
```

## Admin (kalendar slikanja, galerije za klijente)

`/admin` — prijava, kalendar slikanja, galerije s uploadom fotografija u punoj kvaliteti i privatnim
linkovima za klijente (`/galerija/<token>`), promjena lozinke i postavke. Radi na Supabaseu.
Upute za postavljanje: [supabase/README.md](supabase/README.md).

Kod: `src/admin/` (admin sučelje), `src/pages/ClientGallery.vue` (stranica za klijenta),
`src/lib/supabase.js`, `src/composables/useAuth.js`, `supabase/schema.sql`, `supabase/functions/gallery/`.

## QR cjenici (webvizija.com/meni/&lt;adresa&gt;)

- **Dizajni** su u `src/menus/themes/` — jedan `.vue` fajl po dizajnu + unos u `themes/index.js`.
  Novi dizajn: kopirajte `Elegant.vue`, promijenite izgled, dodajte ga u popis — odmah se pojavljuje u adminu.
  Svi dizajni primaju iste podatke (`menu.content`, opis strukture u `src/menus/menuUtils.js`).
- **Sadržaj** (naslov, kategorije, artikli, cijene, slike, Wi-Fi…) uređuje se u **Admin → Cjenici**,
  uz pregled uživo i preuzimanje QR koda (PNG za print, SVG vektor).
- Baza: `supabase/menus.sql` (pokrenuti jednom u SQL Editoru).

## Kontakt obrazac

Koristi postojeću EmailJS integraciju (`WvContactForm.vue`). Polja usluga, paket i budžet
šalju se i kao zasebne varijable (`service`, `budget`) i unutar `message`, tako da stižu
e-mailom i bez izmjene EmailJS predloška.
