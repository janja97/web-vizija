// ═══════════════════════════════════════════════════════════
// REGISTAR SLIKA — jedino mjesto gdje su definirane fotografije.
//
// Sve fotografije označene `stock: true` su PRIVREMENE ilustracije
// s Pexelsa (besplatna licenca, https://www.pexels.com/license/).
// Nisu naši radovi i stranica ih nikad ne predstavlja kao radove za klijente.
//
// KAKO ZAMIJENITI VLASTITOM FOTOGRAFIJOM:
//   1. Spremi fotografiju u public/img/foto/ (npr. parfem-pijesak.jpg, ~2000 px širine)
//   2. Zamijeni unos:
//        perfumeSand: pexels(8361540, 2/3, 'alt...')
//      s:
//        perfumeSand: local('/img/foto/parfem-pijesak.jpg', 2/3, 'alt...')
//   3. Gotovo — sve stranice koje koriste tu sliku automatski se ažuriraju.
// ═══════════════════════════════════════════════════════════

/** Privremena fotografija s Pexels CDN-a (responsive veličine se generiraju automatski). */
function pexels(id, ratio, alt) {
  return { provider: 'pexels', id, ratio, alt, stock: true }
}

/** Vlastita fotografija iz /public. `srcset` je opcionalan: { 800: '/img/x-800.jpg', 1600: '/img/x.jpg' } */
function local(src, ratio, alt, srcset) {
  return { provider: 'local', src, ratio, alt, srcset, stock: false }
}

export const images = {
  // ── Fotografija proizvoda ───────────────────────────────
  perfumeSand:      pexels(8361540, 2 / 3, 'Staklena bočica parfema sa srebrnim čepom u pijesku, minimalistička produktna fotografija'),
  perfumeGlass:     pexels(36955843, 2 / 3, 'Prozirna bočica parfema na svijetloj pozadini s mekim sjenama'),
  perfumeDark:      pexels(30970927, 2 / 3, 'Tamna bočica parfema s prirodnom igrom svjetla i sjene'),
  serumAmber:       pexels(7797734, 3 / 2, 'Jantarna bočica seruma s kapaljkom na toploj bež podlozi sa suhim cvijećem'),
  serumBottles:     pexels(34939703, 2 / 3, 'Serum i krema u minimalističkoj kompoziciji na drvenoj površini'),
  skincareFlatlay:  pexels(34939732, 3 / 2, 'Kozmetički proizvodi za njegu kože poslagani na bijeloj podlozi'),
  cosmeticsWhite:   pexels(5240623, 3 / 2, 'Minimalistička fotografija kozmetike na bijeloj pozadini'),
  goldPendant:      pexels(4595723, 3 / 2, 'Zlatni privjesak na lančiću na reflektirajućoj površini'),
  diamondRings:     pexels(6098251, 2 / 3, 'Prstenje s dijamantima izloženo na stalcima za nakit'),
  watchSteel:       pexels(190819, 3 / 2, 'Kronograf sa srebrnom metalnom narukvicom na drvenoj podlozi'),
  studioDriftwood:  pexels(29538704, 3 / 2, 'Studijska postava za fotografiranje parfema s naplavljenim drvom na bež pozadini'),

  // ── Fotografija hrane ───────────────────────────────────
  fineDiningPour:   pexels(37400027, 4 / 5, 'Fine dining jelo s ribom i mikrobiljem, umak se prelijeva za posluživanje'),
  fineDiningPlates: pexels(38431749, 2 / 3, 'Gurmansko jelo na složenim tanjurima u restoranu'),
  croissants:       pexels(30403209, 2 / 3, 'Svježe pečeni kroasani izbliza u pekarskoj vitrini'),
  bakeryTable:      pexels(2245293, 4 / 3, 'Asortiman peciva i kroasana na stolu pekare'),
  croissantTray:    pexels(5964501, 3 / 2, 'Pekar drži pladanj svježe pečenih kroasana'),
  pastryCase:       pexels(29380140, 2 / 3, 'Kolači i peciva u vitrini slastičarnice'),
  latteWood:        pexels(17075308, 3 / 4, 'Šalica lattea na drvenom stolu u kafiću'),
  espressoCafe:     pexels(2101150, 3 / 2, 'Šalica kave na drvenom šanku kafića'),
  latteArt:         pexels(10633964, 3 / 4, 'Kava s latte artom posluženo uz cvijeće i desert'),

  // ── Studio i web ────────────────────────────────────────
  softbox:          pexels(29877910, 3 / 4, 'Studijska rasvjeta sa softboxom na bijeloj pozadini'),
  photographerStudio: pexels(17094508, 3 / 2, 'Fotograf podešava kameru i studijsko svjetlo'),
  laptopDesk:       pexels(8472388, 3 / 2, 'Laptop na drvenom radnom stolu uz svijetli zid'),
  laptopWhite:      pexels(8534180, 2 / 3, 'Laptop na bijelom stolu u minimalističkom radnom prostoru'),
}
