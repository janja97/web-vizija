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
// Usluge = pregled tri kategorije (web, fotografija, sadržaj); podstranice su dostupne odande, s naslovnice i iz podnožja.
export const mainNav = [
  { to: '/', label: 'Početna' },
  { to: '/usluge', label: 'Usluge' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/fotografija', label: 'Fotografija' },
  { to: '/cjenik', label: 'Cjenik' },
  { to: '/o-nama', label: 'O nama' },
  { to: '/kontakt', label: 'Kontakt' },
]
