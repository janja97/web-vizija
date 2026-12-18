// Sadržaj usluga — koriste ga početna, pregledne stranice i podstranice usluga.

import { images } from './images'

// ── FOTOGRAFIJA ───────────────────────────────────────────
export const photoCategories = [
  {
    slug: 'product',
    serviceKey: 'product',
    name: 'Fotografija proizvoda',
    short: 'Product Photography',
    teaser: 'Profesionalno fotografiranje proizvoda za web shopove, kataloge i promociju brenda.',
    heroTitle: 'Fotografiranje proizvoda <em>u Mostaru</em>',
    intro: 'Kupac u web shopu ne može dodirnuti proizvod — zato fotografija mora odraditi taj posao. U našem studiju u Mostaru fotografiramo proizvode na čistoj pozadini za web shop, u kreativnim kompozicijama za kampanje i u dosljednom stilu koji vaš brend čini prepoznatljivim.',
    image: images.perfumeSand,
    gallery: ['perfumeSand', 'serumAmber', 'goldPendant', 'perfumeGlass', 'serumBottles', 'watchSteel', 'diamondRings', 'cosmeticsWhite', 'perfumeDark'],
    idealFor: ['Web shopove i kataloge proizvoda', 'Kozmetiku i njegu kože', 'Nakit, satove i modne dodatke', 'Vina, med i maslinovo ulje iz Hercegovine', 'Lokalne proizvođače i obrte', 'Prodaju putem Instagrama, Facebooka i OLX-a'],
    faqKey: 'product',
    local: {
      title: 'Studio za fotografiranje proizvoda <em>u Mostaru</em>',
      paragraphs: [
        'Fotografiranje proizvoda radimo u studiju u Mostaru, za web shopove, obrte i proizvođače iz cijele Hercegovine — Širokog Brijega, Čitluka, Međugorja, Ljubuškog, Čapljine i Konjica. Proizvode donesete ili dogovorimo preuzimanje, a fotografije dobivate obrađene i spremne za objavu.',
        'Hercegovina ima izvrsne proizvode — vina, med, maslinovo ulje, prirodnu kozmetiku i rukotvorine — koji online često izgledaju lošije nego uživo. Profesionalna produktna fotografija to mijenja: čista pozadina, prirodno svjetlo i dosljedan stil grade povjerenje i povećavaju prodaju u web shopu, na Instagramu i u katalogu.',
        'Budući da radimo i izradu web stranica, fotografije isporučujemo u točnim formatima za vaš web shop — bez dodatnog rezanja i prilagođavanja.',
      ],
    },
    includes: [
      { title: 'Čista pozadina za web shop', text: 'Ujednačene fotografije na bijeloj ili neutralnoj pozadini, spremne za kategorije i stranice proizvoda.' },
      { title: 'Kreativne kompozicije', text: 'Styling, rekviziti i igra svjetla za naslovnice, kampanje i društvene mreže.' },
      { title: 'Detalji i teksture', text: 'Krupni kadrovi materijala, završnih obrada i detalja koji opravdavaju cijenu.' },
      { title: 'Formati za svaku namjenu', text: 'Isporuka u visokoj rezoluciji i u formatima optimiziranima za web i društvene mreže.' },
    ],
  },
  {
    slug: 'food',
    serviceKey: 'food',
    name: 'Fotografija hrane',
    short: 'Food Photography',
    teaser: 'Fotografija hrane, pića i ambijenta za restorane, kafiće i ugostiteljske objekte.',
    heroTitle: 'Fotografija hrane koja <em>otvara apetit</em>',
    intro: 'Gosti biraju očima — na Instagramu, Googleu i u jelovniku. Fotografiramo jela, pića i atmosferu vašeg objekta tako da prenesu okus, kvalitetu namirnica i iskustvo koje gost dobiva kad uđe kod vas.',
    image: images.fineDiningPour,
    gallery: ['fineDiningPour', 'croissants', 'latteWood', 'fineDiningPlates', 'bakeryTable', 'espressoCafe', 'pastryCase', 'latteArt', 'croissantTray'],
    idealFor: ['Restorane i bistroe', 'Kafiće i barove', 'Pekare i slastičarnice', 'Hotele i apartmane s doručkom', 'Catering i dostavu hrane', 'Proizvođače hrane i pića'],
    includes: [
      { title: 'Jela i jelovnik', text: 'Fotografije svakog jela za jelovnik, web stranicu, dostavne platforme i društvene mreže.' },
      { title: 'Pića i kava', text: 'Kokteli, vina, kava i deserti — kadrovi koji naglašavaju detalj i svježinu.' },
      { title: 'Ambijent i atmosfera', text: 'Interijer, terasa i trenuci s osobljem koji pričaju priču vašeg objekta.' },
      { title: 'Styling hrane', text: 'Pomoć pri slaganju tanjura, odabiru posuđa i rekvizita za dosljedan stil.' },
    ],
  }
]

