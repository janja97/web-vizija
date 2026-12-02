// Zajedničke funkcije za QR cjenike (javni prikaz, dizajni i admin).
//
// STRUKTURA SADRŽAJA (menus.content) — svi dizajni čitaju isti oblik:
// {
//   title, subtitle, note, currency: 'KM' | '€',
//   logo:  { path } | null,   cover: { path } | null,
//   categories: [{ id, name, description,
//     items: [{ id, name, description, size, price, image: { path } | { url } | null, available, tags?: string[] }] }],
//   info: { hours, address, phone, wifi_name, wifi_password, instagram }
// }

export const MENU_BUCKET = 'menus'

export function publicImageUrl(image) {
  if (image?.url) return image.url // vanjska slika (npr. primjeri cjenika)
  if (!image?.path) return ''
  return `${import.meta.env.VITE_SUPABASE_URL}/storage/v1/object/public/${MENU_BUCKET}/${image.path}`
}

/** 2.5 → "2,50 KM" */
export function formatPrice(price, currency = 'KM') {
  if (price === null || price === undefined || price === '') return ''
  const n = Number(price)
  if (Number.isNaN(n)) return String(price)
  const s = n.toLocaleString('hr-HR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })
  return currency === '€' ? `${s} €` : `${s} ${currency}`
}

/** "2,5" / "2.50" → 2.5 (ili null) */
export function parsePrice(text) {
  if (text === null || text === undefined) return null
  const t = String(text).trim().replace(/\s/g, '').replace(/(KM|€|eur)/gi, '').replace(',', '.')
  if (!t) return null
  const n = Number(t)
  return Number.isFinite(n) && n >= 0 ? Math.round(n * 100) / 100 : null
}

/** "Caffe Bar Mostar" → "caffe-bar-mostar" */
export function slugify(text) {
  return String(text || '')
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60)
}

export const uid = () => (crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2)}`)

export function emptyContent(name = '') {
  return {
    title: name,
    subtitle: 'Cjenik',
    note: 'Cijene su izražene s uključenim PDV-om.',
    currency: 'KM',
    logo: null,
    cover: null,
    categories: [
      { id: uid(), name: 'Topli napitci', description: '', items: [
        { id: uid(), name: 'Espresso', description: '', size: '', price: 2, image: null, available: true },
      ] },
    ],
    info: { hours: '', address: '', phone: '', wifi_name: '', wifi_password: '', instagram: '' },
  }
}

/** Popuni nedostajuća polja (za starije zapise) */
export function normalizeContent(c = {}) {
  const base = emptyContent()
  return {
    ...base,
    ...c,
    categories: (c.categories || []).map((cat) => ({
      id: cat.id || uid(), name: cat.name || '', description: cat.description || '',
      items: (cat.items || []).map((it) => ({
        id: it.id || uid(), name: it.name || '', description: it.description || '', size: it.size || '',
        price: it.price ?? null, image: it.image || null, available: it.available !== false,
        // oznake npr. 'Vegan', 'Hit', 'Novo', 'Preporuka' — prikazuju ih dizajni koji to podržavaju
        tags: Array.isArray(it.tags) ? it.tags : [],
      })),
    })),
    info: { ...base.info, ...(c.info || {}) },
  }
}

export const menuUrl = (slug) => `https://webvizija.com/meni/${slug}`
