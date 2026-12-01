// Zajednička logika za sve dizajne cjenika (podaci, kategorije, skok na kategoriju).
import { computed } from 'vue'
import { normalizeContent } from '../menuUtils'

export function useMenuTheme(props) {
  const c = computed(() => normalizeContent(props.menu.content))
  // Prazne kategorije se ne prikazuju gostima
  const cats = computed(() => c.value.categories.filter((cat) => cat.name && cat.items.some((it) => it.name)).map((cat) => ({
    ...cat, items: cat.items.filter((it) => it.name),
  })))
  const info = computed(() => c.value.info)
  const instagramHandle = computed(() => {
    const v = (info.value.instagram || '').trim()
    return v ? `@${v.replace(/^https?:\/\/(www\.)?instagram\.com\//, '').replace(/^@/, '').replace(/\/$/, '')}` : ''
  })
  const instagramUrl = computed(() => `https://www.instagram.com/${instagramHandle.value.slice(1)}/`)

  function jump(id) {
    const el = document.getElementById(`cat-${id}`)
    if (!el) return
    // U okviru mobitela (pregled u adminu / stranica s primjerima) skrolaj samo okvir, ne cijelu stranicu
    const box = el.closest('[data-menu-scroll]')
    if (box) {
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop - 60
      box.scrollTo({ top, behavior: 'smooth' })
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return { c, cats, info, instagramHandle, instagramUrl, jump }
}
