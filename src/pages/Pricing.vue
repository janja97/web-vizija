<template>
  <WvPageHero
    eyebrow="Cjenik"
    title="Sve cijene <em>na jednom mjestu.</em>"
    lead="Fotografija, web stranice, web shopovi, održavanje i paketi foto + web. Uz svaku cijenu u eurima naveden je i približan iznos u KM."
    :crumbs="[{ name: 'Cjenik', path: '/cjenik' }]"
  >
    <template #actions>
      <router-link :to="{ path: '/kontakt' }" class="btn btn--primary">Zatraži ponudu <span class="arr">→</span></router-link>
    </template>
  </WvPageHero>

  <nav class="container toc" aria-label="Sekcije cjenika">
    <a v-for="s in sections" :key="s.key" :href="`#${s.key}`">{{ s.title }}</a>
  </nav>

  <section
    v-for="(s, i) in sections"
    :id="s.key"
    :key="s.key"
    class="section price-section"
    :class="{ 'bg-white': i % 2 === 0 }"
  >
    <div class="container">
      <WvSectionHead :eyebrow="s.eyebrow" :title="s.title" />
      <WvPricing :plans="pricing[s.key].plans" :service-key="pricing[s.key].serviceKey" :note="s.note" />
    </div>
  </section>

  <WvCtaBand title="Niste sigurni koji paket <em>vam treba?</em>" button="Zatraži ponudu" to="/kontakt" />
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvPricing from '../components/WvPricing.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { pricing, notes } from '../data/pricing'

// id sekcije = ključ grupe u paketi.json (na njih vode linkovi /cjenik#product, /cjenik#maintenance …)
const sections = [
  { key: 'product', eyebrow: 'Fotografija', note: notes.photo },
  { key: 'food', eyebrow: 'Fotografija', note: notes.photo },
  { key: 'studio', eyebrow: 'Fotografija', note: notes.photo },
  { key: 'web', eyebrow: 'Web', note: notes.web },
  { key: 'shop', eyebrow: 'Web', note: notes.web },
  { key: 'custom', eyebrow: 'Web', note: notes.web },
  { key: 'maintenance', eyebrow: 'Održavanje', note: notes.maintenance },
  { key: 'qr', eyebrow: 'QR cjenici', note: notes.qr },
  { key: 'bundles', eyebrow: 'Foto + web', note: notes.bundles },
].map((s) => ({ ...s, title: pricing[s.key].title }))
</script>

<style scoped>
.toc { display: flex; flex-wrap: wrap; gap: 0.45rem; padding-bottom: clamp(2rem, 4vw, 3rem); }
.toc a { display: inline-block; padding: 0.3rem 0.8rem; border: 1px solid var(--line-strong); border-radius: 100px; font-size: 0.8rem; color: var(--text); text-decoration: none; }
.toc a:hover { border-color: var(--petrol); color: var(--petrol); }
.price-section { scroll-margin-top: var(--header-h); }
</style>
