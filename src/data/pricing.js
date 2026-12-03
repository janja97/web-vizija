// ═══════════════════════════════════════════════════════════
// CJENICI — cijene se uređuju SAMO u src/data/paketi.json.
// Polja: price (EUR ili null = "Cijena po ponudi"), from ("od"), period: "month", monthly (mjesečna
// naknada uz postavljanje), secondary (manja kartica ispod), recommended ("Najčešće biran").
// Paketi foto + web (bundles): parts = dijelovi paketa; redovna cijena (regular) i mjesečna
// naknada računaju se ovdje iz dijelova, da se nikad ne raziđu s pojedinačnim cijenama.
// NIKAD ne upisivati ništa iz internog cjenika (koeficijenti, popusti, cijene po fotki).
// Ova datoteka ih izlaže komponentama i daje pomoćne funkcije za tekstove
// (FAQ, SEO opisi, regionalne stranice), da cijena nikad ne bude upisana ručno.
//
// Interni cjenik (koeficijenti, popusti, cijene po fotki) NIJE ovdje — on je
// u mapi interno/ i u Supabase tablici internal_pricing (vidi samo admin).
// ═══════════════════════════════════════════════════════════

import paketi from './paketi.json'
import { formatNumber, toBam } from '../utils/image'

const { rates, notes: jsonNotes, updated, ...groups } = paketi

export const pricing = groups
export const notes = jsonNotes
export const EXTRA_HOURLY_RATE = rates.extraHour
export const YEARLY_MONTHS_PAID = rates.yearlyMonthsPaid

/** Paket po id-u: plan('product', 'product') */
export function plan(group, id) {
  const p = pricing[group]?.plans.find((x) => x.id === id)
  if (!p) throw new Error(`Nepostojeći paket: ${group}/${id}`)
  return p
}

/** Cijena po komadu za količinu (popusti iz "tiers": preko X komada −Y %) */
export function unitPriceFor(p, items) {
  const tier = [...(p.tiers || [])].reverse().find((t) => items > t.over)
  return tier ? p.price * (1 - tier.discount / 100) : p.price
}

/** Cijena dijela paketa; za fotografiju proizvoda s items = broj proizvoda */
function partPrice({ group, id, items }) {
  const p = plan(group, id)
  if (items && p.unit) return Math.round(unitPriceFor(p, items) * items * 100) / 100
  return p.price
}

// Paketi foto + web: redovna cijena = zbroj dijelova, mjesečno = zbroj mjesečnih naknada dijelova
for (const b of pricing.bundles?.plans || []) {
  b.regular = b.parts.reduce((sum, part) => sum + partPrice(part), 0)
  const monthly = b.parts.reduce((sum, part) => sum + (plan(part.group, part.id).monthly || 0), 0)
  if (monthly) b.monthly = monthly
}

/** "90 € (≈ 176 KM)" — iznos u eurima s približnim iznosom u KM */
export const eurKm = (n) => `${formatNumber(n)} € (≈ ${toBam(n)} KM)`

const suffix = (p) => (p.period === 'month' ? '/mj.' : '')
const unitSuffix = (p) => (p.unit ? ` ${p.unit}` : '')

/** Bez KM, za naslove stranica: "99 €" · "29 €/mj." · "5 € po proizvodu" */
export function eurPlain(p) {
  return `${formatNumber(p.price)} €${suffix(p)}${unitSuffix(p)}`
}

/** S KM, za tekstove: "99 € (≈ 194 KM)" · "39 €/mj. (≈ 76 KM)" · "5 € (≈ 10 KM) po proizvodu" */
export function eur(p) {
  return `${formatNumber(p.price)} €${suffix(p)} (≈ ${toBam(p.price)} KM)${unitSuffix(p)}`
}

/** Najniža cijena grupe (za "od X €" u tekstovima) */
export function fromPrice(group) {
  return Math.min(...pricing[group].plans.filter((p) => p.price != null).map((p) => p.price))
}
const isMonthly = (group) => pricing[group].plans.every((p) => p.period === 'month')
const groupUnit = (group) => pricing[group].plans.find((p) => p.price === fromPrice(group))?.unit
/** Bez KM, za naslove: "350 €" · "5 € po proizvodu" */
export const fromEurPlain = (group) => `${formatNumber(fromPrice(group))} €${groupUnit(group) ? ` ${groupUnit(group)}` : ''}`
/** S KM: "350 € (≈ 685 KM)" · "39 €/mj. (≈ 76 KM)" · "5 € (≈ 10 KM) po proizvodu" */
export const fromEur = (group) => {
  const n = fromPrice(group)
  return `${formatNumber(n)} €${isMonthly(group) ? '/mj.' : ''} (≈ ${toBam(n)} KM)${groupUnit(group) ? ` ${groupUnit(group)}` : ''}`
}

// ── Fotografija proizvoda: opcije s cijenom po proizvodu + popusti na količinu — isti opis na svim mjestima ──
const productPlans = pricing.product.plans
const tierLines = (p) => (p.tiers || []).map((t) => {
  const u = unitPriceFor(p, t.over + 1)
  return `preko ${t.over} proizvoda −${t.discount} % (${formatNumber(u)} € ≈ ${toBam(u)} KM po proizvodu)`
})
// Popusti se na karticama paketa prikazuju kao stavke (iz istih podataka)
for (const p of productPlans) {
  if (!p.features.some((f) => f.startsWith('Preko '))) {
    p.features = [p.features[0], ...tierLines(p).map((l) => l.charAt(0).toUpperCase() + l.slice(1)), ...p.features.slice(1)]
  }
}
/** Nazivi opcija: ["Bijela pozadina", "Pozadina u boji", "Styling s detaljima"] */
export const productOptions = productPlans.map((p) => p.name)
/** Popusti (jednaki za sve opcije): [{ over: 50, discount: 10 }, …] */
export const productTiers = productPlans[0].tiers
/** "od 5 € (≈ 10 KM) po proizvodu" */
export const productPhotoPrice = `od ${fromEur('product')}`
/** "bijela pozadina, pozadina u boji ili styling s detaljima · preko 50 proizvoda −10 % · preko 200 proizvoda −20 %" */
const lower = (s) => s.charAt(0).toLowerCase() + s.slice(1)
export const productPhotoTerms = [
  `${productOptions.slice(0, -1).map(lower).join(', ')} ili ${lower(productOptions.at(-1))}`,
  ...productTiers.map((t) => `preko ${t.over} proizvoda −${t.discount} %`),
].join(' · ')
export const productPhotoLine = `${productPhotoPrice} · ${productPhotoTerms}`
