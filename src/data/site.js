// Osnovni podaci o studiju — jedini izvor za kontakt, navigaciju i footer.

export const SITE_URL = 'https://webvizija.com'

export const site = {
  name: 'Web Vizija',
  tagline: 'Vaša vizija. Naš kreativni potpis.',
  supporting: 'Fotografija, web stranice i digitalna rješenja koja predstavljaju vaš brend.',
  positioning: 'Creative Digital Studio — We create. We capture. We grow.',
  city: 'Mostar',
  country: 'Bosna i Hercegovina',
  email: 'webbvizija@gmail.com',
  phone: '+387 63 685 787',
  phoneHref: 'tel:+38763685787',
  hours: 'Ponedjeljak – petak, 9:00 – 17:00',
  instagram: 'https://www.instagram.com/web_vizija/',
  instagramHandle: '@web_vizija',
}

// Glavni izbornik: samo ono što posjetitelj traži prvo (usluga → primjeri → cijena → tko smo → kontakt).
// Održavanje i QR cjenici dostupni su sa stranice Web, naslovnice i iz podnožja.
export const mainNav = [
  { to: '/', label: 'Početna' },
  { to: '/fotografija', label: 'Fotografija' },
  { to: '/web', label: 'Web' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/cjenik', label: 'Cjenik' },
  { to: '/o-nama', label: 'O nama' },
  { to: '/kontakt', label: 'Kontakt' },
]

export const footerServices = [
  { to: '/fotografija/product', label: 'Fotografiranje proizvoda Mostar' },
  { to: '/izrada-web-stranica-mostar', label: 'Izrada web stranica Mostar' },
  { to: '/web/web-stranice', label: 'Web stranice po mjeri' },
  { to: '/web/web-shopovi', label: 'Izrada web shopova' },
  { to: '/fotografija/food', label: 'Fotografija hrane' },
  { to: '/web/web-aplikacije', label: 'Web aplikacije po mjeri' },
  { to: '/qr-cjenici', label: 'QR cjenici za kafiće i restorane' },
  { to: '/upravljanje', label: 'Održavanje i vođenje web shopa' },
  { to: '/cjenik', label: 'Cjenik — svi paketi i cijene' },
]
