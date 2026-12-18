// SEO podaci po ruti — isti izvor koriste prerender (scripts/prerender.mjs), router i klijent (useSeoMeta).

import { SITE_URL, site } from './site'
import { markets, countryList } from './markets'
import { faq } from './faq'
import { pricing, plan as P, eur, fromEur, fromEurPlain, productOptions, productTiers } from './pricing'
import { photoCategories, webServices } from './services'
import { publicProjects } from './portfolio'
import { imageUrl } from '../utils/image'
import { images } from './images'

export { SITE_URL }

const BUSINESS_ID = `${SITE_URL}/#business`
const DEFAULT_OG_IMAGE = `${SITE_URL}/img/og-image.jpg`

// ── Organizacija (na svakoj stranici) ─────────────────────
const business = {
  '@type': 'ProfessionalService',
  '@id': BUSINESS_ID,
  name: site.name,
  slogan: site.tagline,
  description: 'Kreativni digitalni studio u Mostaru specijaliziran za fotografiranje proizvoda i izradu web stranica. Radimo i fotografiju hrane, QR cjenike, web shopove, web aplikacije te održavanje i vođenje web shopova.',
  url: `${SITE_URL}/`,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  image: DEFAULT_OG_IMAGE,
  email: site.email,
  telephone: site.phoneHref.replace('tel:', ''),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Mostar',
    postalCode: '88000',
    addressRegion: 'Federacija Bosne i Hercegovine',
    addressCountry: 'BA',
  },
  geo: { '@type': 'GeoCoordinates', latitude: 43.3438, longitude: 17.8078 },
  // Lokalni fokus: Mostar i Hercegovina, zatim regija
  areaServed: [
    ...['Mostar', 'Široki Brijeg', 'Čitluk', 'Međugorje', 'Ljubuški', 'Čapljina', 'Stolac', 'Konjic', 'Jablanica', 'Posušje', 'Grude', 'Neum']
      .map((name) => ({ '@type': 'City', name })),
    { '@type': 'AdministrativeArea', name: 'Hercegovina' },
    ...countryList.map((m) => ({ '@type': 'Country', name: m.areaServed })),
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: site.phoneHref.replace('tel:', ''),
    email: site.email,
    availableLanguage: ['hr', 'bs', 'sr', 'en'],
  },
  knowsAbout: ['Fotografiranje proizvoda', 'Produktna fotografija', 'Izrada web stranica', 'Web dizajn', 'SEO optimizacija', 'Izrada web shopova', 'Fotografija hrane', 'Studijska fotografija', 'Održavanje web stranica'],
  makesOffer: [
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Fotografiranje proizvoda u Mostaru', url: `${SITE_URL}/fotografija/product` } },
    { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Izrada web stranica u Mostaru', url: `${SITE_URL}/izrada-web-stranica-mostar` } },
  ],
  priceRange: '€€',
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '09:00',
    closes: '17:00',
  },
  sameAs: [site.instagram],
}

function planOffer(plan) {
  const spec = { '@type': plan.period || plan.unit ? 'UnitPriceSpecification' : 'PriceSpecification', priceCurrency: 'EUR', valueAddedTaxIncluded: true }
  if (plan.from) spec.minPrice = plan.price
  else spec.price = plan.price
  if (plan.period === 'month') spec.unitCode = 'MON'
  if (plan.unit) spec.unitText = plan.unit
  return { '@type': 'Offer', name: plan.name, description: plan.summary, priceSpecification: spec }
}

function serviceNode(canonical, name, description, groups = []) {
  const plans = groups.flatMap((g) => pricing[g].plans).filter((p) => p.price != null)
  return {
    '@type': 'Service',
    '@id': `${canonical}#service`,
    name,
    description,
    provider: { '@id': BUSINESS_ID },
    areaServed: business.areaServed,
    ...(plans.length && { offers: plans.map(planOffer) }),
  }
}