// ── WEB ───────────────────────────────────────────────────
export const webServices = [
  {
    slug: 'web-stranice',
    serviceKey: 'website',
    name: 'Poslovne web stranice',
    teaser: 'Brze, elegantne i pregledne web stranice koje predstavljaju vaš brend i donose upite.',
    heroTitle: 'Izrada web stranica koje <em>donose upite</em>',
    intro: 'Web stranica je često prvi susret klijenta s vašim poslovanjem. U studiju u Mostaru izrađujemo brze, responzivne i SEO optimizirane web stranice po mjeri — od jednostavne prezentacije do poslovnog weba sa sustavom za samostalno uređivanje sadržaja i profesionalnim fotografijama proizvoda.',
    planGroup: 'web',
    projectCategory: 'web',
    features: [
      { title: 'Dizajn po mjeri', text: 'Bez generičkih predložaka — dizajn koji odgovara vašem brendu i publici.' },
      { title: 'Brzina i SEO', text: 'Optimizirano za Google pretragu i brzo učitavanje na mobitelu.' },
      { title: 'Samostalno uređivanje', text: 'CMS sustav i edukacija kako biste sadržaj mijenjali bez programera.' },
      { title: 'Mjerenje rezultata', text: 'Google Analytics i Search Console za uvid u posjete i upite.' },
    ],
  },
  {
    slug: 'web-shopovi',
    serviceKey: 'shop',
    name: 'Web shopovi i e-commerce',
    teaser: 'Web shopovi s kategorijama, filterima, narudžbama i zalihama — spremni za prodaju.',
    heroTitle: 'Izrada web shopa <em>spremnog za prodaju</em>',
    intro: 'Dobar web shop je spoj lijepih fotografija, jasne navigacije i pouzdanog sustava narudžbi. Budući da fotografiju i razvoj radimo pod istim krovom, vaš shop od prvog dana izgleda dosljedno i profesionalno — a po želji ga nastavljamo voditi umjesto vas.',
    planGroup: 'shop',
    projectCategory: 'ecommerce',
    features: [
      { title: 'Kategorije i filteri', text: 'Pregledan katalog u kojem kupci brzo pronalaze ono što traže.' },
      { title: 'Narudžbe i zalihe', text: 'Administracija narudžbi, stanja zaliha, popusta i akcija na jednom mjestu.' },
      { title: 'Fotografija proizvoda', text: 'Mogućnost fotografiranja cijelog asortimana u ujednačenom stilu.' },
      { title: 'Vođenje nakon objave', text: 'Unos proizvoda, akcije i izvještaji kroz mjesečne pakete upravljanja.' },
    ],
  },
  {
    slug: 'web-aplikacije',
    serviceKey: 'webapp',
    name: 'Web aplikacije po mjeri',
    teaser: 'Rezervacijski sustavi, portali, programi vjernosti i poslovna rješenja po mjeri.',
    heroTitle: 'Web aplikacije <em>po mjeri</em> vašeg poslovanja',
    intro: 'Kad standardna web stranica nije dovoljna, razvijamo web aplikacije i poslovna rješenja prilagođena vašim procesima — rezervacijske sustave, korisničke portale, programe vjernosti, nadzorne ploče i integracije s alatima koje već koristite.',
    planGroup: 'custom',
    projectCategory: 'webapp',
    features: [
      { title: 'Rezervacije i termini', text: 'Online rezervacije stolova, termina i usluga s pregledom za osoblje.' },
      { title: 'Korisnički računi', text: 'Prijava korisnika, profili, programi vjernosti i personalizirani sadržaj.' },
      { title: 'Nadzorne ploče', text: 'Pregled prodaje, statistike i poslovnih podataka na jednom ekranu.' },
      { title: 'Integracije', text: 'Povezivanje s postojećim sustavima, plaćanjima i vanjskim servisima.' },
    ],
    // Shema „problem → rješenje” i interaktivni demoi (kartica vjernosti, rezervacije)
    problemSolution: [
      { problem: 'Papirnate kartice vjernosti se gube i zaboravljaju kod kuće', solution: 'Digitalna kartica u mobitelu — gost je uvijek ima uz sebe' },
      { problem: 'Termini se dogovaraju samo telefonom, i to dok radite', solution: 'Online kalendar: gost sam bira slobodan termin, 0–24' },
      { problem: 'Podaci o prodaji razbacani po bilježnicama i Excel tablicama', solution: 'Nadzorna ploča s brojkama na jednom ekranu' },
    ],
    demos: true,
  },
]

