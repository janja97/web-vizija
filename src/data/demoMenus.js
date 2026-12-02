// ═══════════════════════════════════════════════════════════
// PRIMJERI QR CJENIKA (izmišljeni lokali) — jedini izvor podataka za:
//   • stranicu /qr-cjenici (prikaz u okvirima mobitela)
//   • supabase/demo-menus.sql (npm run demo-menus) → živi cjenici na /meni/primjer-…
// Nakon izmjene ovdje: `npm run demo-menus` pa pokrenite supabase/demo-menus.sql u Supabaseu.
//
// Artikli i cijene (KM) usklađeni su s tipičnim mostarskim cjenicima (prosinac 2026.),
// ali lokali su izmišljeni — namjerno bez imena stvarnih objekata.
// ═══════════════════════════════════════════════════════════

const px = (id, w = 1600) => ({ url: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}` })

let n = 0
const id = () => `d${++n}`
const it = (name, price, extra = {}) => ({ id: id(), name, price, description: '', size: '', image: null, available: true, ...extra })
const cat = (name, items, description = '') => ({ id: id(), name, description, items })
const DEMO_NOTE = 'Primjer QR cjenika — izradio Web Vizija. Lokal je izmišljen, cijene su okvirne.'

export const demoMenus = [
  // ── BRUNCH BAR · dizajn Brunch ───────────────────────────
  {
    slug: 'primjer-brunch',
    name: 'Primjer — Zora Brunch & Coffee',
    theme: 'brunch',
    label: 'Brunch bar',
    content: {
      title: 'Zora', subtitle: 'Brunch & specialty coffee', currency: 'KM', note: DEMO_NOTE,
      logo: null, cover: px(3838633),
      categories: [
        cat('Brunch', [
          it('Eggs Benedict', 14, { description: 'Poširana jaja, šunka, hollandaise, brioš', image: px(2297961, 400), tags: ['Hit'] }),
          it('Benedict sa slaninom', 15, { description: 'Hrskava slanina, poširana jaja, hollandaise', image: px(36976093, 400) }),
          it('Shakshuka', 13, { description: 'Jaja u umaku od rajčice i paprike, feta, kruh od kiselog tijesta', image: px(6275165, 400), tags: ['Vegetarijansko'] }),
          it('Avokado tost', 12, { description: 'Kiselo tijesto, avokado, poširano jaje, chili', image: px(4062617, 400), tags: ['Vegetarijansko'] }),
          it('Palačinke s javorovim sirupom', 11, { description: 'Američke palačinke, maslac, javorov sirup', image: px(5317627, 400) }),
          it('Palačinke s bobicama', 12, { description: 'Mascarpone, šumsko voće, med', image: px(15128149, 400), tags: ['Novo'] }),
          it('French toast', 11, { description: 'Brioš, cimet, karamelizirana banana' }),
          it('Omlet po želji', 10, { description: 'Tri jaja, izbor: sir, šunka, povrće, gljive' }),
          it('Brunch daska za dvoje', 32, { description: 'Jaja, pršut, sirevi, avokado, kroasani, voće, dva soka', image: px(38498195, 400), tags: ['Za dvoje'] }),
        ], 'Svaki dan do 15 sati.'),
        cat('Bowlovi', [
          it('Açaí bowl', 12, { description: 'Açaí, banana, granola, svježe voće, kokos', image: px(6637835, 400), tags: ['Vegan'] }),
          it('Granola bowl', 10, { description: 'Domaća granola, grčki jogurt, med, bobice', image: px(12273052, 400) }),
          it('Chia puding', 8, { description: 'Kokosovo mlijeko, mango, pistacija', tags: ['Vegan'] }),
        ]),
        cat('Sendviči i peciva', [
          it('Sendvič s piletinom', 11, { description: 'Pečena piletina, rukola, pesto, ciabatta', image: px(5446516, 400) }),
          it('Club sendvič', 12, { description: 'Piletina, slanina, jaje, salata, pomfrit' }),
          it('Bagel s lososom', 14, { description: 'Dimljeni losos, krem sir, kapari, crveni luk' }),
          it('Kroasan s pršutom i sirom', 9),
          it('Kroasan', 3, { image: px(30403209, 400) }),
        ]),
        cat('Slatko', [
          it('Cheesecake', 6, { description: 'S umakom od šumskog voća', image: px(1126359, 400) }),
          it('Banana bread', 5, { description: 'S maslacem od kikirikija' }), it('Cinnamon roll', 5, { tags: ['Hit'] }), it('Kolač dana', 5, { description: 'Pitajte osoblje' }),
        ]),
        cat('Specialty kava', [
          it('Espresso', 2.5, { image: px(2101150, 400) }), it('Cortado', 3.5), it('Cappuccino', 3.5, { image: px(10633964, 400) }),
          it('Flat white', 4.5, { tags: ['Hit'] }), it('Caffe latte', 4.5), it('V60 filter kava', 5, { description: 'Etiopija ili Kolumbija — pitajte baristu', tags: ['Novo'] }),
          it('Cold brew', 5.5), it('Ledena kava', 5.5, { description: 'S vanilijom i šlagom', image: px(214333, 400) }),
          it('Bosanska kafa', 3, { description: 'Uz lokum', image: px(29056089, 400) }), it('Biljno mlijeko', 0.5, { description: 'Zobeno, bademovo ili kokosovo' }),
        ], 'Kava pržena u maloj pržionici.'),
        cat('Matcha, chai i čaj', [
          it('Matcha latte', 6, { description: 'Topla ili ledena', image: px(32599371, 400), tags: ['Hit'] }),
          it('Chai latte', 5.5), it('Topla čokolada', 5), it('Čaj (izbor)', 3.5),
        ]),
        cat('Sokovi i smoothie', [
          it('Cijeđena naranča', 6, { size: '0,25 l' }), it('Domaća limunada', 5, { size: '0,3 l', image: px(4134388, 400) }),
          it('Zeleni smoothie', 7, { description: 'Špinat, jabuka, banana, đumbir', tags: ['Vegan'] }), it('Smoothie od bobica', 7, { description: 'Šumsko voće, banana, jogurt' }),
          it('Kombucha', 6, { size: '0,33 l' }),
        ]),
        cat('Brunch pića', [
          it('Mimosa', 9, { description: 'Prosecco i cijeđena naranča', tags: ['Hit'] }), it('Aperol Spritz', 10), it('Prosecco', 7, { size: '0,1 l' }), it('Žilavka', 6, { size: '0,1 l' }),
        ]),
      ],
      info: { hours: 'Svaki dan 08–17 · brunch do 15h', address: 'Primjer ulica 1, Mostar', phone: '', wifi_name: 'Zora_Brunch', wifi_password: 'jutro2026', instagram: '' },
    },
  },

  // ── RESTORAN · dizajn Elegantni ──────────────────────────
  {
    slug: 'primjer-restoran',
    name: 'Primjer — Restoran Ognjište',
    theme: 'elegant',
    label: 'Restoran',
    content: {
      title: 'Ognjište', subtitle: 'Hercegovačka kuhinja', currency: 'KM', note: DEMO_NOTE,
      logo: null, cover: px(8963375),
      categories: [
        cat('Hladna predjela', [
          it('Hercegovački pršut', 15, { size: '150 g' }), it('Domaći sir iz mijeha', 10, { size: '150 g' }),
          it('Plata pršuta i sira', 25, { description: 'Pršut, sir iz mijeha, masline, kajmak, domaći kruh', size: 'za 2 osobe', image: px(4873697, 400) }),
          it('Kajmak', 5), it('Ajvar', 4),
        ]),
        cat('Čorbe', [
          it('Begova čorba', 6, { description: 'Piletina, bamija, povrće', image: px(10338451, 400) }), it('Teleća čorba', 6, { image: px(3559899, 400) }), it('Juha dana', 4.5),
        ]),
        cat('Tradicionalna jela', [
          it('Ćevapi (5 kom)', 7, { description: 'U somunu, s lukom i kajmakom po želji' }), it('Ćevapi (10 kom)', 13, { description: 'U somunu, s lukom i kajmakom po želji', image: px(7462776, 400) }),
          it('Pljeskavica', 10, { description: 'Punjena kajmakom +2 KM' }), it('Sogan dolma', 13, { description: 'Luk punjen mljevenim mesom i rižom', image: px(23359719, 400) }),
          it('Japrak', 13, { description: 'Listovi blitve punjeni mesom i rižom', image: px(8197788, 400) }), it('Mostarski sahan', 19, { description: 'Japrak, dolma, krumpir i janjetina' }),
          it('Teletina ispod sača', 25, { size: '400 g', description: 'Naručiti dan ranije', available: false }), it('Janjetina s ražnja', 24, { size: '300 g' }),
        ]),
        cat('S roštilja', [
          it('Miješano meso', 22, { description: 'Ćevapi, pljeskavica, kobasica, piletina, prilog' }), it('Pileći file na žaru', 14),
          it('Ramstek na žaru', 26), it('Miješano meso za 2 osobe', 42, { description: 'S pomfritom i salatom' }),
        ]),
        cat('Riba', [
          it('Pastrmka na žaru', 22, { size: '250 g', description: 'Blitva i krumpir', image: px(19615775, 400) }), it('Orada na žaru', 26, { image: px(19239119, 400) }), it('Lignje na žaru', 22),
        ], 'Svježa riba iz Neretve i s jadranske obale.'),
        cat('Salate i prilozi', [
          it('Šopska salata', 6), it('Sezonska salata', 5), it('Pomfrit', 4), it('Pečeni krumpir', 4.5), it('Somun', 1.5),
        ]),
        cat('Deserti', [
          it('Tufahija', 5, { description: 'Jabuka punjena orasima, sa šlagom' }), it('Baklava', 4, { image: px(20183046, 400) }), it('Hurmašice', 4), it('Palačinke', 5),
        ]),
        cat('Pića', [
          it('Kisela voda', 3, { size: '0,25 l' }), it('Sok (izbor)', 3, { size: '0,2 l' }), it('Domaća limunada', 4, { size: '0,3 l' }),
          it('Pivo', 4.5, { size: '0,5 l' }), it('Žilavka', 5, { size: '0,1 l' }), it('Blatina', 5, { size: '0,1 l' }),
          it('Boca vina (izbor)', 40, { size: '0,75 l', description: 'Pitajte za vinsku kartu' }), it('Bosanska kafa', 2.5),
        ]),
      ],
      info: { hours: 'Svaki dan 10–23', address: 'Primjer ulica 5, Mostar', phone: '', wifi_name: 'Ognjiste_Gost', wifi_password: 'dobartek', instagram: '' },
    },
  },

  // ── SLASTIČARNICA · dizajn Pastelni ──────────────────────
  {
    slug: 'primjer-slasticarnica',
    name: 'Primjer — Slastičarnica Mrvica',
    theme: 'pastel',
    label: 'Slastičarnica',
    content: {
      title: 'Mrvica', subtitle: 'Slastičarnica & pekara', currency: 'KM', note: DEMO_NOTE,
      logo: null, cover: px(29380140),
      categories: [
        cat('Kolači', [
          it('Cheesecake', 3.5, { description: 'S umakom od šumskog voća' }), it('Tiramisu', 4), it('Smokvara', 3.5, { description: 'Hercegovačke suhe smokve i orasi' }),
          it('Čokoladna torta (komad)', 4, { description: 'Belgijska čokolada' }), it('Havana (komad)', 4), it('Torta od oraha (komad)', 3.5),
          it('Baklava', 3), it('Tufahija', 4, { description: 'Tradicionalno, s orasima i šlagom' }), it('Ekler', 3), it('Makaron (komad)', 2),
        ]),
        cat('Cijele torte', [
          it('Torta Havana', 30, { description: 'Za 10–12 osoba' }), it('Torta od oraha', 25, { description: 'Za 10–12 osoba' }),
          it('Čokoladna torta', 30, { description: 'Za 10–12 osoba' }), it('Rođendanska torta po želji', 45, { description: 'Natpis i ukras po dogovoru' }),
        ], 'Naručite najmanje 2 dana ranije.'),
        cat('Peciva', [
          it('Kroasan', 2, { image: px(30403209, 500) }), it('Kroasan s čokoladom', 2.5, { image: px(5964501, 500) }),
          it('Pecivo sa sirom', 2, { image: px(2245293, 500) }), it('Kroasan s pistacijom', 3.5), it('Pain au chocolat', 2.5), it('Burek (komad)', 3),
        ], 'Svježe ispečeno svako jutro.'),
        cat('Sladoled', [
          it('Kuglica sladoleda', 1.5, { description: 'Vanilija, čokolada, pistacija, jagoda, limun…' }), it('Kup sladoleda', 6, { description: 'Tri kuglice, šlag, preljev po izboru' }),
          it('Sladoled za ponijeti', 10, { size: '0,5 l' }), it('Milkshake', 5, { size: '0,4 l', available: false }),
        ], 'Domaći sladoled, od svibnja do rujna.'),
        cat('Palačinke i vafli', [
          it('Palačinke s nutellom', 4.5), it('Palačinke s orasima i medom', 5), it('Vafl s voćem', 6), it('Vafl s nutellom i bananom', 6),
        ]),
        cat('Napitci', [
          it('Espresso', 2, { image: px(2101150, 500) }), it('Cappuccino', 2.5, { image: px(10633964, 500) }), it('Latte', 3),
          it('Topla čokolada', 3.5), it('Čaj', 2), it('Domaća limunada', 3.5, { size: '0,3 l' }), it('Cijeđena naranča', 4.5, { size: '0,25 l' }),
        ]),
      ],
      info: { hours: 'Pon–Ned 07–22', address: 'Primjer ulica 3, Mostar', phone: '', wifi_name: 'Mrvica', wifi_password: 'slatko123', instagram: '' },
    },
  },

  // ── BAR · dizajn Tamni bar ───────────────────────────────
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
          it('Ponoć', 12, { description: 'Tamni rum, kava, vanilija, naranča' }), it('Hercegovački sour', 11, { description: 'Rakija od dunje, limun, med, bjelanjak' }),
          it('Žilavka spritz', 9, { description: 'Bijelo vino, bazga, soda' }), it('Neretva', 11, { description: 'Gin, krastavac, limeta, tonik od bazge' }),
          it('Smokva old fashioned', 13, { description: 'Bourbon, sirup od smokve, gorčica' }),
        ], 'Recepti našeg barmena.'),
        cat('Klasici', [
          it('Aperol Spritz', 8), it('Hugo', 8), it('Mojito', 10), it('Negroni', 10), it('Espresso Martini', 11),
          it('Moscow Mule', 10), it('Margarita', 10), it('Pina Colada', 10), it('Cuba Libre', 8), it('Long Island Iced Tea', 12),
        ]),
        cat('Pivo', [
          it('Točeno pivo', 3.5, { size: '0,3 l' }), it('Točeno pivo', 4.5, { size: '0,5 l' }), it('Craft IPA', 6, { size: '0,33 l' }),
          it('Pšenično pivo', 5.5, { size: '0,5 l' }), it('Tamno pivo', 5, { size: '0,33 l' }), it('Bezalkoholno pivo', 3.5, { size: '0,33 l' }),
        ]),
        cat('Vino', [
          it('Žilavka', 4, { size: '0,1 l', description: 'Bijelo, Hercegovina' }), it('Blatina', 4, { size: '0,1 l', description: 'Crno, Hercegovina' }),
          it('Rosé', 4.5, { size: '0,1 l' }), it('Prosecco', 5, { size: '0,1 l' }), it('Vranac', 5, { size: '0,1 l' }),
          it('Boca vina (izbor)', 35, { size: '0,75 l', description: 'Pitajte za vinsku kartu' }),
        ]),
        cat('Žestoka pića', [
          it('Gin tonic', 8, { description: 'Uz premium tonic' }), it('Whisky', 5, { size: '0,03 l' }), it('Premium whisky', 10, { size: '0,03 l' }),
          it('Rum', 5, { size: '0,03 l' }), it('Vodka', 4, { size: '0,03 l' }), it('Tequila', 5, { size: '0,03 l' }), it('Jägermeister', 4, { size: '0,03 l' }),
          it('Rakija (izbor)', 3, { size: '0,03 l', description: 'Loza, travarica, dunja' }),
        ]),
        cat('Bezalkoholno', [
          it('Virgin Mojito', 6), it('Domaća limunada', 4, { size: '0,3 l' }), it('Coca-Cola', 3.5, { size: '0,25 l' }), it('Red Bull', 5, { size: '0,25 l' }), it('Voda', 2.5, { size: '0,5 l' }),
        ]),
        cat('Uz piće', [
          it('Kikiriki', 2), it('Masline', 4), it('Čips', 3), it('Plata sira i pršuta', 18, { description: 'Za 2 osobe', available: false }),
        ]),
      ],
      info: { hours: 'Svaki dan 18–02', address: 'Primjer ulica 2, Mostar', phone: '', wifi_name: '', wifi_password: '', instagram: '' },
    },
  },

  // ── KONOBA (Hrvatska, €) · dizajn Mediteran ───────────────
  {
    slug: 'primjer-konoba',
    name: 'Primjer — Konoba Maslina',
    theme: 'mediteran',
    label: 'Konoba (€)',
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

  // ── DALMATINSKA KONOBA (€) · dizajn Konoba ──────────────
  {
    slug: 'primjer-dalmatinska-konoba',
    name: 'Primjer — Konoba Škoj',
    theme: 'konoba',
    label: 'Dalmatinska konoba',
    content: {
      title: 'Konoba Škoj', subtitle: 'Dalmacija', currency: '€', note: DEMO_NOTE,
      logo: null, cover: px(5690802),
      categories: [
        cat('Hladna predjela', [
          it('Dalmatinski pršut i paški sir', 18, { description: 'Masline, domaći kruh', image: px(4873697, 400) }),
          it('Slane srdele', 9, { description: 'S kapulom i maslinovim uljem' }),
          it('Salata od hobotnice', 16, { description: 'Krumpir, kapula, kapari, peršin' }),
          it('Carpaccio od tune', 15), it('Masline i domaći kruh', 5),
        ]),
        cat('Topla predjela', [
          it('Dagnje na buzaru', 15, { description: 'Bijelo vino, češnjak, peršin, krušne mrvice', image: px(4445243, 400), tags: ['Preporuka kuhara'] }),
          it('Kućice na buzaru', 17, { image: px(12173358, 400) }),
          it('Škampi na buzaru', 28, { description: 'Crvena buzara s pomidorom' }),
          it('Pržene lignje', 16, { description: 'S tartar umakom' }),
          it('Rižot od sipe', 18, { description: 'Crni rižot sa crnilom' }),
        ]),
        cat('Riba', [
          it('Gregada', 24, { description: 'Bijela riba, krumpir, maslinovo ulje, bijelo vino — hvarski recept', tags: ['Preporuka kuhara'] }),
          it('Brodet s palentom', 23, { description: 'Miješana riba u gustom umaku od pomidora' }),
          it('Orada s gradela', 22, { description: 'Blitva s krumpirom', image: px(19239119, 400) }),
          it('Brancin s gradela', 23, { description: 'Blitva s krumpirom', image: px(19615775, 400) }),
          it('Riba prve kategorije', 65, { size: 'kg', description: 'Zubatac, kirnja, škarpina — pitajte za ulov dana' }),
        ], 'Riba iz jutarnjeg ulova lokalnih ribara.'),
        cat('Meso i ispod peke', [
          it('Pašticada s domaćim njokima', 22, { description: 'Govedina marinirana 24 sata u vinu i prošeku', tags: ['Preporuka kuhara'] }),
          it('Janjetina ispod peke', 60, { size: 'za 2 osobe', description: 'Naručiti dan ranije', available: false }),
          it('Teletina ispod peke', 58, { size: 'za 2 osobe', description: 'Naručiti dan ranije' }),
          it('Hobotnica ispod peke', 62, { size: 'za 2 osobe', description: 'Naručiti dan ranije' }),
          it('Ćevapi s ajvarom', 14),
        ]),
        cat('Iz krušne peći', [
          it('Soparnik', 8, { description: 'Poljički, s blitvom i kapulom' }), it('Viška pogača', 9, { description: 'Slana srdela, pomidor, kapula' }),
        ]),
        cat('Prilozi', [
          it('Blitva s krumpirom', 5), it('Pomfrit', 4), it('Sezonska salata', 5), it('Domaći kruh', 2),
        ]),
        cat('Deserti', [
          it('Rožata', 7, { description: 'Dubrovačka krema s karamelom' }), it('Kroštule', 5), it('Fritule', 6, { description: 'S medom i narančinom korom' }),
          it('Paprenjaci', 4), it('Torta od rogača', 7),
        ]),
        cat('Vina', [
          it('Plavac mali', 6, { size: '0,1 l' }), it('Babić', 6, { size: '0,1 l' }), it('Pošip', 5, { size: '0,1 l' }),
          it('Bogdanjuša', 5, { size: '0,1 l' }), it('Vugava', 6, { size: '0,1 l' }), it('Domaće vino', 18, { size: '1 l' }), it('Prošek', 6, { size: '0,1 l' }),
        ], 'Vina s dalmatinskih otoka i Pelješca.'),
        cat('Rakije', [
          it('Travarica', 4, { size: '0,03 l' }), it('Rogačica', 4, { size: '0,03 l' }), it('Šljivovica', 4, { size: '0,03 l' }), it('Orahovica', 4, { size: '0,03 l' }),
        ]),
        cat('Bezalkoholna pića', [
          it('Mineralna voda', 4, { size: '0,75 l' }), it('Sok (izbor)', 3.5, { size: '0,2 l' }), it('Domaća limunada', 4, { size: '0,3 l' }), it('Pivo', 4.5, { size: '0,5 l' }),
        ]),
      ],
      info: { hours: 'Svaki dan 12–24', address: 'Primjer ulica 6, Dalmacija', phone: '', wifi_name: 'Konoba_Skoj', wifi_password: 'buzara24', instagram: '' },
    },
  },
]

// Primjeri koji su uklonjeni/preimenovani — SQL ih briše iz baze
export const removedDemoSlugs = ['primjer-kafic']

export const demoMenuBySlug = (slug) => demoMenus.find((m) => m.slug === slug)
