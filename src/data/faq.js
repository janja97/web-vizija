// Česta pitanja po temama. Svaka stranica prikazuje svoju grupu,
// a FAQPage JSON-LD (seo.js) generira se samo za pitanja koja su vidljiva na toj stranici.

export const faq = {
  general: [
    {
      q: 'Koje usluge nudi Web Vizija?',
      a: 'Web Vizija je kreativni digitalni studio iz Mostara. Najviše se bavimo fotografiranjem proizvoda i izradom web stranica, a radimo i fotografiju hrane, tematska studijska fotografiranja, web shopove, web aplikacije te održavanje web stranica i vođenje web shopova.',
    },
    {
      q: 'Koliko košta fotografiranje proizvoda i izrada web stranice u Mostaru?',
      a: 'Fotografiranje proizvoda počinje od 90 € za do 5 proizvoda, a izrada web stranice od 350 € (Start Website) odnosno 650 € (Business Website). Za kombinaciju fotografiranja proizvoda i izrade web stranice pripremamo jednu, zajedničku ponudu.',
    },
    {
      q: 'Radite li za klijente izvan Mostara?',
      a: 'Da. Studio je u Mostaru, a radimo za klijente iz cijele Bosne i Hercegovine, Hrvatske, Srbije i Crne Gore. Web projekti se u potpunosti mogu voditi online, a fotografiranja dogovaramo u studiju ili na vašoj lokaciji.',
    },
    {
      q: 'Je li prvi razgovor besplatan?',
      a: 'Da. Uvodni razgovor i okvirna ponuda su besplatni i bez obveze. Na upite odgovaramo u roku od jednog radnog dana.',
    },
    {
      q: 'Mogu li dobiti fotografiju i web shop u jednom paketu?',
      a: 'Možete — to je naša posebnost. Fotografiramo vaše proizvode, izrađujemo web shop i po želji ga nastavljamo voditi. Za kombinirane projekte pripremamo jednu, zajedničku ponudu.',
    },
  ],

  photo: [
    {
      q: 'Koliko košta fotografija proizvoda?',
      a: 'Paketi fotografije proizvoda počinju od 90 € za do 5 proizvoda (Essential), 180 € za do 12 proizvoda (Professional) i 320 € za do 20 proizvoda s kreativnim stylingom (Signature). Cijene su okvirne i ovise o složenosti projekta.',
    },
    {
      q: 'Gdje se održava fotografiranje?',
      a: 'Proizvode i tematska fotografiranja radimo u studiju u Mostaru. Fotografiranje hrane i ambijenta u pravilu se održava u vašem restoranu ili kafiću, kako bi fotografije prenijele stvarnu atmosferu objekta.',
    },
    {
      q: 'Koliko traje isporuka fotografija?',
      a: 'Obrađene fotografije u pravilu isporučujemo u roku od 5 do 10 radnih dana, ovisno o opsegu. Za tematska studijska fotografiranja isporuka je obično brža.',
    },
    {
      q: 'U kojem formatu dobivam fotografije?',
      a: 'Fotografije dobivate digitalno, u visokoj rezoluciji za ispis i u formatima optimiziranima za web shop i društvene mreže.',
    },
    {
      q: 'Mogu li fotografije koristiti u oglasima i na društvenim mrežama?',
      a: 'Da. Fotografije izrađene za vaše poslovanje smijete koristiti na web stranici, u web shopu, na društvenim mrežama i u oglasima.',
    },
  ],

  // Fotografiranje proizvoda (stranica /fotografija/product)
  product: [
    {
      q: 'Koliko košta fotografiranje proizvoda u Mostaru?',
      a: 'Paket Essential košta 90 € (do 5 proizvoda, 1 fotografija po proizvodu), Professional 180 € (do 12 proizvoda, do 2 fotografije po proizvodu) i Signature 320 € (do 20 proizvoda, do 3 fotografije, kreativni styling i rekviziti). Za veći broj proizvoda pripremamo individualnu ponudu.',
    },
    {
      q: 'Kako izgleda fotografiranje proizvoda u studiju?',
      a: 'Proizvode fotografiramo u studiju u Mostaru. Najprije dogovorimo stil, pozadinu i broj fotografija, zatim fotografiramo, obrađujemo i isporučujemo fotografije digitalno. Za veće količine ili proizvode koje je teško prenositi dogovaramo fotografiranje na vašoj lokaciji.',
    },
    {
      q: 'Jesu li fotografije prilagođene za web shop?',
      a: 'Da. Fotografije proizvoda isporučujemo u visokoj rezoluciji i u formatima optimiziranima za web shop (WooCommerce, Shopify i slično), kataloge, Instagram i Facebook oglase — ujednačene po veličini, pozadini i boji.',
    },
    {
      q: 'Fotografirate li proizvode za mala poduzeća i obrte?',
      a: 'Naravno. Fotografiranje (slikanje) proizvoda radimo za web shopove, obrte, lokalne proizvođače vina, meda, maslinovog ulja i kozmetike, butike nakita i odjeće te za svakoga tko prodaje putem Instagrama, Facebooka ili OLX-a.',
    },
    {
      q: 'Mogu li uz fotografije dobiti i web stranicu ili web shop?',
      a: 'Možete. Fotografiranje proizvoda i izradu web stranice radimo pod istim krovom, pa fotografije od prvog dana savršeno pristaju vašem webu. Za kombinaciju pripremamo jednu ponudu.',
    },
  ],

  // Lokalna stranica /izrada-web-stranica-mostar
  mostar: [
    {
      q: 'Koliko košta izrada web stranice u Mostaru?',
      a: 'Start Website s do 3–4 stranice košta 350 €, a Business Website s do 8 stranica, sustavom za samostalno uređivanje i naprednom SEO optimizacijom 650 €. Domena i hosting naplaćuju se zasebno.',
    },
    {
      q: 'Mogu li se sastati s vama uživo u Mostaru?',
      a: 'Da. Studio je u Mostaru, pa se s klijentima iz Mostara i okolice — Širokog Brijega, Čitluka, Međugorja, Čapljine, Ljubuškog, Stoca i Konjica — rado nalazimo uživo. Po želji sve možemo dogovoriti i online.',
    },
    {
      q: 'Koliko traje izrada web stranice?',
      a: 'Izrada web stranice obično traje između 7 i 14 dana, ovisno o opsegu i tome koliko brzo pripremimo sadržaj i fotografije.',
    },
    {
      q: 'Hoće li me klijenti iz Mostara pronaći na Googleu?',
      a: 'Svaka web stranica dobiva SEO optimizaciju — strukturu, naslove, opise, brzinu učitavanja i lokalne podatke o vašem poslovanju — kako biste se pojavljivali kad ljudi u Mostaru i Hercegovini pretražuju ono čime se bavite. Preporučujemo i povezivanje s Google Business profilom.',
    },
    {
      q: 'Možete li fotografirati proizvode za moju web stranicu?',
      a: 'Možemo — to nas izdvaja. Profesionalno fotografiranje proizvoda radimo u našem studiju u Mostaru, pa web stranica od prvog dana ima kvalitetne, ujednačene fotografije umjesto fotografija s mobitela.',
    },
  ],

  // QR cjenici (stranica /qr-cjenici)
  qr: [
    {
      q: 'Što je QR cjenik i treba li gostima aplikacija?',
      a: 'QR cjenik je digitalni cjenik vašeg lokala koji se otvara skeniranjem QR koda na stolu. Gostima ne treba nikakva aplikacija — dovoljna je kamera mobitela. Cjenik se otvara u pregledniku, brzo i pregledno.',
    },
    {
      q: 'Kako se mijenjaju cijene i artikli?',
      a: 'Javite nam izmjenu — nove cijene, nove artikle ili što trenutno nemate — i mi je brzo unosimo, a gosti je vide odmah. Isti QR kod ostaje vrijediti, pa ništa ne treba ponovno printati.',
    },
    {
      q: 'Koliko košta izrada QR cjenika?',
      a: 'Cijena ovisi o broju artikala, odabranom dizajnu i tome želite li i fotografije artikala. Pošaljite nam postojeći cjenik i dobit ćete besplatnu ponudu u roku od jednog radnog dana.',
    },
    {
      q: 'Možete li fotografirati naša jela i pića za cjenik?',
      a: 'Da — to nas izdvaja. Fotografiju hrane i pića radimo sami, pa vaš cjenik može imati profesionalne fotografije artikala koje gostima olakšavaju odabir.',
    },
    {
      q: 'Dobijem li QR kod spreman za print?',
      a: 'Da. Dobivate QR kod u visokoj rezoluciji (PNG i vektorski SVG), spreman za stolne naljepnice, stalke, jelovnike ili izlog.',
    },
  ],

  web: [
    {
      q: 'Koliko košta izrada web stranice?',
      a: 'Start Website s do 3–4 stranice košta 350 €, a Business Website s do 8 stranica, CMS sustavom i naprednim SEO-om 650 €. Izrada web shopa počinje od 1.200 €. Web aplikacije po mjeri izrađujemo prema individualnoj ponudi.',
    },
    {
      q: 'Koliko traje izrada web stranice?',
      a: 'Izrada web stranice obično traje između 7 i 14 dana, ovisno o opsegu i tome koliko brzo pripremimo sadržaj. Rok za web shopove i web aplikacije dogovaramo prema opsegu projekta.',
    },
    {
      q: 'Jesu li domena i hosting uključeni u cijenu?',
      a: 'Nisu. Domena, hosting, licence, napredne integracije i opsežan unos proizvoda nude se zasebno. Rado ćemo vam pomoći odabrati i postaviti sve što je potrebno.',
    },
    {
      q: 'Hoću li moći sam uređivati web stranicu?',
      a: 'Da. Business Website i Online Store uključuju sustav za uređivanje sadržaja i edukaciju, tako da tekstove, fotografije i proizvode možete mijenjati samostalno.',
    },
    {
      q: 'Je li web stranica optimizirana za Google?',
      a: 'Svaka web stranica dobiva osnovnu SEO optimizaciju — strukturu, naslove, opise i brzinu učitavanja. Business Website uključuje naprednu SEO optimizaciju te povezivanje s Google Analyticsom i Search Consoleom.',
    },
  ],

  management: [
    {
      q: 'Što uključuje održavanje web stranice?',
      a: 'Paket Care (39 €/mj.) uključuje redovita ažuriranja, sigurnosne kopije, sigurnosne provjere i osnovni nadzor. Care Plus (79 €/mj.) dodaje do 2 sata manjih izmjena, a Care Premium (149 €/mj.) do 5 sati rada i prioritetnu podršku.',
    },
    {
      q: 'Što se smatra jednim ažuriranjem proizvoda?',
      a: 'Jedno ažuriranje je unos novog proizvoda ili izmjena postojećeg — naziva, opisa, cijene, zalihe ili fotografija.',
    },
    {
      q: 'Što ako mi u nekom mjesecu treba više od paketa?',
      a: 'Dodatni rad izvan opsega paketa dogovaramo unaprijed i obračunavamo po satu. Ako vam redovito treba više, predložit ćemo veći paket.',
    },
    {
      q: 'Možete li preuzeti web shop koji niste vi izradili?',
      a: 'U većini slučajeva da. Najprije besplatno pregledamo vaš web shop i javimo vam je li ga moguće preuzeti i što bi trebalo popraviti.',
    },
  ],
}
