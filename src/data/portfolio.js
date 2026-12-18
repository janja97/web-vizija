// ═══════════════════════════════════════════════════════════
// PORTFOLIO
//
// projects     → STVARNI radovi za klijente (svaki dobiva vlastitu stranicu /portfolio/<slug>);
//                vlastiti demo projekti imaju demo: true i nikad featured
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
  { key: 'web', label: 'Web dizajn', group: 'web' },
  { key: 'ecommerce', label: 'E-commerce', group: 'web' },
  { key: 'webapp', label: 'Web aplikacije', group: 'web' },
]

// Djelatnosti — portfolio grupira projekte po njima, da posjetitelj odmah nađe nešto slično svom poslu
export const industries = [
  { key: 'ugostiteljstvo', label: 'Ugostiteljstvo i zabava' },
  { key: 'smjestaj', label: 'Smještaj i turizam' },
  { key: 'usluge', label: 'Usluge' },
  { key: 'trgovina', label: 'Trgovina i web shopovi' },
  { key: 'aplikacije', label: 'Aplikacije i alati' },
]

// ── PRIČA PROJEKTA ─────────────────────────────────────────
// Stranica projekta slaže se ovim redom; dio bez podataka se jednostavno ne prikazuje.
// Upisujte SAMO stvarne, provjerljive podatke — ništa ne izmišljati.
//
//   story:       { client: 'Tko je klijent', problem: 'Što nije radilo prije nas' }
//   body/services/features: što smo napravili (već postoji)
//   beforeAfter: { before: shot('/img/portfolio/<slug>/prije.jpg', 'alt'), after: shot('/img/portfolio/<slug>/poslije.jpg', 'alt') }
//                (obje snimke iste veličine, npr. 1600×1000)
//   mobile + gallery[].mobile: snimke s mobitela (već postoje)
//   stats:       [{ value: '97', label: 'PageSpeed ocjena (mobitel)' }, { value: '14 dana', label: 'od dogovora do objave' }]
//   plan:        { group: 'web', id: 'web-business' } — paket iz src/data/paketi.json, s linkom na cjenik
//   quote:       { text: '…', name: 'Ime Prezime', role: 'vlasnica, Tvornica Zabave' } — samo uz dopuštenje klijenta
//   video:       { src: '/video/<slug>.mp4', poster: '/img/…jpg' } — kratki snimak (20–30 s) aplikacije u radu
// ═══════════════════════════════════════════════════════════

const shot = (src, alt, ratio = 16 / 10) => ({ provider: 'local', src, alt, ratio, stock: false })

