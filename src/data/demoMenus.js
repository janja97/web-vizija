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
// Slike s Openversea (CC0 / javna domena) — samo linkovi, datoteke se ne spremaju u projekt
const ext = (url) => ({ url })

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
          it('French toast', 11, { description: 'Brioš, cimet, karamelizirana banana', image: ext('https://live.staticflickr.com/65535/53996061994_a6f415fe10_z.jpg') }),
          it('Omlet po želji', 10, { description: 'Tri jaja, izbor: sir, šunka, povrće, gljive', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvc3YyMDc2NjEtaW1hZ2Uta3d5bjQ3bmYuanBn.jpg') }),
          it('Brunch daska za dvoje', 32, { description: 'Jaja, pršut, sirevi, avokado, kroasani, voće, dva soka', image: px(38498195, 400), tags: ['Za dvoje'] }),
        ], 'Svaki dan do 15 sati.'),
        cat('Bowlovi', [
          it('Açaí bowl', 12, { description: 'Açaí, banana, granola, svježe voće, kokos', image: px(6637835, 400), tags: ['Vegan'] }),
          it('Granola bowl', 10, { description: 'Domaća granola, grčki jogurt, med, bobice', image: px(12273052, 400) }),
          it('Chia puding', 8, { description: 'Kokosovo mlijeko, mango, pistacija', tags: ['Vegan'], image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvdXB3azYxNjY2MTgwLXdpa2ltZWRpYS1pbWFnZS1rb3diN3lwZi5qcGc.jpg') }),
        ]),
        cat('Sendviči i peciva', [
          it('Sendvič s piletinom', 11, { description: 'Pečena piletina, rukola, pesto, ciabatta', image: px(5446516, 400) }),
          it('Club sendvič', 12, { description: 'Piletina, slanina, jaje, salata, pomfrit', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg3MjE1NDAtaW1hZ2Uta3d2eGpoNjIuanBn.jpg') }),
          it('Bagel s lososom', 14, { description: 'Dimljeni losos, krem sir, kapari, crveni luk', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMTU4OTk5LWltYWdlLWt3dnkzeHZqLmpwZw.jpg') }),
          it('Kroasan s pršutom i sirom', 9, { image: ext('https://live.staticflickr.com/65535/55088083414_8c0aa8574c_z.jpg') }),
          it('Kroasan', 3, { image: px(30403209, 400) }),
        ]),
        cat('Slatko', [
          it('Cheesecake', 6, { description: 'S umakom od šumskog voća', image: px(1126359, 400) }),
          it('Banana bread', 5, { description: 'S maslacem od kikirikija', image: ext('https://pd.w.org/2022/01/94261d95a9121e6f4.68973042-1024x683.jpg') }), it('Cinnamon roll', 5, { tags: ['Hit'], image: ext('https://cdn.stocksnap.io/img-thumbs/960w/BMYG0AL1YL.jpg') }), it('Kolač dana', 5, { description: 'Pitajte osoblje', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/XPGPQW9LG1.jpg') }),
        ]),
        cat('Specialty kava', [
          it('Espresso', 2.5, { image: px(2101150, 400) }), it('Cortado', 3.5, { image: ext('https://pd.w.org/2023/03/951641e9cfa36c794.51640847-1024x769.jpg') }), it('Cappuccino', 3.5, { image: px(10633964, 400) }),
          it('Flat white', 4.5, { tags: ['Hit'], image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2ZmNDAxOS1pbWFnZS1rd3Z4NGdjdC5qcGc.jpg') }), it('Caffe latte', 4.5, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/ERHOTDPNMV.jpg') }), it('V60 filter kava', 5, { description: 'Etiopija ili Kolumbija — pitajte baristu', tags: ['Novo'], image: ext('https://cdn.stocksnap.io/img-thumbs/960w/R0H82P5V3F.jpg') }),
          it('Cold brew', 5.5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3Vwd2s2MjA1Mzk5NC13aWtpbWVkaWEtaW1hZ2Uta293bzlidGIuanBn.jpg') }), it('Ledena kava', 5.5, { description: 'S vanilijom i šlagom', image: px(214333, 400) }),
          it('Bosanska kafa', 3, { description: 'Uz lokum', image: px(29056089, 400) }), it('Biljno mlijeko', 0.5, { description: 'Zobeno, bademovo ili kokosovo', image: ext('https://live.staticflickr.com/65535/55501059351_502a1598bc_z.jpg') }),
        ], 'Kava pržena u maloj pržionici.'),
        cat('Matcha, chai i čaj', [
          it('Matcha latte', 6, { description: 'Topla ili ledena', image: px(32599371, 400), tags: ['Hit'] }),
          it('Chai latte', 5.5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3Vwd2s2MTcxMzcwNy13aWtpbWVkaWEtaW1hZ2Uta293cXRqZ2EuanBn.jpg') }), it('Topla čokolada', 5, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/BXCMOV86HB.jpg') }), it('Čaj (izbor)', 3.5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3B4MTQ0OTQwMy1pbWFnZS1rd3Z4dHZkdy1rd3Z5bmVvOC5qcGc.jpg') }),
        ]),
        cat('Sokovi i smoothie', [
          it('Cijeđena naranča', 6, { size: '0,25 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/UR1JSQIAUN.jpg') }), it('Domaća limunada', 5, { size: '0,3 l', image: px(4134388, 400) }),
          it('Zeleni smoothie', 7, { description: 'Špinat, jabuka, banana, đumbir', tags: ['Vegan'], image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmYyNzEyLWltYWdlLWt3dngzbHNzLmpwZw.jpg') }), it('Smoothie od bobica', 7, { description: 'Šumsko voće, banana, jogurt', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmYzOTEzLWltYWdlLWt3dnlpazdlLmpwZw.jpg') }),
          it('Kombucha', 6, { size: '0,33 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJrb21idWNoYV90ZWFfamFwYW5fMTA3NDU5NC1pbWFnZS1reWNna2F0ZC5qcGc.jpg') }),
        ]),
        cat('Brunch pića', [
          it('Mimosa', 9, { description: 'Prosecco i cijeđena naranča', tags: ['Hit'], image: ext('https://pd.w.org/2022/01/63061f2ddc2d8d272.98400100-1024x683.jpeg') }), it('Aperol Spritz', 10, { image: ext('https://live.staticflickr.com/65535/54007977913_b035d84162_z.jpg') }), it('Prosecco', 7, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/ZLASC4UKIX.jpg') }), it('Žilavka', 6, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/V0ZNGACCAS.jpg') }),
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
          it('Hercegovački pršut', 15, { size: '150 g', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg3NDA1NzYtaW1hZ2Uta3d2eGtneWouanBn.jpg') }), it('Domaći sir iz mijeha', 10, { size: '150 g', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2Zya19jM19hNHNlcGxhdHRlX2NoZWVzZS1pbWFnZS1reWJkYno3cy5qcGc.jpg') }),
          it('Plata pršuta i sira', 25, { description: 'Pršut, sir iz mijeha, masline, kajmak, domaći kruh', size: 'za 2 osobe', image: px(4873697, 400) }),
          it('Kajmak', 5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvZmlsZXMvd2Vic2l0ZS8yMDIyLTEyL2ZsMzE2NTIzMzA5MDgtaW1hZ2UuanBn.jpg') }), it('Ajvar', 4, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmY3MTMwLWltYWdlLWt3dngxc2RvLmpwZw.jpg') }),
        ]),
        cat('Čorbe', [
          it('Begova čorba', 6, { description: 'Piletina, bamija, povrće', image: px(10338451, 400) }), it('Teleća čorba', 6, { image: px(3559899, 400) }), it('Juha dana', 4.5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4MTIxOTM1My1pbWFnZS1rd3Z3NHBtcy5qcGc.jpg') }),
        ]),
        cat('Tradicionalna jela', [
          it('Ćevapi (5 kom)', 7, { description: 'U somunu, s lukom i kajmakom po želji', image: px(7462776, 400) }), it('Ćevapi (10 kom)', 13, { description: 'U somunu, s lukom i kajmakom po želji', image: px(7462776, 400) }),
          it('Pljeskavica', 10, { description: 'Punjena kajmakom +2 KM', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NzI0ODExLWltYWdlLWt3dnYydGp6LmpwZw.jpg') }), it('Sogan dolma', 13, { description: 'Luk punjen mljevenim mesom i rižom', image: px(23359719, 400) }),
          it('Japrak', 13, { description: 'Listovi blitve punjeni mesom i rižom', image: px(8197788, 400) }), it('Mostarski sahan', 19, { description: 'Japrak, dolma, krumpir i janjetina', image: ext('https://live.staticflickr.com/65535/51800252765_2968d77746_z.jpg') }),
          it('Teletina ispod sača', 25, { size: '400 g', description: 'Naručiti dan ranije', available: false, image: ext('https://live.staticflickr.com/65535/51653074689_2cd3261a76_z.jpg') }), it('Janjetina s ražnja', 24, { size: '300 g', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMjIzMzU1LWltYWdlLWt3dnc0dG1jLmpwZw.jpg') }),
        ]),
        cat('S roštilja', [
          it('Miješano meso', 22, { description: 'Ćevapi, pljeskavica, kobasica, piletina, prilog', image: ext('https://live.staticflickr.com/65535/55638467891_604c053c53_z.jpg') }), it('Pileći file na žaru', 14, { image: ext('https://live.staticflickr.com/65535/55211134873_76fa26cf44_z.jpg') }),
          it('Ramstek na žaru', 26, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4ODk0NzE0LWltYWdlLWt3dnV1bWp4LmpwZw.jpg') }), it('Miješano meso za 2 osobe', 42, { description: 'S pomfritom i salatom', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmYzMjE1LWltYWdlLWt3dnltbzE4LmpwZw.jpg') }),
        ]),
        cat('Riba', [
          it('Pastrmka na žaru', 22, { size: '250 g', description: 'Blitva i krumpir', image: px(19615775, 400) }), it('Orada na žaru', 26, { image: px(19239119, 400) }), it('Lignje na žaru', 22, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2Zyc2VhZm9vZF9jaGluZXNlX2Zvb2Rfc3RyZWV0LWltYWdlLWt5YmFwOHphLmpwZw.jpg') }),
        ], 'Svježa riba iz Neretve i s jadranske obale.'),
        cat('Salate i prilozi', [
          it('Šopska salata', 6, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/PLOA1CWIRK.jpg') }), it('Sezonska salata', 5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4MTU3NzIyLWltYWdlLWt3dnZvNnZ0LmpwZw.jpg') }), it('Pomfrit', 4, { image: ext('https://live.staticflickr.com/65535/54440458800_6579447fbc_z.jpg') }), it('Pečeni krumpir', 4.5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2lzMTgxMTEtaW1hZ2Uta3d2d3ZmY28uanBn.jpg') }), it('Somun', 1.5, { image: ext('https://live.staticflickr.com/65535/54665032796_7f7be5ed83_z.jpg') }),
        ]),
        cat('Deserti', [
          it('Tufahija', 5, { description: 'Jabuka punjena orasima, sa šlagom', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmw1MDQ5NTU3ODQ4Mi1pbWFnZS1reWNpb2ZxOS5qcGc.jpg') }), it('Baklava', 4, { image: px(20183046, 400) }), it('Hurmašice', 4, { image: ext('https://live.staticflickr.com/65535/51680912989_fe8c71443b_z.jpg') }), it('Palačinke', 5, { image: px(5317627, 400) }),
        ]),
        cat('Pića', [
          it('Kisela voda', 3, { size: '0,25 l', image: ext('https://live.staticflickr.com/65535/54791320525_2726bc4349.jpg') }), it('Sok (izbor)', 3, { size: '0,2 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/UR1JSQIAUN.jpg') }), it('Domaća limunada', 4, { size: '0,3 l', image: px(4134388, 400) }),
          it('Pivo', 4.5, { size: '0,5 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxMDEyNS1pbWFnZS1rd3lzaG1iZy5qcGc.jpg') }), it('Žilavka', 5, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/V0ZNGACCAS.jpg') }), it('Blatina', 5, { size: '0,1 l', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3B4NjgwMTMyLWltYWdlLWt3dnhoYmgyLmpwZw.jpg') }),
          it('Boca vina (izbor)', 40, { size: '0,75 l', description: 'Pitajte za vinsku kartu', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/6EET364WTB.jpg') }), it('Bosanska kafa', 2.5, { image: px(29056089, 400) }),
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
          it('Cheesecake', 3.5, { description: 'S umakom od šumskog voća', image: px(1126359, 400) }), it('Tiramisu', 4, { image: ext('https://pd.w.org/2022/09/514632a8d03222554.67030706-1024x768.jpg') }), it('Smokvara', 3.5, { description: 'Hercegovačke suhe smokve i orasi', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvc2s0NDE5LWltYWdlLWt3eW5waWcwLmpwZw.jpg') }),
          it('Čokoladna torta (komad)', 4, { description: 'Belgijska čokolada', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NzEwNTQwLWltYWdlLWt3dnY3YzMyLmpwZw.jpg') }), it('Havana (komad)', 4, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJjYWtlX21hcGxlX3dhbG51dF9zd2VldF8wLWltYWdlLWt5YmU0cG94LmpwZw.jpg') }), it('Torta od oraha (komad)', 3.5, { image: ext('https://live.staticflickr.com/65535/54672901384_65889c7da1_z.jpg') }),
          it('Baklava', 3, { image: px(20183046, 400) }), it('Tufahija', 4, { description: 'Tradicionalno, s orasima i šlagom', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmw1MDQ5NTU3ODQ4Mi1pbWFnZS1reWNpb2ZxOS5qcGc.jpg') }), it('Ekler', 3, { image: ext('https://live.staticflickr.com/65535/52303163202_2bbfde364c_z.jpg') }), it('Makaron (komad)', 2, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXM3NDkyLWltYWdlLWt3eXM3YWRuLmpwZw.jpg') }),
        ]),
        cat('Cijele torte', [
          it('Torta Havana', 30, { description: 'Za 10–12 osoba', image: ext('https://live.staticflickr.com/65535/54924266481_b4c39a186d_z.jpg') }), it('Torta od oraha', 25, { description: 'Za 10–12 osoba', image: ext('https://live.staticflickr.com/65535/54786789942_7040b5c252_z.jpg') }),
          it('Čokoladna torta', 30, { description: 'Za 10–12 osoba', image: ext('https://live.staticflickr.com/118/295772779_9cd128e936_z.jpg') }), it('Rođendanska torta po želji', 45, { description: 'Natpis i ukras po dogovoru', image: ext('https://live.staticflickr.com/65535/52165655612_a21c604588_z.jpg') }),
        ], 'Naručite najmanje 2 dana ranije.'),
        cat('Peciva', [
          it('Kroasan', 2, { image: px(30403209, 500) }), it('Kroasan s čokoladom', 2.5, { image: px(5964501, 500) }),
          it('Pecivo sa sirom', 2, { image: px(2245293, 500) }), it('Kroasan s pistacijom', 3.5, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmY1MzMxLWltYWdlLWt3eXQ0ZXd1LmpwZw.jpg') }), it('Pain au chocolat', 2.5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4MTM1ODUwNi1pbWFnZS1rd3Z2eThzYS5qcGc.jpg') }), it('Burek (komad)', 3, { image: ext('https://live.staticflickr.com/65535/53640605856_e60093e656_z.jpg') }),
        ], 'Svježe ispečeno svako jutro.'),
        cat('Sladoled', [
          it('Kuglica sladoleda', 1.5, { description: 'Vanilija, čokolada, pistacija, jagoda, limun…', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/R0QKXEQ7DG.jpg') }), it('Kup sladoleda', 6, { description: 'Tri kuglice, šlag, preljev po izboru', image: ext('https://live.staticflickr.com/65535/54427415751_b44a25f566_z.jpg') }),
          it('Sladoled za ponijeti', 10, { size: '0,5 l', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NjY4MzcxLWltYWdlLWt3dnZhdDkxLmpwZw.jpg') }), it('Milkshake', 5, { size: '0,4 l', available: false, image: ext('https://pd.w.org/2022/09/512632c56b74baa96.91146237-1024x680.jpg') }),
        ], 'Domaći sladoled, od svibnja do rujna.'),
        cat('Palačinke i vafli', [
          it('Palačinke s nutellom', 4.5, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/KJGLHB2KF4.jpg') }), it('Palačinke s orasima i medom', 5, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZmYzNDAwLWltYWdlLWt3eXQ1ODA5LmpwZw.jpg') }), it('Vafl s voćem', 6, { image: ext('https://live.staticflickr.com/65535/51800257565_4902c6ecd5_z.jpg') }), it('Vafl s nutellom i bananom', 6, { image: ext('https://pd.w.org/2022/03/81962249780064587.39125184-576x1024.jpg') }),
        ]),
        cat('Napitci', [
          it('Espresso', 2, { image: px(2101150, 500) }), it('Cappuccino', 2.5, { image: px(10633964, 500) }), it('Latte', 3, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/LIB0TB3A8K.jpg') }),
          it('Topla čokolada', 3.5, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/BXCMOV86HB.jpg') }), it('Čaj', 2, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3B4MTQ0OTQwMy1pbWFnZS1rd3Z4dHZkdy1rd3Z5bmVvOC5qcGc.jpg') }), it('Domaća limunada', 3.5, { size: '0,3 l', image: px(4134388, 400) }), it('Cijeđena naranča', 4.5, { size: '0,25 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/UR1JSQIAUN.jpg') }),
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
          it('Ponoć', 12, { description: 'Tamni rum, kava, vanilija, naranča', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/PAWENRFMUL.jpg') }), it('Hercegovački sour', 11, { description: 'Rakija od dunje, limun, med, bjelanjak', image: ext('https://live.staticflickr.com/65535/55380621277_bf56ecd2c8_z.jpg') }),
          it('Žilavka spritz', 9, { description: 'Bijelo vino, bazga, soda', image: ext('https://live.staticflickr.com/65535/53649542630_edf2f5fb62_z.jpg') }), it('Neretva', 11, { description: 'Gin, krastavac, limeta, tonik od bazge', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/KAA9DF2J9I.jpg') }),
          it('Smokva old fashioned', 13, { description: 'Bourbon, sirup od smokve, gorčica', image: ext('https://pd.w.org/2022/04/8262499b4fe9f6d7.00054856-576x1024.jpeg') }),
        ], 'Recepti našeg barmena.'),
        cat('Klasici', [
          it('Aperol Spritz', 8, { image: ext('https://live.staticflickr.com/65535/54007977913_b035d84162_z.jpg') }), it('Hugo', 8, { image: ext('https://live.staticflickr.com/65535/54007977913_b035d84162_z.jpg') }), it('Mojito', 10, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/4178415E1A.jpg') }), it('Negroni', 10, { image: ext('https://pd.w.org/2022/02/676201ed3892d5a0.18472193-819x1024.jpeg') }), it('Espresso Martini', 11, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/P3CXM17Z0E.jpg') }),
          it('Moscow Mule', 10, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvdXB3azYxMzYxMzE1LXdpa2ltZWRpYS1pbWFnZS1rb3diNG8yMC5qcGc.jpg') }), it('Margarita', 10, { image: ext('https://live.staticflickr.com/65535/54128104217_108d282e38_z.jpg') }), it('Pina Colada', 10, { image: ext('https://live.staticflickr.com/65535/52263877368_fb0e609cc6_z.jpg') }), it('Cuba Libre', 8, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/A0WH4ZDGDG.jpg') }), it('Long Island Iced Tea', 12, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3Vwd2s2MTg1NTE0NS13aWtpbWVkaWEtaW1hZ2Uta293cGltOW4uanBn.jpg') }),
        ]),
        cat('Pivo', [
          it('Točeno pivo', 3.5, { size: '0,3 l', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4Njg2OTAzLWltYWdlLWt6MmU5ZnJqLmpwZw.jpg') }), it('Točeno pivo', 4.5, { size: '0,5 l', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4Njg2OTAzLWltYWdlLWt6MmU5ZnJqLmpwZw.jpg') }), it('Craft IPA', 6, { size: '0,33 l', image: ext('https://live.staticflickr.com/65535/49729120991_381d2bf9b2_z.jpg') }),
          it('Pšenično pivo', 5.5, { size: '0,5 l', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2ZyaG9wc19ob3Bfc2hvb3RzX2JlZXItaW1hZ2Uta3oyZTRjc2QuanBn.jpg') }), it('Tamno pivo', 5, { size: '0,33 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvbnM2MTUzLWltYWdlLWt3dndsaWtsLmpwZw.jpg') }), it('Bezalkoholno pivo', 3.5, { size: '0,33 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/9CSVICRXKS.jpg') }),
        ]),
        cat('Vino', [
          it('Žilavka', 4, { size: '0,1 l', description: 'Bijelo, Hercegovina', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/V0ZNGACCAS.jpg') }), it('Blatina', 4, { size: '0,1 l', description: 'Crno, Hercegovina', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA1L3B4NjgwMTMyLWltYWdlLWt3dnhoYmgyLmpwZw.jpg') }),
          it('Rosé', 4.5, { size: '0,1 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvYnMxNDc0LWltYWdlLWt3dnltbnN6LmpwZw.jpg') }), it('Prosecco', 5, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/ZLASC4UKIX.jpg') }), it('Vranac', 5, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/92O5UA0BAW.jpg') }),
          it('Boca vina (izbor)', 35, { size: '0,75 l', description: 'Pitajte za vinsku kartu', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/6EET364WTB.jpg') }),
        ]),
        cat('Žestoka pića', [
          it('Gin tonic', 8, { description: 'Uz premium tonic', image: ext('https://pd.w.org/2022/03/2496228e35dc42286.79090853-1024x1024.jpg') }), it('Whisky', 5, { size: '0,03 l', image: ext('https://live.staticflickr.com/65535/52347596875_2736417d15_z.jpg') }), it('Premium whisky', 10, { size: '0,03 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvcHgxMzQxNTUxLWltYWdlLWt3dncwbWE1LmpwZw.jpg') }),
          it('Rum', 5, { size: '0,03 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/FGAO0GKVBK.jpg') }), it('Vodka', 4, { size: '0,03 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/1U4HD8MF4O.jpg') }), it('Tequila', 5, { size: '0,03 l', image: ext('https://live.staticflickr.com/65535/55003240867_79f06c4c76_z.jpg') }), it('Jägermeister', 4, { size: '0,03 l', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTExL2ZyZ2xhc3NfZHJpbmtfYWxjb2hvbF9saXF1aWQtaW1hZ2VfMS5qcGc.jpg') }),
          it('Rakija (izbor)', 3, { size: '0,03 l', description: 'Loza, travarica, dunja', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxMTU1MC1pbWFnZS1rd3Z5aDJmZy5qcGc.jpg') }),
        ]),
        cat('Bezalkoholno', [
          it('Virgin Mojito', 6, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/HGO20PXZVV.jpg') }), it('Domaća limunada', 4, { size: '0,3 l', image: px(4134388, 400) }), it('Coca-Cola', 3.5, { size: '0,25 l', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2lzOTg1OC1pbWFnZS1rd3Z3cmNqbC5qcGc.jpg') }), it('Red Bull', 5, { size: '0,25 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/NGICTDAAFL.jpg') }), it('Voda', 2.5, { size: '0,5 l', image: ext('https://live.staticflickr.com/65535/54791320525_2726bc4349.jpg') }),
        ]),
        cat('Uz piće', [
          it('Kikiriki', 2, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/HWP9X99UM3.jpg') }), it('Masline', 4, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/VUAQNMLAPF.jpg') }), it('Čips', 3, { image: ext('https://live.staticflickr.com/65535/54241159169_51e4a15bec_z.jpg') }), it('Plata sira i pršuta', 18, { description: 'Za 2 osobe', available: false, image: ext('https://live.staticflickr.com/65535/51739861901_f481bf72ec_z.jpg') }),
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
          it('Dalmatinski pršut i sir', 16, { description: 'Paški sir, masline, domaći kruh', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJicmVha2Zhc3Rfc2FsYWRfaGVhbHRoeV9mcmVzaC1pbWFnZS1reWJlOGprcC5qcGc.jpg') }), it('Carpaccio od hobotnice', 14, { image: ext('https://live.staticflickr.com/65535/54752538562_978fe0884a_z.jpg') }),
          it('Salata od hobotnice', 15, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMzI4NDIwLWltYWdlLWt3dnkyNzhoLmpwZw.jpg') }), it('Marinirani inćuni', 9, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJiYWtlZF9jb3Vyc2VfZmlzaF9mbG9yYWxfMC1pbWFnZS1reWJlOTltZi5qcGc.jpg') }), it('Bruschette s rajčicom', 7, { image: ext('https://live.staticflickr.com/65535/54051484391_ff3d6aa215_z.jpg') }),
        ]),
        cat('Juhe', [it('Riblja juha', 8, { image: ext('https://live.staticflickr.com/65535/55120199430_6b51e7bc25_z.jpg') }), it('Goveđa juha', 6, { image: ext('https://live.staticflickr.com/65535/51605944880_c72a41ddd2_z.jpg') })]),
        cat('Tjestenine i rižoti', [
          it('Crni rižot', 18, { description: 'Sipa, crnilo, parmezan', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxMDc2MC1pbWFnZS1rd3lzaGowdi5qcGc.jpg') }), it('Rižot s plodovima mora', 19, { image: ext('https://live.staticflickr.com/4354/36841093900_c3376db474_z.jpg') }),
          it('Tjestenina sa škampima', 21, { description: 'Buzara umak', image: ext('https://live.staticflickr.com/65535/54005798608_2851ce1427_z.jpg') }), it('Domaći njoki s tartufima', 20, { image: ext('https://live.staticflickr.com/65535/54954490559_e4a35c30ec_z.jpg') }),
        ]),
        cat('Riba i plodovi mora', [
          it('Riba dana', 6, { size: '100 g', description: 'Pitajte konobara', image: px(37400027, 400) }), it('Lignje na žaru', 19, { description: 'S blitvom i krumpirom', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL2Zyc2VhZm9vZF9jaGluZXNlX2Zvb2Rfc3RyZWV0LWltYWdlLWt5YmFwOHphLmpwZw.jpg') }),
          it('Škampi na buzaru', 26, { image: ext('https://live.staticflickr.com/65535/55270839025_6fed7ee891_z.jpg') }), it('Brodet s palentom', 22, { image: ext('https://live.staticflickr.com/65535/54093219188_2ebde86e1a_z.jpg') }), it('Riblja plata za 2', 58, { description: 'Riba, lignje, škampi, prilog', image: ext('https://live.staticflickr.com/4582/39012529912_fc1359b317_z.jpg') }),
        ]),
        cat('Meso', [
          it('Pašticada s njokima', 22, { description: 'Tradicionalno, 24 sata u marinadi', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4NDg1NTM4LWltYWdlLWt3dnZpMTU1LmpwZw.jpg') }), it('Biftek na žaru', 32, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxMjI1Ni1pbWFnZS1rd3Z5ZXQ0dS5qcGc.jpg') }),
          it('Janjetina s ražnja', 26, { size: '300 g', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMjIzMzU1LWltYWdlLWt3dnc0dG1jLmpwZw.jpg') }), it('Peka (za 2 osobe)', 48, { description: 'Teletina ili hobotnica — naručiti dan ranije', available: false, image: ext('https://live.staticflickr.com/65535/51653074689_2cd3261a76_z.jpg') }),
        ]),
        cat('Prilozi', [it('Blitva s krumpirom', 5, { image: ext('https://live.staticflickr.com/65535/52326722311_db8c7714c2_z.jpg') }), it('Pommes frites', 4, { image: ext('https://live.staticflickr.com/65535/54235252804_c1f4a92dd0_z.jpg') }), it('Sezonska salata', 5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4MTU3NzIyLWltYWdlLWt3dnZvNnZ0LmpwZw.jpg') }), it('Domaći kruh', 3, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/WELQ7DLMJQ.jpg') })]),
        cat('Deserti', [it('Rožata', 7, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3Vwd2s2MTc5OTgyNi13aWtpbWVkaWEtaW1hZ2Uta293cTJ3YzMuanBn.jpg') }), it('Fritule', 6, { description: 'S medom i narančinom korom', image: ext('https://live.staticflickr.com/65535/55037453197_30dd519ec1_z.jpg') }), it('Torta od rogača', 7, { image: ext('https://live.staticflickr.com/65535/55008028117_64e5a2e977_z.jpg') }), it('Sladoled (kuglica)', 2.5, { image: ext('https://live.staticflickr.com/65535/55320233315_ba0bd4b6b6_z.jpg') })]),
        cat('Vina', [
          it('Plavac mali', 6, { size: '0,1 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg1NjUxMjEtaW1hZ2Uta3d2eG8wNWUuanBn.jpg') }), it('Pošip', 5, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/F0TCNPX9PK.jpg') }), it('Malvazija', 5, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/JQNS6AHIZA.jpg') }),
          it('Domaće vino', 18, { size: '1 l', image: ext('https://live.staticflickr.com/65535/54005568541_6f948af295_z.jpg') }), it('Boca Plavac mali', 38, { size: '0,75 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxNDQ4OTc1LWltYWdlLWt3dnh1NzlqLmpwZw.jpg') }), it('Prošek', 6, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/MHLH3PH3MV.jpg') }),
        ]),
        cat('Pića', [it('Mineralna voda', 4, { size: '0,75 l', image: ext('https://live.staticflickr.com/65535/54791320525_2726bc4349.jpg') }), it('Sok (izbor)', 3.5, { size: '0,2 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/UR1JSQIAUN.jpg') }), it('Pivo', 4.5, { size: '0,5 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxMDEyNS1pbWFnZS1rd3lzaG1iZy5qcGc.jpg') }), it('Espresso', 2, { image: px(2101150, 400) })]),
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
          it('Slane srdele', 9, { description: 'S kapulom i maslinovim uljem', image: ext('https://live.staticflickr.com/65535/54027502625_f81c98caf5_z.jpg') }),
          it('Salata od hobotnice', 16, { description: 'Krumpir, kapula, kapari, peršin', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMzI4NDIwLWltYWdlLWt3dnkyNzhoLmpwZw.jpg') }),
          it('Carpaccio od tune', 15, { image: ext('https://live.staticflickr.com/65535/54752538562_978fe0884a_z.jpg') }), it('Masline i domaći kruh', 5, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/TMU2329HRW.jpg') }),
        ]),
        cat('Topla predjela', [
          it('Dagnje na buzaru', 15, { description: 'Bijelo vino, češnjak, peršin, krušne mrvice', image: px(4445243, 400), tags: ['Preporuka kuhara'] }),
          it('Kućice na buzaru', 17, { image: px(12173358, 400) }),
          it('Škampi na buzaru', 28, { description: 'Crvena buzara s pomidorom', image: ext('https://live.staticflickr.com/65535/55270839025_6fed7ee891_z.jpg') }),
          it('Pržene lignje', 16, { description: 'S tartar umakom', image: ext('https://live.staticflickr.com/65535/52988102417_db2ac061f1_z.jpg') }),
          it('Rižot od sipe', 18, { description: 'Crni rižot sa crnilom', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxMDc2MC1pbWFnZS1rd3lzaGowdi5qcGc.jpg') }),
        ]),
        cat('Riba', [
          it('Gregada', 24, { description: 'Bijela riba, krumpir, maslinovo ulje, bijelo vino — hvarski recept', tags: ['Preporuka kuhara'], image: ext('https://live.staticflickr.com/65535/54093425585_dffc9003ce_z.jpg') }),
          it('Brodet s palentom', 23, { description: 'Miješana riba u gustom umaku od pomidora', image: ext('https://live.staticflickr.com/65535/54093219188_2ebde86e1a_z.jpg') }),
          it('Orada s gradela', 22, { description: 'Blitva s krumpirom', image: px(19239119, 400) }),
          it('Brancin s gradela', 23, { description: 'Blitva s krumpirom', image: px(19615775, 400) }),
          it('Riba prve kategorije', 65, { size: 'kg', description: 'Zubatac, kirnja, škarpina — pitajte za ulov dana', image: px(37400027, 400) }),
        ], 'Riba iz jutarnjeg ulova lokalnih ribara.'),
        cat('Meso i ispod peke', [
          it('Pašticada s domaćim njokima', 22, { description: 'Govedina marinirana 24 sata u vinu i prošeku', tags: ['Preporuka kuhara'], image: ext('https://live.staticflickr.com/65535/51667670547_67f079cb26_z.jpg') }),
          it('Janjetina ispod peke', 60, { size: 'za 2 osobe', description: 'Naručiti dan ranije', available: false, image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3Vwd2s2MTY2NTMxMS13aWtpbWVkaWEtaW1hZ2Uta293cjgwOXAuanBn.jpg') }),
          it('Teletina ispod peke', 58, { size: 'za 2 osobe', description: 'Naručiti dan ranije', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHgxMjIzMzU1LWltYWdlLWt3dnc0dG1jLmpwZw.jpg') }),
          it('Hobotnica ispod peke', 62, { size: 'za 2 osobe', description: 'Naručiti dan ranije', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJjb29raW5nX29jdG9wdXNfb2N0b3B1c19zdGlyLWltYWdlLWt5YmR6NHJlLmpwZw.jpg') }),
          it('Ćevapi s ajvarom', 14, { image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvZnJzb3V2bGFraV9hdXRoZW50aWNfZ3JlZWtfZ3JlZWstaW1hZ2Uta3liY25jeHguanBn.jpg') }),
        ]),
        cat('Iz krušne peći', [
          it('Soparnik', 8, { description: 'Poljički, s blitvom i kapulom', image: ext('https://live.staticflickr.com/65535/54093425865_ab4cabe2ef_z.jpg') }), it('Viška pogača', 9, { description: 'Slana srdela, pomidor, kapula', image: ext('https://live.staticflickr.com/65535/54282311571_506d8f0814_z.jpg') }),
        ]),
        cat('Prilozi', [
          it('Blitva s krumpirom', 5, { image: ext('https://live.staticflickr.com/65535/52326722311_db8c7714c2_z.jpg') }), it('Pomfrit', 4, { image: ext('https://live.staticflickr.com/65535/54440458800_6579447fbc_z.jpg') }), it('Sezonska salata', 5, { image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9zdGF0aWMvaW1hZ2Uvd2Vic2l0ZS8yMDIyLTA0L2xyL3B4MTU3NzIyLWltYWdlLWt3dnZvNnZ0LmpwZw.jpg') }), it('Domaći kruh', 2, { image: ext('https://cdn.stocksnap.io/img-thumbs/960w/WELQ7DLMJQ.jpg') }),
        ]),
        cat('Deserti', [
          it('Rožata', 7, { description: 'Dubrovačka krema s karamelom', image: ext('https://images.rawpixel.com/editor_1024/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA0L3Vwd2s2MTc5OTgyNi13aWtpbWVkaWEtaW1hZ2Uta293cTJ3YzMuanBn.jpg') }), it('Kroštule', 5, { image: ext('https://live.staticflickr.com/65535/55645835048_7c4f9175d8_z.jpg') }), it('Fritule', 6, { description: 'S medom i narančinom korom', image: ext('https://live.staticflickr.com/65535/55037453197_30dd519ec1_z.jpg') }),
          it('Paprenjaci', 4, { image: ext('https://live.staticflickr.com/65535/51680912989_fe8c71443b_z.jpg') }), it('Torta od rogača', 7, { image: ext('https://live.staticflickr.com/65535/55008028117_64e5a2e977_z.jpg') }),
        ]),
        cat('Vina', [
          it('Plavac mali', 6, { size: '0,1 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvcHg1NjUxMjEtaW1hZ2Uta3d2eG8wNWUuanBn.jpg') }), it('Babić', 6, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/9A1PKGZ1KA.jpg') }), it('Pošip', 5, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/F0TCNPX9PK.jpg') }),
          it('Bogdanjuša', 5, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/CP2ANG4WUS.jpg') }), it('Vugava', 6, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/SEJHRAE1AQ.jpg') }), it('Domaće vino', 18, { size: '1 l', image: ext('https://live.staticflickr.com/65535/54005568541_6f948af295_z.jpg') }), it('Prošek', 6, { size: '0,1 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/MHLH3PH3MV.jpg') }),
        ], 'Vina s dalmatinskih otoka i Pelješca.'),
        cat('Rakije', [
          it('Travarica', 4, { size: '0,03 l', image: ext('https://live.staticflickr.com/65535/54460878907_35cec69334_z.jpg') }), it('Rogačica', 4, { size: '0,03 l', image: ext('https://live.staticflickr.com/65535/53904085459_ed11f79fd9_z.jpg') }), it('Šljivovica', 4, { size: '0,03 l', image: ext('https://live.staticflickr.com/65535/52538041773_b1733cf951_z.jpg') }), it('Orahovica', 4, { size: '0,03 l', image: ext('https://live.staticflickr.com/7205/27560190240_147dec020f_z.jpg') }),
        ]),
        cat('Bezalkoholna pića', [
          it('Mineralna voda', 4, { size: '0,75 l', image: ext('https://live.staticflickr.com/65535/54791320525_2726bc4349.jpg') }), it('Sok (izbor)', 3.5, { size: '0,2 l', image: ext('https://cdn.stocksnap.io/img-thumbs/960w/UR1JSQIAUN.jpg') }), it('Domaća limunada', 4, { size: '0,3 l', image: px(4134388, 400) }), it('Pivo', 4.5, { size: '0,5 l', image: ext('https://images.rawpixel.com/editor_1024/czNmcy1wcml2YXRlL3Jhd3BpeGVsX2ltYWdlcy93ZWJzaXRlX2NvbnRlbnQvbHIvaXMxMDEyNS1pbWFnZS1rd3lzaG1iZy5qcGc.jpg') }),
        ]),
      ],
      info: { hours: 'Svaki dan 12–24', address: 'Primjer ulica 6, Dalmacija', phone: '', wifi_name: 'Konoba_Skoj', wifi_password: 'buzara24', instagram: '' },
    },
  },
]

// Primjeri koji su uklonjeni/preimenovani — SQL ih briše iz baze
export const removedDemoSlugs = ['primjer-kafic']

export const demoMenuBySlug = (slug) => demoMenus.find((m) => m.slug === slug)
