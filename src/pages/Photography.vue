<template>
  <WvPageHero
    eyebrow="Fotografija · Studio Mostar"
    title="Fotografija koja vaš brend čini <em>nezaboravnim.</em>"
    lead="Produktna, tematska i fotografija hrane — svjetlo, kompozicija i obrada u jednom prepoznatljivom potpisu. Pogledajte radove i cijene."
    :crumbs="[{ name: 'Fotografija', path: '/fotografija' }]"
  >
    <template #actions>
      <a href="#radovi" class="btn btn--primary">Pogledajte radove <span class="arr">→</span></a>
      <a href="#cijene" class="btn btn--ghost">Cijene</a>
    </template>
  </WvPageHero>

  <!-- RADOVI — vlastite fotografije iz src/assets/foto/<kategorija>/ -->
  <section id="radovi" class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="Portfolio"
        :title="hasOwnPhotos ? 'Naši <em>radovi.</em>' : 'Smjer i <em>estetika.</em>'"
        :lead="hasOwnPhotos ? '' : 'Vlastiti foto portfolio upravo pripremamo. Do tada: ovako zamišljamo vašu fotografiju — prikazane fotografije su ilustracije (Pexels).'"
      />

      <div v-if="tabs.length > 1" class="tabs" role="tablist" aria-label="Vrsta fotografije">
        <button
          v-for="t in tabs" :key="t.key" type="button" role="tab" class="tab"
          :class="{ 'is-active': active === t.key }" :aria-selected="active === t.key" @click="active = t.key"
        >
          {{ t.label }} <span class="tab-count">{{ t.items.length }}</span>
        </button>
      </div>

      <WvGallery :key="active" :items="shown" />
    </div>
  </section>

  <!-- CIJENE -->
  <section id="cijene" class="section">
    <div class="container">
      <WvSectionHead
        eyebrow="Cijene"
        title="Jasne cijene, <em>bez iznenađenja.</em>"
        lead="Cijene uključuju PDV. Za veće količine, nakit, staklo i zahtjevnije snimanje šaljemo individualnu ponudu."
      />

      <div class="price-block">
        <div class="price-head">
          <h3 class="h3">Produktna i tematska fotografija</h3>
          <p class="muted">Cijena po proizvodu — čista pozadina za web shop ili styling s rekvizitima za kampanje.</p>
          <router-link to="/fotografija/product" class="link-arrow">Više o produktnoj fotografiji <span class="arr">→</span></router-link>
        </div>
        <WvPricing :plans="pricing.product.plans" service-key="product" />
      </div>

      <div class="price-block">
        <div class="price-head">
          <h3 class="h3">Fotografija hrane</h3>
          <p class="muted">Paketi za restorane, kafiće i pekare — jela, pića i ambijent.</p>
          <router-link to="/fotografija/food" class="link-arrow">Više o fotografiji hrane <span class="arr">→</span></router-link>
        </div>
        <WvPricing :plans="pricing.food.plans" service-key="food" :note="notes.photo" />
      </div>
    </div>
  </section>

  <WvFaq :items="faq.photo" bg="bg-white" />
  <WvCtaBand title="Spremni za fotografiranje? <em>Dogovorimo termin.</em>" button="Zatraži termin" :to="{ path: '/kontakt', query: { usluga: 'product' } }" />
</template>

<script setup>
import { computed, ref } from 'vue'
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvGallery from '../components/WvGallery.vue'
import WvPricing from '../components/WvPricing.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { pricing, notes } from '../data/pricing'
import { inspiration } from '../data/portfolio'
import { photoGroups, hasOwnPhotos } from '../data/photoPortfolio'
import { faq } from '../data/faq'

const toItems = (photos) => photos.map((ph) => ({ image: { src: ph.src, alt: ph.alt } }))

// Vlastite fotografije po kategoriji (+ "Sve"); dok ih nema — jasno označene ilustracije
const tabs = hasOwnPhotos
  ? [
      { key: 'sve', label: 'Sve', items: toItems(photoGroups.flatMap((g) => g.photos)) },
      ...photoGroups.map((g) => ({ key: g.key, label: g.label, items: toItems(g.photos) })),
    ]
  : [{ key: 'sve', label: 'Sve', items: inspiration.slice(0, 12).map((i) => ({ image: i.image })) }]

const active = ref('sve')
const shown = computed(() => (tabs.find((t) => t.key === active.value) || tabs[0]).items)
</script>

<style scoped>
.tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: clamp(1.5rem, 3vw, 2.5rem); }
.tab {
  display: inline-flex; align-items: center; gap: 0.5rem; padding: 0.5rem 1.1rem;
  border: 1px solid var(--line-strong); border-radius: 100px; background: transparent;
  font: inherit; font-size: 0.88rem; color: var(--text); cursor: pointer;
  transition: background var(--t-fast), color var(--t-fast), border-color var(--t-fast);
}
.tab:hover { border-color: var(--petrol); }
.tab.is-active { background: var(--petrol); border-color: var(--petrol); color: var(--ivory); }
.tab-count { font-size: 0.72rem; opacity: 0.65; }

.price-block { display: grid; grid-template-columns: 1fr 2.4fr; gap: clamp(2rem, 4vw, 4rem); align-items: start; }
.price-block + .price-block { margin-top: clamp(3.5rem, 7vw, 6rem); padding-top: clamp(3.5rem, 7vw, 6rem); border-top: 1px solid var(--line); }
.price-head { display: flex; flex-direction: column; gap: 0.9rem; align-items: flex-start; position: sticky; top: calc(var(--header-h) + 2rem); }

@media (max-width: 1000px) {
  .price-block { grid-template-columns: 1fr; }
  .price-head { position: static; }
}
</style>
