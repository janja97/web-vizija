// ═══════════════════════════════════════════════════════════
// POPIS DIZAJNA QR CJENIKA
//
// Novi dizajn:
//   1. Kopirajte npr. Elegant.vue u NoviDizajn.vue i promijenite izgled (props su isti: menu, preview)
//   2. Dodajte jedan unos ispod (key mora biti jedinstven — sprema se u bazu)
//   3. Dizajn se automatski pojavljuje u adminu za odabir
// ═══════════════════════════════════════════════════════════

import { defineAsyncComponent } from 'vue'

export const themes = [
  {
    key: 'elegant',
    name: 'Elegantni',
    description: 'Svijetla pozadina, serifni naslovi — restorani, kafići, slastičarnice.',
    swatch: ['#F4F1EB', '#123D37', '#242725'],
    component: defineAsyncComponent(() => import('./Elegant.vue')),
  },
  {
    key: 'dark-bar',
    name: 'Tamni bar',
    description: 'Tamna pozadina sa zlatnim detaljima — barovi, lounge, koktel barovi.',
    swatch: ['#131514', '#D4A85A', '#F2EEE6'],
    component: defineAsyncComponent(() => import('./DarkBar.vue')),
  },
]

export const themeOf = (key) => themes.find((t) => t.key === key) || themes[0]
