// ═══════════════════════════════════════════════════════════
// PORTFOLIO
//
// projects     → STVARNI radovi za klijente (svaki dobiva vlastitu stranicu /portfolio/<slug>)
// inspiration  → PRIVREMENE ilustrativne fotografije (Pexels) — jasno označene kao "Inspiracija",
//                nikad kao radovi za klijente. Kad budu gotove vlastite fotografije,
//                dodajte ih u `projects` (type: 'photo') i obrišite odgovarajuće stavke odavde.
//
// Budući privatne galerije za klijente: dodajte projekt s `visibility: 'private'`
// i `accessCode` — javni popis (publicProjects) ih automatski izostavlja.
// ═══════════════════════════════════════════════════════════

import { images } from './images'

export const categories = [
  { key: 'product', label: 'Proizvodi', group: 'photo' },
  { key: 'food', label: 'Hrana', group: 'photo' },
  { key: 'studio', label: 'Studio', group: 'photo' },
  { key: 'web', label: 'Web dizajn', group: 'web' },
  { key: 'ecommerce', label: 'E-commerce', group: 'web' },
  { key: 'webapp', label: 'Web aplikacije', group: 'web' },
]

const shot = (src, alt, ratio = 16 / 10) => ({ provider: 'local', src, alt, ratio, stock: false })