// ── ODRŽAVANJE I UPRAVLJANJE ──────────────────────────────
export const managementItems = [
  { title: 'Tehničko održavanje', text: 'Ažuriranja, sigurnosne kopije i nadzor da web radi bez prekida.' },
  { title: 'Dodavanje i uređivanje proizvoda', text: 'Novi proizvodi, opisi i kategorije uvijek su na svom mjestu.' },
  { title: 'Upravljanje cijenama i zalihama', text: 'Točne cijene i stanje zaliha, bez neugodnih iznenađenja za kupce.' },
  { title: 'Akcije i popusti', text: 'Sezonske akcije, kodovi za popust i promocije postavljene na vrijeme.' },
  { title: 'Obrada i unos fotografija', text: 'Fotografije proizvoda obrađene, optimizirane i ujednačene.' },
  { title: 'SEO optimizacija', text: 'Naslovi, opisi i struktura koji pomažu da vas kupci pronađu na Googleu.' },
  { title: 'Kreiranje sadržaja', text: 'Tekstovi za proizvode, novosti i stranice koji prodaju.' },
  { title: 'Analitika i mjesečni izvještaji', text: 'Jasan pregled posjeta, prodaje i preporuka za sljedeći mjesec.' },
]

export const processSteps = [
  { title: 'Razumijevanje vaših potreba', text: 'Besplatan razgovor o vašem poslovanju, ciljevima, publici i budžetu.' },
  { title: 'Planiranje i kreativni koncept', text: 'Predlažemo vizualni smjer, strukturu i jasnu ponudu s rokovima.' },
  { title: 'Realizacija i razvoj', text: 'Fotografiramo, dizajniramo i razvijamo — uz redovite provjere s vama.' },
  { title: 'Isporuka i kontinuirana podrška', text: 'Predajemo gotov projekt i ostajemo uz vas kroz održavanje i razvoj.' },
]

// Opcije u kontakt obrascu (ključ ↔ naziv) — ključevi se koriste u linkovima /kontakt?usluga=...
export const serviceOptions = [
  { key: 'product', label: 'Fotografija proizvoda' },
  { key: 'food', label: 'Fotografija hrane' },
  { key: 'website', label: 'Izrada web stranice' },
  { key: 'shop', label: 'Web shop' },
  { key: 'maintenance', label: 'Održavanje web stranice' },
  { key: 'shop-management', label: 'Upravljanje web shopom' },
  { key: 'webapp', label: 'Web aplikacija po mjeri' },
  { key: 'qr-menu', label: 'QR cjenik za kafić / restoran' },
  { key: 'other', label: 'Ostalo' },
]

// ── TRI GLAVNE KATEGORIJE USLUGA ──────────────────────────
// Koriste ih naslovnica, stranica /usluge i podnožje (redoslijed = važnost).
export const serviceGroups = [
  {
    key: 'digital',
    eyebrow: '01 · Glavna usluga',
    title: 'Digitalna rješenja',
    lead: 'Web stranice, web shopovi i aplikacije po mjeri — brzi, pregledni i napravljeni da donose upite i prodaju.',
    to: '/web',
    items: [
      { label: 'Web stranice', to: '/web/web-stranice', text: 'Poslovne web stranice koje predstavljaju brend i donose upite.' },
      { label: 'Web shopovi', to: '/web/web-shopovi', text: 'Online prodaja s plaćanjem, dostavom i jednostavnim unosom proizvoda.' },
      { label: 'Web aplikacije', to: '/web/web-aplikacije', text: 'Rezervacije, kartice vjernosti, nadzorne ploče — po mjeri vašeg posla.' },
      { label: 'QR cjenici', to: '/qr-cjenici', text: 'Digitalni cjenik za kafiće i restorane koji mijenjate u sekundi.' },
    ],
  },
  {
    key: 'photo',
    eyebrow: '02',
    title: 'Fotografija',
    lead: 'Fotografije koje prodaju — za web shop, kataloge, jelovnike i društvene mreže.',
    to: '/fotografija',
    items: [
      { label: 'Produktna fotografija', to: '/fotografija/product', text: 'Čista pozadina za web shop i kreativne kompozicije za kampanje.' },
      { label: 'Tematska fotografija', to: '/fotografija/product', text: 'Styling, rekviziti i priča oko proizvoda — za naslovnice i kampanje.' },
      { label: 'Fotografija hrane', to: '/fotografija/food', text: 'Jela, pića i ambijent za restorane, kafiće i pekare.' },
    ],
  },
  {
    key: 'content',
    eyebrow: '03',
    title: 'Digitalni sadržaj',
    lead: 'Brinemo da web nakon objave radi, raste i bude pronađen.',
    to: '/upravljanje',
    items: [
      { label: 'SEO optimizacija', to: '/upravljanje', text: 'Naslovi, opisi i struktura koji pomažu da vas nađu na Googleu.' },
      { label: 'Izrada sadržaja', to: '/upravljanje', text: 'Tekstovi, novosti i opisi proizvoda koji prodaju.' },
      { label: 'Održavanje i vođenje shopa', to: '/upravljanje', text: 'Ažuriranja, backup, unos proizvoda, akcije i mjesečni izvještaj.' },
    ],
  },
]
