// Česta pitanja po temama. Svaka stranica prikazuje svoju grupu,
// a FAQPage JSON-LD (seo.js) generira se samo za pitanja koja su vidljiva na toj stranici.

import { plan as P, eur, eurKm, fromEur, productPhotoLine, productOptions } from './pricing'

export const faq = {
  general: [
    {
      q: 'Koje usluge nudi Web Vizija?',
      a: 'Web Vizija je kreativni digitalni studio iz Mostara. Najviše se bavimo fotografiranjem proizvoda i izradom web stranica, a radimo i fotografiju hrane, tematska studijska fotografiranja, web shopove, web aplikacije te održavanje web stranica i vođenje web shopova.',
    },
    {
      q: 'Koliko košta fotografiranje proizvoda i izrada web stranice u Mostaru?',
      a: `Fotografija proizvoda: ${productPhotoLine}. Izrada web stranice košta ${eur(P('web', 'web-start'))} (Start Website) odnosno ${eur(P('web', 'web-business'))} (Business Website), a web shop od ${fromEur('shop')}. Za kombinaciju fotografije i weba imamo pakete foto + web — Paket Shop ${eur(P('bundles', 'paket-shop'))} i Paket Restoran ${eur(P('bundles', 'paket-restoran'))}.`,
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
      a: `Možete — to je naša posebnost. Paket Shop (web shop + fotografija 20 proizvoda) košta ${eur(P('bundles', 'paket-shop'))} umjesto ${eurKm(P('bundles', 'paket-shop').regular)}, a Paket Restoran (fotografija hrane + QR cjenik + Start Website) ${eur(P('bundles', 'paket-restoran'))} umjesto ${eurKm(P('bundles', 'paket-restoran').regular)}. Za druge kombinacije pripremamo jednu, zajedničku ponudu.`,
    },
  ],

  photo: [
    {
      q: 'Koje opcije fotografije proizvoda nudite?',
      a: `Proizvode fotografiramo u tri varijante: ${productOptions.join(', ').toLowerCase()} — proizvod u kompoziciji s rekvizitima, cvijećem ili tkaninom. Za svaki proizvod dobivate 1 obrađenu fotografiju, a za veće količine vrijedi popust. Cijene su na stranici fotografije proizvoda i u cjeniku.`,
    },
    {
      q: 'Gdje se održava fotografiranje?',
      a: 'Proizvode i tematska fotografiranja radimo u studiju u Mostaru. Fotografiranje hrane i ambijenta u pravilu se održava u vašem restoranu ili kafiću, kako bi fotografije prenijele stvarnu atmosferu objekta.',
    },
    {
      q: 'Koliko traje isporuka fotografija?',
      a: 'Obrađene fotografije isporučujemo u roku od 5 radnih dana. Za tematska studijska fotografiranja isporuka je obično brža.',
    },
    {
      q: 'U kojem formatu dobivam fotografije?',
      a: 'Fotografije dobivate digitalno (ne izrađujemo tiskane fotografije), u visokoj rezoluciji i u formatima optimiziranima za web shop i društvene mreže.',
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
      a: `Fotografija proizvoda: ${productPhotoLine}. Isporuka je za 5 radnih dana. Za zahtjevnije proizvode (nakit, staklo, sjajne površine) šaljemo individualnu ponudu.`,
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
      a: `Možete. Fotografiranje proizvoda i izradu web stranice radimo pod istim krovom, pa fotografije od prvog dana savršeno pristaju vašem webu. Paket Shop (web shop + fotografija 20 proizvoda) košta ${eur(P('bundles', 'paket-shop'))} umjesto ${eurKm(P('bundles', 'paket-shop').regular)}.`,
    },
  ],

  // Lokalna stranica /izrada-web-stranica-mostar
  mostar: [
    {
      q: 'Koliko košta izrada web stranice u Mostaru?',
      a: `Start Website (do 5 stranica, kontakt forma, 2 kruga izmjena) košta ${eur(P('web', 'web-start'))}, a Business Website (do 10 stranica, blog, osnovni SEO, Google Business profil, 3 kruga izmjena) ${eur(P('web', 'web-business'))}. Veći višejezični web (Web Premium) počinje od ${eur(P('web', 'web-premium'))}.`,
    },
    {
      q: 'Mogu li se sastati s vama uživo u Mostaru?',
      a: 'Da. Studio je u Mostaru, pa se s klijentima iz Mostara i okolice — Širokog Brijega, Čitluka, Međugorja, Čapljine, Ljubuškog, Stoca i Konjica — rado nalazimo uživo. Po želji sve možemo dogovoriti i online.',
    },
    {
      q: 'Koliko traje izrada web stranice?',
      a: 'Start Website isporučujemo za 7–14 dana, Business Website za 2–3 tjedna, a web shop za 3–5 tjedana — ovisno i o tome koliko brzo pripremimo sadržaj i fotografije.',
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
      a: `QR Start košta ${eur(P('qr', 'qr-start'))} jednokratno + ${eurKm(P('qr', 'qr-start').monthly)} mjesečno (do 60 stavki), QR Pro ${eur(P('qr', 'qr-pro'))} + ${eurKm(P('qr', 'qr-pro').monthly)} mjesečno (do 150 stavki, do 3 jezika), a QR + Foto ${eur(P('qr', 'qr-foto'))} + ${eurKm(P('qr', 'qr-foto').monthly)} mjesečno uključuje i fotografiranje 5 jela. Pošaljite nam postojeći cjenik i ponudu dobivate u roku od jednog radnog dana.`,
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
      a: `Start Website (do 5 stranica, kontakt forma, 2 kruga izmjena) košta ${eur(P('web', 'web-start'))}, a Business Website (do 10 stranica, blog, osnovni SEO, Google Business profil, 3 kruga izmjena) ${eur(P('web', 'web-business'))}. Web shop počinje od ${eur(P('shop', 'web-shop'))} (do 30 proizvoda, plaćanje pouzećem i karticom, dostava, osnovni SEO). Web aplikacije po mjeri izrađujemo po ponudi.`,
    },
    {
      q: 'Koliko traje izrada web stranice?',
      a: 'Start Website isporučujemo za 7–14 dana, Business Website za 2–3 tjedna, a web shop za 3–5 tjedana. Rok za web aplikacije dogovaramo prema opsegu projekta.',
    },
    {
      q: 'Jesu li domena i hosting uključeni u cijenu?',
      a: 'Uz bilo koji paket održavanja hosting i SSL uključeni su stalno. Napredne integracije (fiskalizacija, ERP, plaćanje karticama na manjim paketima) i opsežan unos proizvoda nude se zasebno.',
    },
    {
      q: 'Hoću li moći sam uređivati web stranicu?',
      a: 'Da. Business Website i web shop uključuju sustav za uređivanje sadržaja i edukaciju, tako da tekstove, fotografije, objave na blogu i proizvode možete mijenjati samostalno.',
    },
    {
      q: 'Je li web stranica optimizirana za Google?',
      a: 'Svaka web stranica dobiva osnovnu SEO optimizaciju — strukturu, naslove, opise i brzinu učitavanja. Business Website uključuje i postavljanje Google Business profila.',
    },
  ],

  management: [
    {
      q: 'Što uključuje održavanje web stranice?',
      a: `Paket Osnovno (${eur(P('maintenance', 'osnovno'))}) uključuje tehničko održavanje, backup, sigurnost i do 1 h izmjena mjesečno. Standard (${eur(P('maintenance', 'standard'))}) uz sve iz Osnovnog uključuje unos proizvoda, cijena i akcija do 3 h mjesečno i mjesečni izvještaj, a Plus (${eur(P('maintenance', 'plus'))}) uz sve iz Standarda dodaje SEO i 4 nove fotografije ili objave mjesečno.`,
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
