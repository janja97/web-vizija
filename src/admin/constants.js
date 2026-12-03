// Zajedničke vrijednosti za admin (moraju odgovarati CHECK ograničenjima u supabase/schema.sql)

export const sessionTypes = [
  { key: 'product', label: 'Proizvodi', color: '#123D37' },
  { key: 'food', label: 'Hrana', color: '#8a5a2b' },
  { key: 'christmas', label: 'Božić', color: '#9b3a2a' },
  { key: 'easter', label: 'Uskrs', color: '#7a8f3c' },
  { key: 'birthday', label: 'Rođendan', color: '#7b4f8c' },
  { key: 'studio', label: 'Studio — ostalo', color: '#3f6f8f' },
  { key: 'other', label: 'Ostalo', color: '#6d706c' },
]
export const typeOf = (key) => sessionTypes.find((t) => t.key === key) || sessionTypes[sessionTypes.length - 1]

export const statuses = [
  { key: 'planned', label: 'Planirano', pill: '' },
  { key: 'confirmed', label: 'Potvrđeno', pill: 'pill--ok' },
  { key: 'done', label: 'Završeno', pill: 'pill--off' },
  { key: 'cancelled', label: 'Otkazano', pill: 'pill--danger' },
]
export const statusOf = (key) => statuses.find((s) => s.key === key) || statuses[0]

// Razlozi blokade u kalendaru (blocked_times.reason)
export const blockReasons = [
  { key: 'closed', label: 'Ne radimo', color: '#6b625a' },
  { key: 'busy', label: 'Zauzeto', color: '#9a5b3c' },
  { key: 'vacation', label: 'Godišnji odmor', color: '#4a7391' },
  { key: 'other', label: 'Ostalo', color: '#7d7f7b' },
]
export const reasonOf = (key) => blockReasons.find((r) => r.key === key) || blockReasons[blockReasons.length - 1]

export const weekdays = ['Pon', 'Uto', 'Sri', 'Čet', 'Pet', 'Sub', 'Ned']
export const months = ['Siječanj', 'Veljača', 'Ožujak', 'Travanj', 'Svibanj', 'Lipanj', 'Srpanj', 'Kolovoz', 'Rujan', 'Listopad', 'Studeni', 'Prosinac']

const pad = (n) => String(n).padStart(2, '0')

/** Date → 'YYYY-MM-DD' (lokalno vrijeme) */
export const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
/** Date → 'HH:MM' (lokalno vrijeme) */
export const hm = (d) => `${pad(d.getHours())}:${pad(d.getMinutes())}`

export const fmtDate = (v) =>
  v ? new Date(v.length === 10 ? `${v}T12:00:00` : v).toLocaleDateString('hr-HR', { day: 'numeric', month: 'long', year: 'numeric' }) : ''
export const fmtDateTime = (v) =>
  v ? new Date(v).toLocaleString('hr-HR', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : ''
export const fmtSize = (b) =>
  !b ? '' : b > 1048576 ? `${(b / 1048576).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`

/** Hrvatska množina: plural(1,'fotografija','fotografije','fotografija') */
export function plural(n, one, few, many) {
  const m10 = n % 10, m100 = n % 100
  if (m10 === 1 && m100 !== 11) return `${n} ${one}`
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return `${n} ${few}`
  return `${n} ${many}`
}

export const galleryUrl =(token) => `${window.location.origin}/galerija/${token}`