export const projects = [
  {
    slug: 'silver-trend',
    type: 'web',
    category: 'ecommerce',
    title: 'Silver-Trend',
    label: 'Web shop — nakit i satovi',
    summary: 'Web shop nakita i satova s administracijom, statistikom prodaje i praćenjem poslovanja.',
    body: [
      'Silver-Trend je web shop nakita i satova za tržište Bosne i Hercegovine. Cilj je bio napraviti elegantan katalog u kojem proizvodi dolaze do izražaja, uz sustav koji vlasniku omogućuje jednostavno upravljanje ponudom.',
      'Izradili smo web shop s kategorijama proizvoda, administracijskim panelom, upravljanjem narudžbama i statistikom prodaje te praćenjem poslovanja i baze kupaca.',
    ],
    services: ['Dizajn web shopa', 'Razvoj', 'Administracija i statistika'],
    url: 'https://silver-trend.ba/',
    cover: shot('/img/Silver-Trend.webp', 'Silver-Trend — naslovnica web shopa nakita i satova'),
    featured: true,
  },
  {
    slug: 'tvornica-zabave',
    type: 'web',
    category: 'web',
    title: 'Tvornica Zabave',
    label: 'Web stranica — igraonica i proslave',
    summary: 'Vesela web stranica igraonice s ponudom, cjenikom proslava i rezervacijom termina.',
    body: [
      'Tvornica Zabave je igraonica za dječje rođendane i proslave. Web stranica roditeljima na jednom mjestu predstavlja prostor, ponudu i cjenik proslava.',
      'Posebna pažnja posvećena je mobilnom prikazu i jednostavnoj rezervaciji termina, jer većina roditelja stranicu otvara na mobitelu.',
    ],
    services: ['Dizajn', 'Razvoj', 'Rezervacija termina'],
    url: 'https://tvornica-zabave.com/',
    cover: shot('/img/tvornica-zabave.jpg', 'Tvornica Zabave — naslovnica web stranice igraonice'),
    mobile: shot('/img/mobile/tvornica-zabave.jpg', 'Tvornica Zabave — prikaz web stranice na mobitelu', 189 / 439),
    featured: true,
  },
  {
    slug: 'apartmani-sentic',
    type: 'web',
    category: 'web',
    title: 'Apartmani Sentić',
    label: 'Web stranica — smještaj u Neumu',
    summary: 'Web stranica smještaja u Neumu s detaljnim informacijama o kompleksu i svakom apartmanu.',
    body: [
      'Apartmani Sentić nude smještaj u Neumu. Web stranica gostima daje sve informacije o kompleksu i svakom apartmanu posebno, kako bi se lakše odlučili i izravno poslali upit.',
    ],
    services: ['Dizajn', 'Razvoj', 'SEO'],
    url: 'https://www.apartmani-sentic.com/',
    cover: shot('/img/sentic.webp', 'Apartmani Sentić — naslovnica web stranice smještaja u Neumu'),
    mobile: shot('/img/mobile/sentic.jpg', 'Apartmani Sentić — prikaz web stranice na mobitelu', 189 / 439),
    featured: true,
  },
  {
    slug: 'kartica-vjernosti',
    type: 'web',
    category: 'webapp',
    title: 'Kartica vjernosti',
    label: 'Web aplikacija — program vjernosti',
    summary: 'Web aplikacija u kojoj korisnici preuzimaju digitalnu karticu tvrtke i skupljaju bodove.',
    body: [
      'Web aplikacija za programe vjernosti: korisnici se prijavljuju, preuzimaju digitalnu karticu tvrtke i skupljaju bodove pri kupnji.',
      'Tvrtka kroz administraciju može voditi više različitih programa vjernosti i pratiti aktivnost korisnika.',
    ],
    services: ['UX dizajn', 'Razvoj web aplikacije', 'Korisnički računi'],
    url: null,
    cover: shot('/img/kartica-vijernosti.webp', 'Kartica vjernosti — sučelje web aplikacije za program vjernosti'),
    featured: true,
  },
  {
    slug: 'primavera',
    type: 'web',
    category: 'webapp',
    title: 'Primavera',
    label: 'Web aplikacija — nekretnine',
    summary: 'Web aplikacija agencije za nekretnine s ponudom prodaje, najma i novogradnje.',
    body: [
      'Web aplikacija agencije za nekretnine s preglednom ponudom prodaje, najma i novogradnje, profilima agenata i obrascem za besplatnu procjenu vrijednosti nekretnine.',
    ],
    services: ['Dizajn', 'Razvoj web aplikacije', 'Pretraga i filteri'],
    url: null,
    cover: shot('/img/Primavera.webp', 'Primavera — sučelje web aplikacije agencije za nekretnine'),
    coverPosition: 'top left',
  },
  {
    slug: 'lounge-bar',
    type: 'web',
    category: 'web',
    title: 'Lounge Bar',
    label: 'Web stranica — bar',
    summary: 'Web stranica bara koja predstavlja priču lokala, ponudu i cjenik pića.',
    body: ['Web stranica bara koja gostima predstavlja priču lokala, ponudu sadržaja i cjenik pića.'],
    services: ['Dizajn', 'Razvoj'],
    url: 'https://lounges.netlify.app/',
    cover: shot('/img/lounge-bar.webp', 'Lounge Bar — naslovnica web stranice bara'),
    mobile: shot('/img/mobile/lounge-bar.jpg', 'Lounge Bar — prikaz web stranice na mobitelu', 189 / 439),
  },
  {
    slug: 'premium-photography',
    type: 'web',
    category: 'web',
    title: 'Premium Photography',
    label: 'Web stranica — fotograf',
    summary: 'Portfolio web stranica fotografa s mogućnošću izravnog kontakta.',
    body: ['Web stranica na kojoj fotograf predstavlja svoje radove, uz mogućnost izravnog kontakta.'],
    services: ['Dizajn', 'Razvoj'],
    url: 'https://premiumphotography.netlify.app/',
    cover: shot('/img/premium.webp', 'Premium Photography — naslovnica portfolio web stranice fotografa'),
    mobile: shot('/img/mobile/premium.jpg', 'Premium Photography — prikaz web stranice na mobitelu', 189 / 439),
  },
  {
    slug: 'branch-cafe',
    type: 'web',
    category: 'web',
    title: 'Branch Café',
    label: 'Web stranica — kafić',
    summary: 'Web stranica kafića s rezervacijom stolova putem web aplikacije.',
    body: ['Web stranica kafića s mogućnošću rezervacije stolova putem web aplikacije.'],
    services: ['Dizajn', 'Razvoj', 'Rezervacije'],
    url: 'https://branch-cafe.netlify.app/',
    cover: shot('/img/branch.webp', 'Branch Café — naslovnica web stranice kafića'),
    mobile: shot('/img/mobile/branch.jpg', 'Branch Café — prikaz web stranice na mobitelu', 189 / 439),
  },
  {
    slug: 'pulsecollection',
    type: 'web',
    category: 'web',
    title: 'PulseCollection',
    label: 'Web stranica — teretana',
    summary: 'Web stranica teretane s rasporedom treninga te predstavljanjem prostora i trenera.',
    body: ['Web stranica teretane s pregledom rasporeda treninga te predstavljanjem prostora i trenera kluba.'],
    services: ['Dizajn', 'Razvoj'],
    url: null,
    cover: shot('/img/Plusecollection.webp', 'PulseCollection — naslovnica web stranice teretane'),
  },
  {
    slug: 'flesh-studio',
    type: 'web',
    category: 'web',
    title: 'Flesh Studio',
    label: 'Web stranica — foto studio',
    summary: 'Web stranica hrvatskog fotografa za predstavljanje radova.',
    body: ['Web stranica hrvatskog fotografa za predstavljanje njegovih radova.'],
    services: ['Dizajn', 'Razvoj'],
    url: 'https://flesh-studio.netlify.app/',
    cover: shot('/img/flash.webp', 'Flesh Studio — naslovnica web stranice foto studija'),
    mobile: shot('/img/mobile/flash.jpg', 'Flesh Studio — prikaz web stranice na mobitelu', 189 / 439),
  },
  {
    slug: 'blistav-dom',
    type: 'web',
    category: 'web',
    title: 'Blistav Dom',
    label: 'Web stranica — usluge čišćenja',
    summary: 'Web stranica usluge čišćenja doma i ureda s upitom za ponudu.',
    body: ['Web stranica usluge čišćenja doma i ureda, s mogućnošću slanja upita za ponudu izravno preko stranice.'],
    services: ['Dizajn', 'Razvoj'],
    url: 'https://blistav.netlify.app/',
    cover: shot('/img/dom.webp', 'Blistav Dom — naslovnica web stranice usluge čišćenja'),
    mobile: shot('/img/mobile/dom.jpg', 'Blistav Dom — prikaz web stranice na mobitelu', 189 / 439),
  },
]

export const publicProjects = projects.filter((p) => p.visibility !== 'private')

// Privremene inspiracijske fotografije — ključ iz registra slika + kategorija
const inspirationKeys = {
  product: ['perfumeSand', 'serumAmber', 'goldPendant', 'perfumeGlass', 'serumBottles', 'watchSteel', 'diamondRings', 'cosmeticsWhite', 'perfumeDark', 'skincareFlatlay'],
  food: ['fineDiningPour', 'croissants', 'latteWood', 'fineDiningPlates', 'bakeryTable', 'espressoCafe', 'pastryCase', 'latteArt', 'croissantTray'],
  studio: ['christmasBaubles', 'easterTable', 'birthdayStudio', 'christmasTree', 'easterNest', 'birthdayMoody', 'easterPastel'],
}

export const inspiration = Object.entries(inspirationKeys).flatMap(([category, keys]) =>
  keys.map((key) => ({ key, category, image: images[key] })),
)

export function projectBySlug(slug) {
  return publicProjects.find((p) => p.slug === slug)
}
