// Lokalizirani sadržaj za podstranice po tržištima (lokalno SEO targetiranje).
// URL-ovi (slug) se NE mijenjaju — na njima je postojeći SEO.

import { fromEur, fromEurPlain } from './pricing'

export const markets = {
  bih: {
    slug: 'izrada-web-stranica-bih',
    country: 'Bosna i Hercegovina',
    title: 'Izrada web stranica i web shopova BiH | Web Vizija',
    metaDescription: `Izrada web stranica u BiH od ${fromEur('web')}, web shopova od ${fromEur('shop')} i profesionalna fotografija proizvoda od ${fromEur('product')}. Kreativni digitalni studio iz Mostara.`,
    eyebrow: 'Creative Digital Studio · Bosna i Hercegovina',
    heroTitleHtml: 'Izrada web stranica i <em>fotografija</em> za brendove u BiH',
    heroDesc: 'Web stranice, web shopovi, web aplikacije i profesionalna fotografija proizvoda za tvrtke u Bosni i Hercegovini — od jednog studija, u jednom dosljednom stilu.',
    introHeading: 'Izrada web stranica i web aplikacija u Bosni i Hercegovini',
    introParagraphs: [
      'Tražite pouzdanog partnera za izradu web stranice ili web shopa u BiH? Web Vizija je kreativni digitalni studio iz Mostara koji za male i srednje tvrtke širom Bosne i Hercegovine — od Mostara i Sarajeva do Banje Luke, Tuzle i Zenice — izrađuje web stranice, web shopove i web aplikacije po mjeri.',
      'Svaki projekt je responzivan, brz i optimiziran za Google pretragu, kako bi vas klijenti iz BiH lakše pronašli. Uz razvoj nudimo i profesionalnu fotografiju proizvoda i hrane te mjesečno održavanje i vođenje web shopa — kompletan digitalni nastup vašeg brenda na jednom mjestu.',
    ],
    cities: ['Mostar', 'Sarajevo', 'Banja Luka', 'Tuzla', 'Zenica', 'Bijeljina'],
    ogLocale: 'bs_BA',
    areaServed: 'Bosnia and Herzegovina',
    hreflang: 'bs-BA',
  },
  hrvatska: {
    slug: 'izrada-web-stranica-hrvatska',
    country: 'Hrvatska',
    title: 'Izrada web stranica i web trgovina Hrvatska | Web Vizija',
    metaDescription: `Izrada web stranica u Hrvatskoj od ${fromEur('web')}, web trgovina od ${fromEur('shop')} i fotografija proizvoda od ${fromEur('product')}. Kreativni digitalni studio — Zagreb, Split, Rijeka, Osijek.`,
    eyebrow: 'Creative Digital Studio · Hrvatska',
    heroTitleHtml: 'Izrada web stranica i <em>fotografija</em> za hrvatske brendove',
    heroDesc: 'Web stranice, web trgovine, web aplikacije i profesionalna fotografija proizvoda za tvrtke i obrte u Hrvatskoj — od jednog studija, u jednom dosljednom stilu.',
    introHeading: 'Izrada web stranica i web aplikacija za hrvatsko tržište',
    introParagraphs: [
      'Web Vizija nudi izradu web stranica, web trgovina i web aplikacija prilagođenih hrvatskim tvrtkama i obrtima — od Zagreba i Splita do Rijeke, Osijeka i Zadra.',
      'Uz modernu i brzu web stranicu optimiziranu za Google tražilicu dobivate i profesionalnu fotografiju proizvoda ili hrane te, po želji, mjesečno vođenje web trgovine — sve što je potrebno za snažan digitalni nastup.',
    ],
    cities: ['Zagreb', 'Split', 'Rijeka', 'Osijek', 'Zadar', 'Pula'],
    ogLocale: 'hr_HR',
    areaServed: 'Croatia',
    hreflang: 'hr-HR',
  },
  srbija: {
    slug: 'izrada-sajtova-srbija',
    country: 'Srbija',
    title: 'Izrada sajtova i online prodavnica Srbija | Web Vizija',
    metaDescription: `Izrada sajtova u Srbiji od ${fromEur('web')}, online prodavnica od ${fromEur('shop')} i fotografija proizvoda od ${fromEur('product')}. Kreativni digitalni studio — Beograd, Novi Sad, Niš.`,
    eyebrow: 'Creative Digital Studio · Srbija',
    heroTitleHtml: 'Izrada sajtova i <em>fotografija</em> za brendove u Srbiji',
    heroDesc: 'Sajtovi, online prodavnice, web aplikacije i profesionalna fotografija proizvoda za firme u Srbiji — od jednog studija, u jednom doslednom stilu.',
    introHeading: 'Izrada sajtova i web aplikacija za srpsko tržište',
    introParagraphs: [
      'Tražite pouzdanog partnera za izradu sajta ili online prodavnice u Srbiji? Web Vizija izrađuje internet sajtove, online prodavnice i web aplikacije po meri za mala i srednja preduzeća širom Srbije — od Beograda i Novog Sada do Niša, Kragujevca i Subotice.',
      'Svaki sajt je responzivan, brz i optimizovan za Google pretragu. Uz izradu sajta nudimo i profesionalnu fotografiju proizvoda i hrane te mesečno vođenje online prodavnice.',
    ],
    cities: ['Beograd', 'Novi Sad', 'Niš', 'Kragujevac', 'Subotica', 'Čačak'],
    ogLocale: 'sr_RS',
    areaServed: 'Serbia',
    hreflang: 'sr-RS',
  },
  crnagora: {
    slug: 'izrada-sajtova-crna-gora',
    country: 'Crna Gora',
    title: 'Izrada sajtova i online prodavnica Crna Gora | Web Vizija',
    metaDescription: `Izrada sajtova u Crnoj Gori od ${fromEur('web')}, online prodavnica od ${fromEur('shop')} i fotografija proizvoda i hrane. Kreativni digitalni studio — Podgorica, Budva, Bar.`,
    eyebrow: 'Creative Digital Studio · Crna Gora',
    heroTitleHtml: 'Izrada sajtova i <em>fotografija</em> za brendove u Crnoj Gori',
    heroDesc: 'Sajtovi, online prodavnice, web aplikacije i profesionalna fotografija za firme, restorane i turističke objekte u Crnoj Gori.',
    introHeading: 'Izrada sajtova i web aplikacija za crnogorsko tržište',
    introParagraphs: [
      'Web Vizija nudi izradu sajtova, online prodavnica i web aplikacija prilagođenih firmama u Crnoj Gori — od Podgorice do Budve, Nikšića i Bara.',
      'Uz moderan i brz sajt optimizovan za Google pretragu dobijate i profesionalnu fotografiju proizvoda, hrane i ambijenta — posebno važnu za restorane, hotele i apartmane na primorju.',
    ],
    cities: ['Podgorica', 'Budva', 'Nikšić', 'Bar', 'Herceg Novi', 'Cetinje'],
    ogLocale: 'sr_ME',
    areaServed: 'Montenegro',
    hreflang: 'sr-ME',
  },
  // Gradska stranica (sjedište) — nije jezična varijanta, pa nema hreflang
  mostar: {
    type: 'city',
    slug: 'izrada-web-stranica-mostar',
    country: 'Mostar · Hercegovina',
    title: `Izrada web stranica Mostar — od ${fromEurPlain('web')} | Web Vizija`,
    metaDescription: `Izrada web stranica u Mostaru od ${fromEur('web')} uz profesionalno fotografiranje proizvoda od ${fromEur('product')}. Sastanak uživo, isporuka za 7–14 dana, SEO za lokalne klijente.`,
    eyebrow: 'Web Vizija · Mostar',
    heroTitleHtml: 'Izrada web stranica <em>u Mostaru</em>',
    heroDesc: 'Brze, elegantne i SEO optimizirane web stranice za tvrtke, obrte i proizvođače iz Mostara i Hercegovine — s profesionalnim fotografijama proizvoda iz našeg studija. Uživo, bez posrednika.',
    introHeading: 'Izrada web stranica i fotografiranje proizvoda u Mostaru',
    introParagraphs: [
      'Web Vizija je kreativni digitalni studio u Mostaru. S klijentima iz Mostara, Širokog Brijega, Čitluka, Međugorja, Ljubuškog, Čapljine, Stoca i Konjica radimo uživo — od prvog sastanka uz kavu do predaje gotove web stranice. Razgovarate izravno s ljudima koji rade na vašem projektu.',
      'Ono što nas izdvaja od ostalih koji nude izradu web stranica u Mostaru jest fotografija: proizvode fotografiramo u vlastitom studiju, pa vaša web stranica od prvog dana ima profesionalne, ujednačene fotografije umjesto slika s mobitela. To je razlika koju kupci odmah primijete.',
      'Svaka web stranica je responzivna, brzo se učitava na mobitelu i optimizirana je za Google, kako bi vas pronašli ljudi iz Mostara i Hercegovine koji traže upravo ono čime se bavite.',
    ],
    cities: ['Mostar', 'Široki Brijeg', 'Čitluk', 'Međugorje', 'Ljubuški', 'Čapljina', 'Stolac', 'Konjic', 'Jablanica', 'Posušje', 'Grude', 'Neum'],
    ogLocale: 'bs_BA',
    lang: 'bs',
    faqKey: 'mostar',
    showWebPricing: true,
  },
}

export const marketList = Object.keys(markets).map((key) => ({ key, ...markets[key] }))

// Samo države (jezične/regionalne varijante za hreflang i areaServed)
export const countryList = marketList.filter((m) => m.type !== 'city')