export const projects = [
  {
    slug: 'tvornica-zabave',
    type: 'web',
    category: 'web',
    title: 'Tvornica Zabave',
    label: 'Web stranica — igraonica i proslave',
    summary: 'Brza web stranica u Vue 3, prilagođena prvo mobitelu, s QR cjenikom, SEO osnovama i kontaktom jednim dodirom.',
    body: [
      'Za Tvornicu Zabave napravili smo web stranicu od nule: dizajn u veselim bojama brenda i razvoj u modernom Vue 3 frameworku. Stranica se otvara brzo, jer se svaka podstranica učitava tek kad je posjetitelj otvori, a fotografije tek kad dođu na ekran.',
      'Stranica je građena prvo za mobitel, jer je roditelji najčešće otvaraju na telefonu. Poziv, WhatsApp poruka i e-mail dostupni su jednim dodirom, a lokacija je prikazana na Google karti.',
      'Uz glavnu stranicu izradili smo i zaseban cjenik te posebnu QR verziju cjenika, koju gosti otvaraju skeniranjem koda u samom lokalu.',
    ],
    services: ['Dizajn', 'Razvoj (Vue 3)', 'SEO', 'Responzivnost', 'QR cjenik'],
    industry: 'ugostiteljstvo',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: { src: '/video/tvornica-zabave.mp4', poster: '/video/tvornica-zabave.jpg' },
    url: 'https://tvornica-zabave.com/',
    cover: shot('/img/tvornica-zabave.jpg', 'Tvornica Zabave — naslovnica web stranice igraonice'),
    mobile: shot('/img/mobile/tvornica-zabave.jpg', 'Tvornica Zabave — prikaz web stranice na mobitelu', 189 / 439),
    featuresTitle: 'Što je stranica <em>dobila</em>',
    features: [
      {
        title: 'Tehnologija i brzina',
        items: [
          'Vue 3 + Vite, moderan i lagan kod',
          'Podstranice se učitavaju tek kad zatrebaju',
          'Odgođeno učitavanje fotografija (lazy loading)',
          'Prvi prikaz sadržaja za manje od 1 sekunde',
        ],
      },
      {
        title: 'SEO',
        items: [
          'Meta opis i zaseban naslov za svaku podstranicu',
          'Opisni alternativni tekst na svim fotografijama',
          'Jasna struktura naslova (H1, H2)',
          'Vlastita stranica za nepostojeće adrese (404)',
        ],
      },
      {
        title: 'Responzivnost i kontakt',
        items: [
          'Dizajn prilagođen prvo mobitelu, zatim računalu',
          'Poziv, WhatsApp i e-mail jednim dodirom',
          'Google karta i radno vrijeme',
          'Zaseban cjenik i QR cjenik za lokal',
        ],
      },
    ],
    gallery: [
      {
        title: 'Pogled na stranicu',
        shots: [
          shot('/img/portfolio/tvornica-zabave/d-01.jpg', 'Tvornica Zabave — igraonica i čuvanje djece'),
          shot('/img/portfolio/tvornica-zabave/d-02.jpg', 'Tvornica Zabave — rođendanski paketi s cijenama'),
          shot('/img/portfolio/tvornica-zabave/d-04.jpg', 'Tvornica Zabave — galerija fotografija prostora'),
          shot('/img/portfolio/tvornica-zabave/p0.jpg', 'Tvornica Zabave — stranica s cjenikom igraonice'),
        ],
        mobile: [
          shot('/img/portfolio/tvornica-zabave/m-01.jpg', 'Tvornica Zabave — igraonica na mobitelu', 390 / 844),
          shot('/img/portfolio/tvornica-zabave/m-03.jpg', 'Tvornica Zabave — rođendanski paketi na mobitelu', 390 / 844),
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'apartmani-sentic',
    type: 'web',
    category: 'web',
    title: 'Apartmani Sentić',
    label: 'Web stranica — smještaj u Neumu',
    summary: 'Višejezična web stranica smještaja (EN, B/H/S, DE) sa strukturiranim podacima za Google, sitemapom i brzim učitavanjem 60+ fotografija.',
    body: [
      'Za Apartmane Sentić izradili smo višejezičnu web stranicu u Vue frameworku, na engleskom, bosanskom/hrvatskom/srpskom i njemačkom jeziku, jer većina gostiju dolazi iz inozemstva. Jezik se mijenja jednim klikom, bez ponovnog učitavanja stranice.',
      'Najviše smo radili na SEO-u za smještaj: strukturirani podaci tipa LodgingBusiness pomažu Googleu prepoznati da se radi o smještaju, a sitemap.xml i robots.txt olakšavaju indeksiranje. Kad se link podijeli na društvenim mrežama ili u porukama, prikazuje se s naslovom, opisom i fotografijom.',
      'Stranica ima preko 60 fotografija, a i dalje se brzo otvara, jer se fotografije učitavaju tek kad dođu na ekran. Raspored je stabilan i ne skače dok se stranica učitava.',
    ],
    services: ['Dizajn', 'Razvoj (Vue)', 'SEO', 'Višejezičnost', 'Responzivnost'],
    industry: 'smjestaj',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: { src: '/video/apartmani-sentic.mp4', poster: '/video/apartmani-sentic.jpg' },
    url: 'https://www.apartmani-sentic.com/',
    cover: shot('/img/sentic.webp', 'Apartmani Sentić — naslovnica web stranice smještaja u Neumu'),
    mobile: shot('/img/mobile/sentic.jpg', 'Apartmani Sentić — prikaz web stranice na mobitelu', 189 / 439),
    featuresTitle: 'Što je stranica <em>dobila</em>',
    features: [
      {
        title: 'SEO',
        items: [
          'Strukturirani podaci za smještaj (LodgingBusiness)',
          'sitemap.xml i robots.txt',
          'Meta opis, kanonski URL i Open Graph za lijep prikaz pri dijeljenju',
          'Alternativni tekst na fotografijama',
        ],
      },
      {
        title: 'Višejezičnost',
        items: [
          'Engleski, B/H/S i njemački',
          'Promjena jezika jednim klikom',
        ],
      },
      {
        title: 'Brzina i responzivnost',
        items: [
          'Odgođeno učitavanje 60+ fotografija',
          'Stabilan raspored bez skakanja sadržaja',
          'Mobilni izbornik i prikaz prilagođen svim ekranima',
          'Zasebne stranice za galeriju i kontakt, Google karta',
        ],
      },
    ],
    gallery: [
      {
        title: 'Pogled na stranicu',
        shots: [
          shot('/img/portfolio/apartmani-sentic/d-01.jpg', 'Apartmani Sentić — pogodnosti smještaja'),
          shot('/img/portfolio/apartmani-sentic/d-03.jpg', 'Apartmani Sentić — pregled apartmana'),
          shot('/img/portfolio/apartmani-sentic/d-04.jpg', 'Apartmani Sentić — ocjene i recenzije gostiju'),
          shot('/img/portfolio/apartmani-sentic/d-06.jpg', 'Apartmani Sentić — česta pitanja'),
        ],
        mobile: [
          shot('/img/portfolio/apartmani-sentic/m-01.jpg', 'Apartmani Sentić — pogodnosti na mobitelu', 390 / 844),
          shot('/img/portfolio/apartmani-sentic/m-04.jpg', 'Apartmani Sentić — apartman na mobitelu', 390 / 844),
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'med-maslina',
    type: 'web',
    category: 'ecommerce',
    title: 'Med & Maslina',
    label: 'Web shop — demo verzija',
    summary: 'Cjeloviti web shop s pretragom, košaricom i narudžbom te admin panelom za prihode, narudžbe, proizvode i zalihe.',
    body: [
      'Med & Maslina je demo web shop obiteljske proizvodnje meda i maslinovog ulja iz Hercegovine. Napravili smo ga da pokažemo kako izgleda cijela trgovina, od prvog klika kupca do obrade narudžbe u administraciji.',
      'Kupac pretražuje i filtrira proizvode, dodaje ih u košaricu i naručuje u nekoliko koraka, s plaćanjem pouzećem, karticom ili uplatnicom. Vlasnik u admin panelu vidi prihod, dobit i najprodavanije proizvode, obrađuje narudžbe i vodi zalihe — bez programera.',
      'Trgovina je prilagođena svim ekranima, od mobitela do velikog monitora, a admin panel je napravljen tako da ga vlasnik koristi sam, bez tehničkog znanja.',
    ],
    services: ['Dizajn', 'Razvoj web shopa', 'Košarica i narudžbe', 'Admin panel', 'Zalihe'],
    industry: 'trgovina',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: { src: '/video/med-maslina.mp4', poster: '/video/med-maslina.jpg' },
    url: null,
    cover: shot('/img/med-maslina/pocetna.jpg', 'Med & Maslina — naslovnica demo web shopa za med i maslinovo ulje'),
    mobile: shot('/img/med-maslina/m-pocetna.jpg', 'Med & Maslina — naslovnica web shopa na mobitelu', 390 / 844),
    features: [
      {
        title: 'Za kupce',
        items: [
          'Pretraga i filteri po kategoriji, cijeni, oznakama, podrijetlu i zalihi',
          'Sortiranje po cijeni, ocjeni, novosti i nazivu',
          'Stranica proizvoda s ocjenama, stanjem zalihe i preporukama',
          'Košarica koja prikazuje koliko još nedostaje do besplatne dostave',
          'Narudžba u nekoliko koraka: pouzeće, kartica ili uplatnica',
          'Akcijske cijene, poklon setovi i oznake (Bio, Novo, Najprodavanije)',
        ],
      },
      {
        title: 'Za vlasnika (admin panel)',
        items: [
          'Pregled poslovanja: prihod, bruto dobit, marža i prosječna narudžba uz usporedbu s prethodnim razdobljem',
          'Grafikon prihoda po mjesecima i udio svake kategorije',
          'Narudžbe po statusu (nova, u obradi, poslana, isporučena), pretraga, filter po datumu i izvoz u CSV',
          'Dodavanje i uređivanje proizvoda: cijena, akcija, nabavna cijena, marža, šifra i vidljivost',
          'Zalihe s upozorenjem na nisko stanje i procjenom koliko će zaliha još trajati',
          'Brza nabava i povijest kretanja zaliha',
        ],
      },
    ],
    gallery: [
      {
        title: 'Trgovina',
        shots: [
          shot('/img/med-maslina/proizvodi.jpg', 'Med & Maslina — popis proizvoda s filterima'),
          shot('/img/med-maslina/proizvod.jpg', 'Med & Maslina — stranica proizvoda s ocjenama i stanjem zalihe'),
          shot('/img/med-maslina/kosarica.jpg', 'Med & Maslina — košarica s pragom za besplatnu dostavu'),
          shot('/img/med-maslina/blagajna.jpg', 'Med & Maslina — blagajna s podacima za dostavu i načinom plaćanja'),
        ],
        mobile: [
          shot('/img/med-maslina/m-proizvodi.jpg', 'Med & Maslina — popis proizvoda na mobitelu', 390 / 844),
          shot('/img/med-maslina/m-proizvod.jpg', 'Med & Maslina — stranica proizvoda na mobitelu', 390 / 844),
        ],
      },
      {
        title: 'Administracija',
        shots: [
          shot('/img/med-maslina/admin-pregled.jpg', 'Med & Maslina admin — pregled poslovanja s prihodom i grafikonima'),
          shot('/img/med-maslina/admin-narudzbe.jpg', 'Med & Maslina admin — popis narudžbi po statusu'),
          shot('/img/med-maslina/admin-proizvodi.jpg', 'Med & Maslina admin — upravljanje proizvodima, cijenama i maržom'),
          shot('/img/med-maslina/admin-zalihe.jpg', 'Med & Maslina admin — zalihe s procjenom trajanja'),
        ],
        mobile: [
          shot('/img/med-maslina/m-admin-pregled.jpg', 'Med & Maslina admin — pregled poslovanja na mobitelu', 390 / 844),
        ],
      },
    ],
    demo: true, // vlastiti demo, nije rad za klijenta — ne ide u sekcije 'Projekti za stvarne klijente'
  },

  {
    slug: 'alba-dent',
    type: 'web',
    category: 'web',
    title: 'Alba Dent',
    label: 'Web stranica — stomatološka ordinacija (demo)',
    summary: 'Elegantna web stranica ordinacije s cjenikom, timom i online upitom za termin, uz admin panel za upite, cjenik i tim.',
    body: [
      'Alba Dent je demo web stranica stomatološke ordinacije u Mostaru. Napravili smo je da pokažemo kako ordinacija može izgledati na webu: smireno, uredno i s cijenama na vidjelu, jer pacijenti prije prvog dolaska najčešće žele znati koliko će platiti.',
      'Pacijent pregledava usluge s cijenama u KM i pretragom, upoznaje doktore i u nekoliko koraka šalje upit za termin: bira uslugu, doktora, dan i slobodan termin, pa upisuje kontakt podatke. Ordinacija ga nakon toga potvrđuje telefonom.',
      'Iza stranice je admin panel u kojem osoblje vidi pregled dana, potvrđuje ili otkazuje upite, ručno upisuje termine dogovorene telefonom te samo uređuje cjenik i tim, bez programera.',
    ],
    services: ['Dizajn', 'Razvoj (Nuxt / Vue 3)', 'Online upit za termin', 'Admin panel', 'Responzivnost'],
    industry: 'usluge',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: { src: '/video/alba-dent.mp4', poster: '/video/alba-dent.jpg' },
    url: null,
    cover: shot('/img/portfolio/alba-dent/cover.jpg', 'Alba Dent — naslovnica demo web stranice stomatološke ordinacije'),
    mobile: shot('/img/portfolio/alba-dent/m-01.jpg', 'Alba Dent — naslovnica na mobitelu', 390 / 844),
    featuresTitle: 'Što je stranica <em>dobila</em>',
    features: [
      {
        title: 'Za pacijente',
        items: [
          'Cjelovit cjenik po kategorijama, s pretragom i cijenama u KM',
          'Stranica tima s portretima i biografijama doktora',
          'Online upit za termin: usluga, doktor, dan i slobodni termini',
          'Kontakt, radno vrijeme i karta s lokacijom',
        ],
      },
      {
        title: 'Za ordinaciju (admin panel)',
        items: [
          'Pregled dana: novi upiti i današnji termini',
          'Upiti: potvrdi, završi ili otkaži, uz interne bilješke',
          'Ručni unos termina dogovorenih telefonom',
          'Uređivanje cjenika i tima, uz korekciju cijena u postotku',
        ],
      },
      {
        title: 'Dizajn i tehnologija',
        items: [
          'Miran, elegantan dizajn koji ulijeva povjerenje',
          'Nuxt 3 (Vue 3), brz i moderan kod',
          'Prilagođeno mobitelu, gdje pacijenti najčešće traže ordinaciju',
        ],
      },
    ],
    gallery: [
      {
        title: 'Web stranica',
        shots: [
          shot('/img/portfolio/alba-dent/d-01.jpg', 'Alba Dent — najčešći zahvati s cijenama'),
          shot('/img/portfolio/alba-dent/d-02.jpg', 'Alba Dent — doktori ordinacije'),
          shot('/img/portfolio/alba-dent/d-03.jpg', 'Alba Dent — cjenik usluga po kategorijama'),
          shot('/img/portfolio/alba-dent/d-04.jpg', 'Alba Dent — online upit za termin'),
        ],
        mobile: [
          shot('/img/portfolio/alba-dent/m-02.jpg', 'Alba Dent — cjenik na mobitelu', 390 / 844),
          shot('/img/portfolio/alba-dent/m-03.jpg', 'Alba Dent — upit za termin na mobitelu', 390 / 844),
        ],
      },
      {
        title: 'Administracija',
        shots: [
          shot('/img/portfolio/alba-dent/d-05.jpg', 'Alba Dent admin — pregled dana s upitima i terminima'),
          shot('/img/portfolio/alba-dent/d-06.jpg', 'Alba Dent admin — popis upita za termin po statusu'),
        ],
      },
    ],
    demo: true, // vlastiti demo, nije rad za klijenta
  },

  {
    slug: 'kamena-loza',
    type: 'web',
    category: 'web',
    title: 'Vinarija Kamena Loza',
    label: 'Web stranica — vinarija i degustacije (demo)',
    summary: 'Premium web stranica vinarije na tri jezika (HR, EN, DE), s vinima, najavama degustacija i online rezervacijom, uz admin panel s prodajom i popunjenošću.',
    body: [
      'Kamena Loza je demo web stranica obiteljske vinarije iz Međugorja, namijenjena prije svega turistima. Napravili smo je da pokažemo kako vinarija može prodavati degustacije preko weba: s atmosferom vinograda i podruma, ali i s jasnim cijenama i terminima.',
      'Stranica je na hrvatskom, engleskom i njemačkom jeziku, s prevedenim adresama stranica, pa je gosti iz inozemstva pronalaze na svom jeziku. Svako vino ima svoju stranicu s opisom, sortom i preporukom uz hranu, a degustacije su opisane s trajanjem, cijenom i danima održavanja.',
      'Gost rezervira u tri koraka: bira degustaciju ili najavljeni događaj, termin i broj osoba, pa upisuje podatke, a cijena se računa odmah. Vinarija u admin panelu potvrđuje rezervacije, odgovara na upite, dodaje najave s ograničenim brojem mjesta i prati prodaju po mjesecima, popunjenost i odakle dolaze gosti.',
    ],
    services: ['Dizajn', 'Razvoj (Nuxt 3)', 'Višejezičnost (HR / EN / DE)', 'Online rezervacije', 'Admin panel', 'SEO'],
    industry: 'ugostiteljstvo',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: { src: '/video/kamena-loza.mp4', poster: '/video/kamena-loza.jpg' },
    url: null,
    cover: shot('/img/portfolio/kamena-loza/cover.jpg', 'Vinarija Kamena Loza — naslovnica demo web stranice vinarije'),
    mobile: shot('/img/portfolio/kamena-loza/m-01.jpg', 'Vinarija Kamena Loza — naslovnica na mobitelu', 390 / 844),
    featuresTitle: 'Što je stranica <em>dobila</em>',
    features: [
      {
        title: 'Za goste',
        items: [
          'Tri jezika (HR, EN, DE) s prevedenim adresama stranica',
          'Stranica za svako vino: sorta, berba, opis i preporuka uz hranu',
          'Paketi degustacija s trajanjem, cijenom i danima održavanja',
          'Najave degustacija s brojem slobodnih mjesta',
          'Rezervacija u tri koraka, s cijenom u EUR i KM',
          'Posjet s kartom i uputama, galerija i česta pitanja',
        ],
      },
      {
        title: 'Za vinariju (admin panel)',
        items: [
          'Pregled: nove i potvrđene rezervacije, broj gostiju i prihod',
          'Grafikoni prodaje i popunjenosti po mjesecima',
          'Prodaja po vrsti degustacije, porijeklo gostiju i najprometniji dani',
          'Rezervacije: potvrdi ili otkaži',
          'Upiti: odgovoreno ili arhiva',
          'Najave: nova, uređivanje, brisanje i popunjenost mjesta',
        ],
      },
      {
        title: 'SEO za turiste',
        items: [
          'Hreflang oznake i meta opisi na svakom jeziku',
          'Strukturirani podaci za vinariju, vina, događaje i česta pitanja',
          'Brzo učitavanje i prikaz prilagođen mobitelu',
        ],
      },
    ],
    gallery: [
      {
        title: 'Web stranica',
        shots: [
          shot('/img/portfolio/kamena-loza/d-01.jpg', 'Kamena Loza — odabrana vina'),
          shot('/img/portfolio/kamena-loza/d-02.jpg', 'Kamena Loza — stranica vina Žilavka Barrique'),
          shot('/img/portfolio/kamena-loza/d-03.jpg', 'Kamena Loza — najave degustacija sa slobodnim mjestima'),
          shot('/img/portfolio/kamena-loza/d-04.jpg', 'Kamena Loza — rezervacija degustacije u tri koraka'),
          shot('/img/portfolio/kamena-loza/d-05.jpg', 'Kamena Loza — njemačka verzija naslovnice'),
        ],
        mobile: [
          shot('/img/portfolio/kamena-loza/m-02.jpg', 'Kamena Loza — vina na mobitelu', 390 / 844),
          shot('/img/portfolio/kamena-loza/m-03.jpg', 'Kamena Loza — rezervacija na mobitelu', 390 / 844),
        ],
      },
      {
        title: 'Administracija',
        shots: [
          shot('/img/portfolio/kamena-loza/a-01.jpg', 'Kamena Loza admin — pregled prodaje i popunjenosti s grafikonima'),
          shot('/img/portfolio/kamena-loza/a-02.jpg', 'Kamena Loza admin — popis rezervacija'),
          shot('/img/portfolio/kamena-loza/a-03.jpg', 'Kamena Loza admin — upiti gostiju'),
          shot('/img/portfolio/kamena-loza/a-04.jpg', 'Kamena Loza admin — najave s popunjenošću mjesta'),
        ],
      },
    ],
    demo: true, // vlastiti demo, nije rad za klijenta
  },

  {
    slug: 'kartica-vjernosti',
    type: 'web',
    category: 'webapp',
    title: 'Kartica vjernosti',
    label: 'Web aplikacija — program vjernosti',
    summary: 'Web aplikacija s korisničkim računima, digitalnim karticama vjernosti i administracijom više programa.',
    body: [
      'Web aplikacija za programe vjernosti: korisnici se prijavljuju, preuzimaju digitalnu karticu tvrtke i skupljaju bodove pri kupnji.',
      'Tvrtka kroz administraciju može voditi više različitih programa vjernosti i pratiti aktivnost korisnika.',
    ],
    services: ['UX dizajn', 'Razvoj web aplikacije', 'Korisnički računi'],
    industry: 'aplikacije',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: null,
    interactiveDemo: 'loyalty', // interaktivni demo (skupljanje pečata) na stranici projekta
    url: null,
    cover: shot('/img/kartica-vijernosti.webp', 'Kartica vjernosti — sučelje web aplikacije za program vjernosti'),
    gallery: [
      {
        title: 'Pogled na aplikaciju',
        shots: [
          shot('/img/portfolio/kartica-vjernosti/d-01.jpg', 'LoyalFlow — naslovnica s digitalnom karticom vjernosti'),
          shot('/img/portfolio/kartica-vjernosti/d-02.jpg', 'LoyalFlow — kako radi, od registracije do prve nagrade u četiri koraka'),
          shot('/img/portfolio/kartica-vjernosti/d-03.jpg', 'LoyalFlow — nadzorna ploča s kupcima, karticama, posjetama i nagradama'),
          shot('/img/portfolio/kartica-vjernosti/d-04.jpg', 'LoyalFlow — značajke: pravila bodovanja, QR skeniranje, rođendanske nagrade, promo kodovi'),
        ],
        mobile: [
          shot('/img/portfolio/kartica-vjernosti/m-01.jpg', 'LoyalFlow — naslovnica na mobitelu', 390 / 844),
          shot('/img/portfolio/kartica-vjernosti/m-02.jpg', 'LoyalFlow — kako radi, na mobitelu', 390 / 844),
        ],
      },
    ],
    featured: true,
  },
  {
    slug: 'primavera',
    type: 'web',
    category: 'webapp',
    title: 'Primavera',
    label: 'Web aplikacija — nekretnine',
    summary: 'Web aplikacija za nekretnine s pretragom i filterima ponude, profilima agenata i obrascem za procjenu.',
    body: [
      'Web aplikacija agencije za nekretnine s preglednom ponudom prodaje, najma i novogradnje, profilima agenata i obrascem za besplatnu procjenu vrijednosti nekretnine.',
    ],
    services: ['Dizajn', 'Razvoj web aplikacije', 'Pretraga i filteri'],
    industry: 'usluge',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: null,
    url: null,
    cover: shot('/img/Primavera.webp', 'Primavera — sučelje web aplikacije agencije za nekretnine'),
    coverPosition: 'top left',
  },





  {
    slug: 'blistav-dom',
    type: 'web',
    category: 'web',
    title: 'Blistav Dom',
    label: 'Web stranica — usluge čišćenja',
    summary: 'Lagana web stranica koja se prikazuje za manje od sekunde, s cjelovitim osnovnim SEO-om i obrascem za upit.',
    body: [
      'Za servis čišćenja napravili smo laganu i vrlo brzu web stranicu. Cijela naslovnica ima manje od 1 MB i samo jedanaest zahtjeva prema serveru, pa se glavni sadržaj prikazuje za manje od sekunde.',
      'Stranica ima osnovni SEO na mjestu: naslov i meta opis s ključnim riječima, kanonski URL, Open Graph za prikaz pri dijeljenju, oznaku jezika i alternativni tekst na svim fotografijama.',
      'Obrazac za rezervaciju termina vodi posjetitelja korak po korak: odabir usluge, vrsta čišćenja pa kontakt podaci. Poziv na besplatnu ponudu ponavlja se kroz cijelu stranicu.',
    ],
    services: ['Dizajn', 'Razvoj', 'SEO', 'Obrazac za upit', 'Responzivnost'],
    industry: 'usluge',
    story: null,
    beforeAfter: null,
    stats: [],
    plan: null,
    quote: null,
    video: { src: '/video/blistav-dom.mp4', poster: '/video/blistav-dom.jpg' },
    url: 'https://blistav.netlify.app/',
    cover: shot('/img/dom.webp', 'Blistav Dom — naslovnica web stranice usluge čišćenja'),
    mobile: shot('/img/mobile/dom.jpg', 'Blistav Dom — prikaz web stranice na mobitelu', 189 / 439),
    featuresTitle: 'Što je stranica <em>dobila</em>',
    features: [
      {
        title: 'Brzina',
        items: [
          'Glavni sadržaj prikazan za manje od 1 sekunde',
          'Manje od 1 MB i samo 11 zahtjeva',
          'Odgođeno učitavanje svih fotografija',
          'Stabilan raspored bez skakanja sadržaja',
        ],
      },
      {
        title: 'SEO',
        items: [
          'Naslov i meta opis s ključnim riječima',
          'Kanonski URL i oznaka jezika',
          'Open Graph i Twitter kartica za dijeljenje',
          'Alternativni tekst na svim fotografijama',
        ],
      },
      {
        title: 'Obrazac i responzivnost',
        items: [
          'Obrazac za upit: usluga, vrsta čišćenja, ime, telefon, poruka',
          'Poziv na besplatnu ponudu kroz cijelu stranicu',
          'Prikaz prilagođen mobitelu',
        ],
      },
    ],
    gallery: [
      {
        title: 'Pogled na stranicu',
        shots: [
          shot('/img/portfolio/blistav-dom/d-01.jpg', 'Blistav Dom — usluge po vrsti prostora'),
          shot('/img/portfolio/blistav-dom/d-02.jpg', 'Blistav Dom — vrste čišćenja'),
          shot('/img/portfolio/blistav-dom/d-03.jpg', 'Blistav Dom — zašto odabrati nas'),
          shot('/img/portfolio/blistav-dom/d-04.jpg', 'Blistav Dom — obrazac za rezervaciju termina'),
        ],
        mobile: [
          shot('/img/portfolio/blistav-dom/m-02.jpg', 'Blistav Dom — usluge na mobitelu', 390 / 844),
          shot('/img/portfolio/blistav-dom/m-03.jpg', 'Blistav Dom — usluge na mobitelu', 390 / 844),
        ],
      },
    ],
  },
]

export const publicProjects = projects.filter((p) => p.visibility !== 'private')

// Privremene inspiracijske fotografije — ključ iz registra slika + kategorija
const inspirationKeys = {
  product: ['perfumeSand', 'serumAmber', 'goldPendant', 'perfumeGlass', 'serumBottles', 'watchSteel', 'diamondRings', 'cosmeticsWhite', 'perfumeDark', 'skincareFlatlay'],
  food: ['fineDiningPour', 'croissants', 'latteWood', 'fineDiningPlates', 'bakeryTable', 'espressoCafe', 'pastryCase', 'latteArt', 'croissantTray'],
}

export const inspiration = Object.entries(inspirationKeys).flatMap(([category, keys]) =>
  keys.map((key) => ({ key, category, image: images[key] })),
)

export function projectBySlug(slug) {
  return publicProjects.find((p) => p.slug === slug)
}
