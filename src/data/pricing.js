// ═══════════════════════════════════════════════════════════
// CJENICI — sve cijene na jednom mjestu.
// price: iznos u EUR · from: true → "od" cijena · period: 'month' → mjesečno
// recommended: true → istaknuti paket
// Isti podaci koriste se za prikaz i za strukturirane podatke (JSON-LD).
// ═══════════════════════════════════════════════════════════

export const pricing = {
  product: {
    title: 'Fotografija proizvoda',
    serviceKey: 'product',
    plans: [
      {
        name: 'Essential',
        price: 90,
        summary: 'Za manje web shopove i prve proizvode.',
        features: ['Do 5 proizvoda', '1 obrađena fotografija po proizvodu', 'Jednostavna studijska pozadina', 'Osnovna korekcija boja', 'Digitalna isporuka u visokoj rezoluciji'],
      },
      {
        name: 'Professional',
        price: 180,
        recommended: true,
        summary: 'Ujednačen vizualni identitet za web shop i društvene mreže.',
        features: ['Do 12 proizvoda', 'Do 2 fotografije po proizvodu', 'Odabir pozadine i kompozicije', 'Profesionalna obrada fotografija', 'Formati za web i društvene mreže', 'Dosljedan vizualni stil'],
      },
      {
        name: 'Signature',
        price: 320,
        summary: 'Kreativne kompozicije za kampanje i premium brendove.',
        features: ['Do 20 proizvoda', 'Do 3 fotografije po proizvodu', 'Kreativni styling i kompozicija', 'Dekorativni rekviziti', 'Napredni retuš', 'Fotografije za web i marketinške kampanje'],
      },
    ],
  },

  food: {
    title: 'Fotografija hrane',
    serviceKey: 'food',
    plans: [
      {
        name: 'Taste',
        price: 100,
        summary: 'Za nova jela, sezonsku ponudu ili društvene mreže.',
        features: ['Do 5 jela', '10 obrađenih fotografija', 'Formati za web, jelovnik i društvene mreže'],
      },
      {
        name: 'Menu',
        price: 180,
        recommended: true,
        summary: 'Kompletan vizualni jelovnik vašeg objekta.',
        features: ['Do 10 jela', '20 obrađenih fotografija', 'Formati za web, jelovnik i društvene mreže'],
      },
      {
        name: 'Restaurant',
        price: 300,
        summary: 'Jela, ambijent i atmosfera — cijela priča vašeg objekta.',
        features: ['Do 20 jela', '35 obrađenih fotografija', 'Odabrane fotografije interijera i atmosfere', 'Formati za web, jelovnik i društvene mreže'],
      },
    ],
  },

  studio: {
    title: 'Tematska studijska fotografiranja',
    serviceKey: 'studio',
    plans: [
      {
        name: 'Mini',
        price: 35,
        summary: 'Kratko tematsko fotografiranje za uspomenu ili čestitku.',
        features: ['15 minuta fotografiranja', '5 obrađenih fotografija', 'Tematska scenografija'],
      },
      {
        name: 'Classic',
        price: 60,
        recommended: true,
        summary: 'Najtraženiji termin za obitelji, djecu i parove.',
        features: ['30 minuta fotografiranja', '10 obrađenih fotografija', 'Tematska scenografija'],
      },
      {
        name: 'Premium',
        price: 90,
        summary: 'Više vremena, više kadrova i promjena scene.',
        features: ['45 minuta fotografiranja', '20 obrađenih fotografija', 'Tematska scenografija'],
      },
    ],
  },

  web: {
    title: 'Izrada web stranica i web shopova',
    serviceKey: 'web',
    plans: [
      {
        name: 'Start Website',
        price: 350,
        summary: 'Profesionalna prezentacija za obrte, male tvrtke i nove brendove.',
        features: ['Do 3–4 stranice', 'Responzivni dizajn', 'Kontakt obrazac', 'Povezivanje s društvenim mrežama', 'Osnovna SEO optimizacija', 'Google Maps integracija', 'Objava web stranice'],
        serviceKey: 'website',
      },
      {
        name: 'Business Website',
        price: 650,
        recommended: true,
        summary: 'Web po mjeri koji sami uređujete i koji raste s vašim poslovanjem.',
        features: ['Do 8 stranica', 'Dizajn po mjeri', 'CMS — samostalno uređivanje sadržaja', 'Blog ili sekcija novosti', 'Napredna SEO optimizacija', 'Google Analytics i Search Console', 'Optimizacija brzine', 'Integracije', 'Edukacija za upravljanje sadržajem'],
        serviceKey: 'website',
      },
      {
        name: 'Online Store',
        price: 1200,
        from: true,
        summary: 'Web shop spreman za prodaju — od kategorija do narudžbi.',
        features: ['Profesionalni e-commerce dizajn', 'Kategorije i filteri proizvoda', 'Upravljanje proizvodima', 'Upravljanje narudžbama', 'Upravljanje zalihama', 'Popusti i akcije', 'Osnovni SEO proizvoda', 'Analitika', 'Responzivni dizajn', 'Edukacija za administraciju'],
        serviceKey: 'shop',
      },
    ],
  },

  maintenance: {
    title: 'Tehničko održavanje',
    serviceKey: 'maintenance',
    plans: [
      {
        name: 'Care',
        price: 39,
        period: 'month',
        summary: 'Sigurna i ažurna web stranica bez brige.',
        features: ['Redovita ažuriranja', 'Sigurnosne kopije', 'Sigurnosne provjere', 'Osnovni nadzor dostupnosti'],
      },
      {
        name: 'Care Plus',
        price: 79,
        period: 'month',
        recommended: true,
        summary: 'Održavanje i sitne izmjene kad vam zatrebaju.',
        features: ['Sve iz paketa Care', 'Do 2 sata manjih izmjena mjesečno'],
      },
      {
        name: 'Care Premium',
        price: 149,
        period: 'month',
        summary: 'Za web stranice koje se često mijenjaju i rastu.',
        features: ['Sve iz paketa Care Plus', 'Do 5 sati rada mjesečno', 'Prioritetna podrška'],
      },
    ],
  },

  shopManagement: {
    title: 'Upravljanje web shopom',
    serviceKey: 'shop-management',
    plans: [
      {
        name: 'Shop Basic',
        price: 99,
        period: 'month',
        summary: 'Redovito ažuriran asortiman i točne cijene.',
        features: ['Do 20 ažuriranja proizvoda mjesečno', 'Ažuriranje cijena i zaliha'],
      },
      {
        name: 'Shop Growth',
        price: 179,
        period: 'month',
        recommended: true,
        summary: 'Za shopove koji redovito uvode novosti i akcije.',
        features: ['Do 50 ažuriranja proizvoda mjesečno', 'Ažuriranje cijena i zaliha', 'Akcije i popusti', 'Uređivanje kategorija', 'Ažuriranje sadržaja'],
      },
      {
        name: 'Shop Complete',
        price: 299,
        period: 'month',
        summary: 'Kompletno vođenje web shopa umjesto vas.',
        features: ['Do 100 ažuriranja proizvoda mjesečno', 'Sve iz paketa Shop Growth', 'Kampanje', 'Mjesečni izvještaji', 'Opsežnije upravljanje shopom'],
      },
    ],
  },
}

// Cijena dodatnog rada izvan paketa (održavanje i upravljanje) — PROVJERI I PRILAGODI
export const EXTRA_HOURLY_RATE = 25

export const notes = {
  photo: 'Navedene cijene su okvirne početne cijene. Konačna ponuda ovisi o složenosti projekta, broju i vrsti proizvoda, stylingu i lokaciji fotografiranja.',
  web: 'Domena, hosting, licence, napredne integracije (npr. ERP, fiskalizacija, specifični sustavi plaćanja) i opsežan unos proizvoda nude se zasebno. Web aplikacije po mjeri izrađujemo isključivo prema individualnoj ponudi.',
  management: `Jedno ažuriranje proizvoda podrazumijeva unos novog proizvoda ili izmjenu postojećeg (naziv, opis, cijena, zaliha, fotografije). Neiskorišteni sati i ažuriranja ne prenose se u sljedeći mjesec. Rad izvan opsega paketa obračunava se ${EXTRA_HOURLY_RATE} € po satu, uz prethodni dogovor.`,
}
