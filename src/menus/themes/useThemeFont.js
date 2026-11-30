// Učitava Google font samo za dizajn koji ga koristi (jednom po stranici).
export function useThemeFont(family) {
  if (typeof document === 'undefined') return
  const href = `https://fonts.googleapis.com/css2?family=${family}&display=swap`
  if (document.querySelector(`link[data-theme-font="${family}"]`)) return
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = href
  link.dataset.themeFont = family
  document.head.appendChild(link)
}