function faqNode(canonical, items) {
  return {
    '@type': 'FAQPage',
    '@id': `${canonical}#faq`,
    mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
}

function buildJsonLd(page) {
  const { canonical, title, description, lang, breadcrumb, faqKey, service } = page
  const graph = [
    business,
    { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, name: site.name, url: `${SITE_URL}/`, inLanguage: 'hr', publisher: { '@id': BUSINESS_ID } },
    {
      '@type': 'WebPage',
      '@id': `${canonical}#webpage`,
      url: canonical,
      name: title,
      description,
      inLanguage: lang,
      isPartOf: { '@id': `${SITE_URL}/#website` },
      about: { '@id': BUSINESS_ID },
      ...(page.ogImage && { primaryImageOfPage: page.ogImage }),
    },
  ]
  if (breadcrumb?.length) {
    const crumbs = [{ name: 'Početna', path: '/' }, ...breadcrumb]
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: crumbs.map((c, i) => ({
        '@type': 'ListItem', position: i + 1, name: c.name, item: c.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${c.path}`,
      })),
    })
  }
  if (service) graph.push(serviceNode(canonical, service.name, service.description || description, service.groups))
  if (faqKey) graph.push(faqNode(canonical, faq[faqKey]))
  return { '@context': 'https://schema.org', '@graph': graph }
}

export const hreflangEntries = [
  { hreflang: 'x-default', href: `${SITE_URL}/` },
  ...countryList.map((m) => ({ hreflang: m.hreflang, href: `${SITE_URL}/${m.slug}` })),
]

// ── Registar stranica ─────────────────────────────────────
// OG slika 1200×630 (Pexels podržava rezanje; vlastite slike koriste se kakve jesu)
const ogFrom = (img) => {
  if (!img) return undefined
  if (img.provider === 'pexels') return `${imageUrl(img, 1200)}&h=630&fit=crop`
  return img.src.startsWith('http') ? img.src : `${SITE_URL}${img.src}`
}

const staticPages = {
  '/': {
    title: 'Fotografiranje proizvoda i izrada web stranica Mostar | Web Vizija',
    description: `Studio u Mostaru: fotografija proizvoda od ${fromEur('product')}, web stranice od ${fromEur('web')} i web shop od ${fromEur('shop')}.`,
    alternates: hreflangEntries,
  },
  '/usluge': {
    title: 'Usluge — web stranice, fotografija i digitalni sadržaj | Web Vizija',
    description: 'Izrada web stranica, web shopova, aplikacija i QR cjenika, produktna i food fotografija te SEO, sadržaj i održavanje — kreativni studio iz Mostara.',
    breadcrumb: [{ name: 'Usluge', path: '/usluge' }],
  },
  '/fotografija': {
    title: 'Fotograf u Mostaru — proizvodi i hrana | Web Vizija',
    description: 'Fotografski studio u Mostaru: fotografiranje proizvoda na bijeloj pozadini, pozadini u boji ili sa stylingom, fotografija hrane i ambijenta za restorane i kafiće.',
    breadcrumb: [{ name: 'Fotografija', path: '/fotografija' }],
    faqKey: 'photo',
    service: { name: 'Profesionalna fotografija', groups: ['product', 'food'] },
    ogImage: ogFrom(photoCategories[0].image),
  },
  '/web': {
    title: 'Izrada web stranica i web shopova | Web Vizija Mostar',
    description: `Izrada web stranica od ${fromEur('web')}, poslovnih webova od ${eur(P('web', 'web-business'))} i web shopova od ${fromEur('shop')}. Web aplikacije po ponudi. Studio iz Mostara.`,
    breadcrumb: [{ name: 'Web', path: '/web' }],
    faqKey: 'web',
    service: { name: 'Izrada web stranica i web shopova', groups: ['web', 'shop'] },
  },
  '/upravljanje': {
    title: 'Održavanje web stranica i vođenje web shopa | Web Vizija',
    description: `Održavanje web stranica i web shopova od ${fromEur('maintenance')}: backup, sigurnost, izmjene, unos proizvoda i akcija, SEO i nove fotografije.`,
    breadcrumb: [{ name: 'Web', path: '/web' }, { name: 'Održavanje i upravljanje', path: '/upravljanje' }],
    faqKey: 'management',
    service: { name: 'Održavanje web stranica i web shopova', groups: ['maintenance'] },
  },
  '/cjenik': {
    title: 'Cjenik — fotografija, web stranice i održavanje | Web Vizija',
    description: `Cjenik Web Vizije: fotografija proizvoda od ${fromEur('product')}, web stranice od ${fromEur('web')}, web shop od ${fromEur('shop')} i održavanje od ${fromEur('maintenance')}.`,
    breadcrumb: [{ name: 'Cjenik', path: '/cjenik' }],
    service: { name: 'Fotografija, izrada web stranica i održavanje', groups: ['product', 'food', 'web', 'shop', 'maintenance', 'bundles'] },
  },
  '/portfolio': {
    title: 'Portfolio — web stranice, web shopovi i web aplikacije | Web Vizija',
    description: 'Radovi Web Vizije: web stranice, web shopovi i web aplikacije za klijente iz BiH i regije te cjeloviti demo projekti s rezervacijama i administracijom.',
    breadcrumb: [{ name: 'Portfolio', path: '/portfolio' }],
  },
  '/o-nama': {
    title: 'O nama — kreativni digitalni studio iz Mostara | Web Vizija',
    description: 'Web Vizija spaja kreativnu fotografiju, moderan web dizajn i tehnološka rješenja kako bi se brendovi profesionalno predstavili i jednostavnije poslovali.',
    breadcrumb: [{ name: 'O nama', path: '/o-nama' }],
  },
  '/kontakt': {
    title: 'Kontakt i upit za ponudu | Web Vizija Mostar',
    description: 'Zatražite ponudu za fotografiju, web stranicu, web shop ili održavanje. Besplatan uvodni razgovor, odgovor u roku od jednog radnog dana. Mostar, BiH.',
    breadcrumb: [{ name: 'Kontakt', path: '/kontakt' }],
  },
  '/qr-cjenici': {
    title: 'QR cjenik za kafiće i restorane — Mostar | Web Vizija',
    description: 'Digitalni QR cjenik za kafiće, barove i restorane: gosti skeniraju i vide cjenik bez aplikacije, cijene se mijenjaju odmah. Pogledajte primjere uživo.',
    breadcrumb: [{ name: 'Web', path: '/web' }, { name: 'QR cjenici', path: '/qr-cjenici' }],
    faqKey: 'qr',
    service: { name: 'Izrada QR cjenika za kafiće i restorane' },
    ogImage: ogFrom(images.latteWood),
  },
  '/politika-privatnosti': {
    title: 'Politika privatnosti | Web Vizija',
    description: 'Kako Web Vizija prikuplja, koristi i štiti osobne podatke poslane putem kontakt obrasca i prikupljene analitikom posjeta.',
    breadcrumb: [{ name: 'Politika privatnosti', path: '/politika-privatnosti' }],
  },
}

const photoPages = Object.fromEntries(photoCategories.map((c) => [
  `/fotografija/${c.slug}`,
  {
    title: {
      product: `Fotografiranje proizvoda Mostar — od ${fromEurPlain('product')} | Web Vizija`,
      food: 'Fotografija hrane za restorane i kafiće | Web Vizija Mostar',
    }[c.slug],
    description: {
      product: `Fotografiranje proizvoda u Mostaru od ${fromEur('product')}: ${productOptions.join(', ').toLowerCase()}. Preko ${productTiers[0].over} proizvoda −${productTiers[0].discount} %, preko ${productTiers[1].over} −${productTiers[1].discount} %.`,
      food: `Fotografija hrane za restorane i kafiće: Menu ${eur(P('food', 'menu'))} za do 5 jela, Restoran ${eur(P('food', 'restoran'))} za do 15 jela + ambijent, Premium ${eur(P('food', 'premium'))} za do 30 jela sa stylingom.`,
    }[c.slug],
    breadcrumb: [{ name: 'Fotografija', path: '/fotografija' }, { name: c.name, path: `/fotografija/${c.slug}` }],
    service: { name: c.slug === 'product' ? 'Fotografiranje proizvoda u Mostaru' : c.name, description: c.teaser, groups: [c.slug] },
    faqKey: c.faqKey,
    ogImage: ogFrom(c.image),
  },
]))

const webPages = Object.fromEntries(webServices.map((s) => [
  `/web/${s.slug}`,
  {
    title: {
      'web-stranice': `Izrada web stranica po mjeri — od ${fromEurPlain('web')} | Web Vizija`,
      'web-shopovi': `Izrada web shopa — od ${fromEurPlain('shop')} | Web Vizija Mostar`,
      'web-aplikacije': 'Izrada web aplikacija po mjeri | Web Vizija Mostar',
    }[s.slug],
    description: {
      'web-stranice': `Izrada web stranica: Start Website ${eur(P('web', 'web-start'))} (do 5 stranica), Business Website ${eur(P('web', 'web-business'))} (do 10 stranica, blog, SEO).`,
      'web-shopovi': `Izrada web shopa od ${eur(P('shop', 'web-shop'))}: do 30 proizvoda, plaćanje pouzećem i karticom, dostava i osnovni SEO.`,
      'web-aplikacije': `Web aplikacije po mjeri: booking sustavi od ${eur(P('custom', 'booking'))}, programi vjernosti, korisnički portali, nadzorne ploče i integracije po ponudi.`,
    }[s.slug],
    breadcrumb: [{ name: 'Web', path: '/web' }, { name: s.name, path: `/web/${s.slug}` }],
    service: {
      name: s.name,
      description: s.teaser,
      groups: [s.planGroup],
    },
  },
]))

const projectPages = Object.fromEntries(publicProjects.map((p) => [
  `/portfolio/${p.slug}`,
  {
    title: `${p.title}: ${p.label.charAt(0).toLowerCase()}${p.label.slice(1)} | Web Vizija`,
    description: `${p.summary} Projekt kreativnog digitalnog studija Web Vizija.`,
    breadcrumb: [{ name: 'Portfolio', path: '/portfolio' }, { name: p.title, path: `/portfolio/${p.slug}` }],
    ogImage: `${SITE_URL}${p.cover.src}`,
  },
]))

const marketPages = Object.fromEntries(Object.values(markets).map((m) => [
  `/${m.slug}`,
  {
    title: m.title,
    description: m.metaDescription,
    lang: m.lang || m.hreflang,
    ogLocale: m.ogLocale,
    breadcrumb: [{ name: m.introHeading, path: `/${m.slug}` }],
    // gradske stranice nisu dio hreflang skupa (hreflang mora biti recipročan i samoreferencirajući)
    alternates: m.type === 'city' ? [] : hreflangEntries,
    service: { name: m.introHeading, groups: ['web', 'product'] },
    faqKey: m.faqKey,
  },
]))

const registry = { ...staticPages, ...photoPages, ...webPages, ...projectPages, ...marketPages }

/** Sve indeksirane putanje (za prerender i sitemap) */
export const indexablePaths = Object.keys(registry)

export function pageSeo(path) {
  const clean = path.split(/[?#]/)[0].replace(/\/+$/, '') || '/'
  const entry = registry[clean]

  // Privatne / klijentske stranice: admin, galerije i QR cjenici — ne indeksiraju se pod webvizija.com
  if (clean === '/admin' || clean.startsWith('/admin/') || clean.startsWith('/galerija/') || clean.startsWith('/meni/')) {
    const kind = clean.startsWith('/galerija/') ? 'gallery' : clean.startsWith('/meni/') ? 'menu' : 'admin'
    return {
      title: { gallery: 'Vaša galerija | Web Vizija', menu: 'Cjenik', admin: 'Admin | Web Vizija' }[kind],
      description: { gallery: 'Privatna galerija fotografija.', menu: 'Digitalni QR cjenik.', admin: 'Administracija.' }[kind],
      lang: 'hr',
      ogLocale: 'hr_HR',
      noindex: true,
      alternates: [],
    }
  }

  if (!entry) {
    return {
      title: 'Stranica nije pronađena | Web Vizija',
      description: 'Tražena stranica ne postoji. Vratite se na početnu stranicu Web Vizije.',
      lang: 'hr',
      ogLocale: 'hr_HR',
      ogImage: DEFAULT_OG_IMAGE,
      noindex: true,
      alternates: [],
    }
  }

  const page = {
    lang: 'hr',
    ogLocale: 'hr_HR',
    alternates: [],
    ...entry,
    canonical: clean === '/' ? `${SITE_URL}/` : `${SITE_URL}${clean}`,
  }
  return { ...page, ogImage: page.ogImage || DEFAULT_OG_IMAGE, jsonLd: buildJsonLd(page) }
}
