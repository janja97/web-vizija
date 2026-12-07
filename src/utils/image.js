// Pomoćne funkcije za responzivne slike iz registra (src/data/images.js)

const DEFAULT_WIDTHS = [400, 600, 800, 1200, 1600, 2000]

export function imageUrl(image, width = 1200) {
  if (!image) return ''
  if (image.provider === 'pexels') {
    return `https://images.pexels.com/photos/${image.id}/pexels-photo-${image.id}.jpeg?auto=compress&cs=tinysrgb&w=${width}`
  }
  return image.src
}

export function imageSrcset(image, widths = DEFAULT_WIDTHS) {
  if (!image) return undefined
  if (image.provider === 'pexels') return widths.map((w) => `${imageUrl(image, w)} ${w}w`).join(', ')
  if (image.srcset) return Object.entries(image.srcset).map(([w, src]) => `${src} ${w}w`).join(', ')
  return undefined
}

/** Formatira iznos u eurima: 1200 → "1.200", 4.5 → "4,50" (centi samo kad ih ima) */
export function formatNumber(n) {
  const cents = Math.round(n * 100) % 100
  const whole = String(cents ? Math.floor(n) : Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return cents ? `${whole},${String(cents).padStart(2, '0')}` : whole
}

/** Približni iznos u KM (fiksni tečaj 1 EUR = 1,95583 BAM), zaokružen na cijeli broj */
export const EUR_TO_BAM = 1.95583
export function toBam(eur) {
  return formatNumber(Math.round(eur * EUR_TO_BAM))
}
