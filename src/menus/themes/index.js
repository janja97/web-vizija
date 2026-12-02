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
  {
    key: 'modern',
    name: 'Moderni',
    description: 'Velika fotografija, numerirane kategorije, moderni font — specialty kafići, bistroi.',
    swatch: ['#EDE8E1', '#C0532B', '#1E1C1A'],
    component: defineAsyncComponent(() => import('./Modern.vue')),
  },
  {
    key: 'pastel',
    name: 'Pastelni',
    description: 'Zaobljene kartice s fotografijama, pastelne boje — slastičarnice, pekare, brunch.',
    swatch: ['#FFF7F2', '#F6C9CF', '#CFE5DA'],
    component: defineAsyncComponent(() => import('./Pastel.vue')),
  },
  {
    key: 'brunch',
    name: 'Brunch bar',
    description: 'Topla krem pozadina, zaobljene kartice s fotografijama i oznakama (Vegan, Hit) — brunch barovi, kafići s hranom.',
    swatch: ['#FFF4E6', '#E2542C', '#F7B538'],
    component: defineAsyncComponent(() => import('./Brunch.vue')),
  },
  {
    key: 'konoba',
    name: 'Konoba',
    description: 'Ploča s kredom, rukopisni naslovi, drvo i kamen, preporuke kuhara — rustikalne konobe i taverne.',
    swatch: ['#1F2421', '#E3B04B', '#5A3D27'],
    component: defineAsyncComponent(() => import('./Konoba.vue')),
  },
  {
    key: 'mediteran',
    name: 'Mediteran',
    description: 'Fotografija u luku, centrirani klasični jelovnik — konobe, restorani, primorje.',
    swatch: ['#F3EEE4', '#1F3A5F', '#C2643A'],
    component: defineAsyncComponent(() => import('./Mediteran.vue')),
  },
]

export const themeOf = (key) => themes.find((t) => t.key === key) || themes[0]
