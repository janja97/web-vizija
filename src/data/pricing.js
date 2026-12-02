// ═══════════════════════════════════════════════════════════
// CJENICI — cijene se uređuju SAMO u src/data/paketi.json.
// Polja: price (EUR ili null = "Cijena po ponudi"), from ("od"), period: "month", monthly (mjesečna
// naknada uz postavljanje), secondary (manja kartica ispod), recommended ("Najčešće biran").
// NIKAD ne upisivati ništa iz internog cjenika (koeficijenti, popusti, cijene po fotki).
// Ova datoteka ih izlaže komponentama i daje pomoćne funkcije za tekstove
// (FAQ, SEO opisi, regionalne stranice), da cijena nikad ne bude upisana ručno.
//
// Interni cjenik (koeficijenti, popusti, cijene po fotki) NIJE ovdje — on je
// u mapi interno/ i u Supabase tablici internal_pricing (vidi samo admin).
// ═══════════════════════════════════════════════════════════

import paketi from './paketi.json'
import { formatNumber } from '../utils/image'

const { rates, notes: jsonNotes, updated, ...groups } = paketi

export const pricing = groups
export const notes = jsonNotes
export const EXTRA_HOURLY_RATE = rates.extraHour
export const YEARLY_MONTHS_PAID = rates.yearlyMonthsPaid

/** Paket po id-u: plan('product', 'start') */
export function plan(group, id) {
  const p = pricing[group]?.plans.find((x) => x.id === id)
  if (!p) throw new Error(`Nepostojeći paket: ${group}/${id}`)
  return p
}

/** "99 €" · "29 €/mj." */
export function eur(p) {
  return `${formatNumber(p.price)} €${p.period === 'month' ? '/mj.' : ''}`
}

/** Najniža cijena grupe (za "od X €" u tekstovima) */
export function fromPrice(group) {
  return Math.min(...pricing[group].plans.filter((p) => p.price != null).map((p) => p.price))
}
export const fromEur = (group) => `${formatNumber(fromPrice(group))} €`
