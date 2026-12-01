// ═══════════════════════════════════════════════════════════
// PRIMJERI QR CJENIKA (izmišljeni lokali) — jedini izvor podataka za:
//   • stranicu /qr-cjenici (prikaz u okvirima mobitela)
//   • supabase/demo-menus.sql (npm run demo-menus) → živi cjenici na /meni/primjer-…
// Nakon izmjene ovdje: `npm run demo-menus` pa pokrenite supabase/demo-menus.sql u Supabaseu.
// ═══════════════════════════════════════════════════════════

const px = (id, w = 1600) => ({ url: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}` })

let n = 0
const id = () => `d${++n}`
const it = (name, price, extra = {}) => ({ id: id(), name, price, description: '', size: '', image: null, available: true, ...extra })
const cat = (name, items, description = '') => ({ id: id(), name, description, items })
const DEMO_NOTE = 'Primjer QR cjenika — izradio Web Vizija. Lokal i cijene su izmišljeni.'

export const demoMenus = [
  {
    slug: 'primjer-kafic',
    name: 'Primjer — Kafić Kamen',
    theme: 'modern',
    label: 'Kafić',
    content: {
      title: 'Kafić Kamen', subtitle: 'Kava · doručak · slastice', currency: 'KM', note: DEMO_NOTE,
      logo: null, cover: px(17075308),
      categories: [
        cat('Kava', [
          it('Espresso', 2, { image: px(2101150, 400) }), it('Macchiato', 2.2), it('Produženi', 2.2), it('Dupli espresso', 3),
          it('Cappuccino', 3, { description: 'Espresso, toplo mlijeko i baršunasta pjena', image: px(10633964, 400) }),
          it('Caffe latte', 3.5, { size: '0,3 l' }), it('Flat white', 4, { description: 'Dupli ristretto i mlijeko' }),
          it('Kava s biljnim mlijekom', 3.8, { description: 'Zobeno, bademovo ili sojino' }),
          it('Ledena kava', 4.5, { description: 'S vanilijom i šlagom' }),
        ], 'Specialty kava, pržena u Hercegovini.'),
        cat('Čaj i topla čokolada', [
          it('Čaj (izbor)', 2.5, { description: 'Zeleni, crni, kamilica, voćni' }), it('Čaj od đumbira i limuna', 3.5),
          it('Topla čokolada', 4), it('Bijela topla čokolada', 4.5), it('Kuhano vino', 5, { size: '0,2 l', available: false }),
        ]),
        cat('Doručak', [
          it('Kroasan s maslacem', 3, { image: px(30403209, 400) }), it('Tost šunka i sir', 5.5), it('Jaja na oko sa slaninom', 8, { description: 'Uz domaći kruh' }),
          it('Omlet sa sirom i povrćem', 8.5), it('Avokado tost', 9, { description: 'Kiselo tijesto, avokado, jaje, chili' }),
          it('Granola s jogurtom', 7, { description: 'Sezonsko voće i med' }),
        ], 'Svaki dan do 12 sati.'),
        cat('Sendviči', [
          it('Sendvič s piletinom', 8, { description: 'Pečena piletina, rukola, pesto' }), it('Sendvič s pršutom', 9, { description: 'Hercegovački pršut, sir, rajčica' }),
          it('Vegetarijanski sendvič', 7.5, { description: 'Grilano povrće, humus' }), it('Panini s tunom', 8),
        ]),
        cat('Slatko', [
          it('Brownie', 4), it('Cheesecake', 5), it('Palačinke s nutellom', 5.5), it('Kolač dana', 4.5, { description: 'Pitajte osoblje' }),
        ]),
        cat('Bezalkoholna pića', [
          it('Cijeđena naranča', 5, { size: '0,25 l' }), it('Domaća limunada', 4, { size: '0,3 l' }), it('Ledeni čaj', 4, { size: '0,3 l' }),
          it('Coca-Cola', 3.5, { size: '0,25 l' }), it('Sok od jabuke', 3.5, { size: '0,2 l' }), it('Kisela voda', 2.5, { size: '0,25 l' }), it('Negazirana voda', 2.5, { size: '0,5 l' }),
        ]),
        cat('Pivo i vino', [
          it('Točeno pivo', 4, { size: '0,3 l' }), it('Craft pivo', 6, { size: '0,33 l' }), it('Žilavka', 5, { size: '0,1 l' }), it('Aperol Spritz', 9),
        ]),
      ],
      info: { hours: 'Pon–Sub 07–23 · Ned 08–22', address: 'Primjer ulica 1, Mostar', phone: '', wifi_name: 'Kamen_Guest', wifi_password: 'kava2026', instagram: '' },
    },
  },
  {
    slug: 'primjer-bar',
    name: 'Primjer — Bar Ponoć',
    theme: 'dark-bar',
    label: 'Koktel bar',
    content: {
      title: 'Bar Ponoć', subtitle: 'Cocktail & lounge', currency: 'KM', note: DEMO_NOTE,
      logo: null, cover: null,
      categories: [
        cat('Signature kokteli', [
          it('Ponoć', 14, { description: 'Tamni rum, kava, vanilija, naranča' }), it('Hercegovački sour', 13, { description: 'Rakija od dunje, limun, med, bjelanjak' }),
          it('Žilavka spritz', 11, { description: 'Bijelo vino, bazga, soda' }), it('Neretva', 13, { description: 'Gin, krastavac, limeta, tonik od bazge' }),
          it('Smokva old fashioned', 15, { description: 'Bourbon, sirup od smokve, gorčica' }),
        ], 'Recepti našeg barmena.'),
        cat('Klasici', [
          it('Aperol Spritz', 10), it('Hugo', 9), it('Mojito', 11), it('Negroni', 12), it('Espresso Martini', 12),
          it('Moscow Mule', 11), it('Margarita', 12), it('Pina Colada', 12),
        ]),
        cat('Pivo', [
          it('Točeno pivo', 4, { size: '0,3 l' }), it('Točeno pivo', 5, { size: '0,5 l' }), it('Craft IPA', 7, { size: '0,33 l' }),
          it('Pšenično pivo', 6, { size: '0,5 l' }), it('Tamno pivo', 6, { size: '0,33 l' }), it('Bezalkoholno pivo', 4, { size: '0,33 l' }),
        ]),
        cat('Vino', [
          it('Žilavka', 5, { size: '0,1 l', description: 'Bijelo, Hercegovina' }), it('Blatina', 5, { size: '0,1 l', description: 'Crno, Hercegovina' }),
          it('Rosé', 5, { size: '0,1 l' }), it('Prosecco', 6, { size: '0,1 l' }), it('Vranac', 6, { size: '0,1 l' }), it('Boca vina (izbor)', 45, { size: '0,75 l', description: 'Pitajte za vinsku kartu' }),
        ]),
        cat('Žestoka pića', [
          it('Gin tonic', 10, { description: 'Uz premium tonic' }), it('Whisky', 7, { size: '0,03 l' }), it('Premium whisky', 12, { size: '0,03 l' }),
          it('Rum', 6, { size: '0,03 l' }), it('Vodka', 5, { size: '0,03 l' }), it('Tequila', 6, { size: '0,03 l' }), it('Rakija (izbor)', 4, { size: '0,03 l' }),
        ]),
        cat('Bezalkoholno', [
          it('Virgin Mojito', 7), it('Domaća limunada', 5, { size: '0,3 l' }), it('Coca-Cola', 4, { size: '0,25 l' }), it('Red Bull', 6, { size: '0,25 l' }), it('Voda', 3, { size: '0,5 l' }),
        ]),
        cat('Uz piće', [
          it('Kikiriki', 3), it('Masline', 5), it('Plata sira i pršuta', 18, { description: 'Za 2 osobe', available: false }),
        ]),
      ],
      info: { hours: 'Svaki dan 18–02', address: 'Primjer ulica 2, Mostar', phone: '', wifi_name: '', wifi_password: '', instagram: '' },
    },
  },
  {
    slug: 'primjer-slasticarnica',
    name: 'Primjer — Slastičarnica Mrvica',
    theme: 'pastel',
    label: 'Slastičarnica i pekara',
    content: {
      title: 'Mrvica', subtitle: 'Slastičarnica & pekara', currency: 'KM', note: DEMO_NOTE,
      logo: null, cover: px(29380140),
      categories: [
        cat('Peciva', [
          it('Kroasan', 2.5, { image: px(30403209, 500) }), it('Kroasan s čokoladom', 3, { image: px(5964501, 500) }),
          it('Pecivo sa sirom', 2.5, { image: px(2245293, 500) }), it('Pain au chocolat', 3), it('Kroasan s pistacijom', 4), it('Burek (komad)', 3.5),
        ], 'Svježe ispečeno svako jutro.'),
        cat('Kolači', [
          it('Cheesecake', 5, { description: 'S umakom od šumskog voća' }), it('Tiramisu', 5.5), it('Čokoladna torta', 5.5, { description: 'Belgijska čokolada' }),
          it('Baklava', 4), it('Tufahija', 4, { description: 'Tradicionalno, s orasima i šlagom' }), it('Makaron (komad)', 2),
          it('Ekler', 3.5), it('Voćni tart', 5),
        ]),
        cat('Torte po narudžbi', [
          it('Rođendanska torta', 60, { description: 'Za 12 osoba, natpis po želji' }), it('Čokoladna torta', 55, { description: 'Za 10 osoba' }),
          it('Torta s voćem', 55, { description: 'Za 10 osoba' }),
        ], 'Naručite najmanje 3 dana ranije.'),
        cat('Sladoled', [
          it('Kuglica sladoleda', 2), it('Kup sladoleda', 7, { description: 'Tri kuglice, šlag, preljev po izboru' }),
          it('Sladoled za ponijeti', 12, { size: '0,5 l' }), it('Milkshake', 6, { size: '0,4 l', available: false }),
        ], 'Domaći sladoled, od svibnja do rujna.'),
        cat('Napitci', [
          it('Espresso', 2, { image: px(2101150, 500) }), it('Cappuccino', 3, { image: px(10633964, 500) }), it('Latte', 3.5),
          it('Topla čokolada', 4), it('Čaj', 2.5), it('Domaća limunada', 4, { size: '0,3 l' }),
        ]),
      ],
      info: { hours: 'Pon–Ned 07–22', address: 'Primjer ulica 3, Mostar', phone: '', wifi_name: 'Mrvica', wifi_password: 'slatko123', instagram: '' },
    },
  },
  {
    slug: 'primjer-konoba',
    name: 'Primjer — Konoba Maslina',
    theme: 'mediteran',
    label: 'Konoba / restoran',
    content: {
      title: 'Konoba Maslina', subtitle: 'Dalmatinska kuhinja', currency: '€', note: DEMO_NOTE,
      logo: null, cover: px(38431749),
      categories: [
        cat('Predjela', [
          it('Dalmatinski pršut i sir', 16, { description: 'Paški sir, masline, domaći kruh' }), it('Carpaccio od hobotnice', 14),
          it('Salata od hobotnice', 15), it('Marinirani inćuni', 9), it('Bruschette s rajčicom', 7),
        ]),
        cat('Juhe', [it('Riblja juha', 8), it('Goveđa juha', 6)]),
        cat('Tjestenine i rižoti', [
          it('Crni rižot', 18, { description: 'Sipa, crnilo, parmezan' }), it('Rižot s plodovima mora', 19),
          it('Tjestenina sa škampima', 21, { description: 'Buzara umak' }), it('Domaći njoki s tartufima', 20),
        ]),
        cat('Riba i plodovi mora', [
          it('Riba dana', 6, { size: '100 g', description: 'Pitajte konobara', image: px(37400027, 400) }), it('Lignje na žaru', 19, { description: 'S blitvom i krumpirom' }),
          it('Škampi na buzaru', 26), it('Brodet s palentom', 22), it('Riblja plata za 2', 58, { description: 'Riba, lignje, škampi, prilog' }),
        ]),
        cat('Meso', [
          it('Pašticada s njokima', 22, { description: 'Tradicionalno, 24 sata u marinadi' }), it('Biftek na žaru', 32),
          it('Janjetina s ražnja', 26, { size: '300 g' }), it('Peka (za 2 osobe)', 48, { description: 'Teletina ili hobotnica — naručiti dan ranije', available: false }),
        ]),
        cat('Prilozi', [it('Blitva s krumpirom', 5), it('Pommes frites', 4), it('Sezonska salata', 5), it('Domaći kruh', 3)]),
        cat('Deserti', [it('Rožata', 7), it('Fritule', 6, { description: 'S medom i narančinom korom' }), it('Torta od rogača', 7), it('Sladoled (kuglica)', 2.5)]),
        cat('Vina', [
          it('Plavac mali', 6, { size: '0,1 l' }), it('Pošip', 5, { size: '0,1 l' }), it('Malvazija', 5, { size: '0,1 l' }),
          it('Domaće vino', 18, { size: '1 l' }), it('Boca Plavac mali', 38, { size: '0,75 l' }), it('Prošek', 6, { size: '0,1 l' }),
        ]),
        cat('Pića', [it('Mineralna voda', 4, { size: '0,75 l' }), it('Sok (izbor)', 3.5, { size: '0,2 l' }), it('Pivo', 4.5, { size: '0,5 l' }), it('Espresso', 2)]),
      ],
      info: { hours: 'Svaki dan 12–23', address: 'Primjer ulica 4, Split', phone: '', wifi_name: '', wifi_password: '', instagram: '' },
    },
  },
]

export const demoMenuBySlug = (slug) => demoMenus.find((m) => m.slug === slug)
