<template>
  <WvPageHero
    eyebrow="Fotografija · Studio Mostar"
    title="Fotografija koja vaš brend čini <em>nezaboravnim.</em>"
    lead="Fotografija proizvoda za web shopove i kataloge, fotografija hrane za restorane i kafiće te tematska studijska fotografiranja za posebne prigode — svjetlo, kompozicija i obrada u jednom prepoznatljivom potpisu."
    :image="images.perfumeGlass"
    :crumbs="[{ name: 'Fotografija', path: '/fotografija' }]"
  >
    <template #actions>
      <a href="#cjenik" class="btn btn--primary">Pogledaj pakete <span class="arr">→</span></a>
      <router-link :to="{ path: '/kontakt', query: { usluga: 'product' } }" class="btn btn--ghost">Zatraži ponudu</router-link>
    </template>
  </WvPageHero>

  <!-- Uvod -->
  <section class="section--tight bg-white">
    <div class="container intro-grid">
      <p class="intro-quote" v-reveal>„Dobra fotografija ne prikazuje samo proizvod — ona prenosi osjećaj koji kupac želi imati.”</p>
      <div class="intro-text" v-reveal="120">
        <p>Kupci danas odlučuju u nekoliko sekundi, najčešće na ekranu mobitela. Zato fotografiji pristupamo kao dijelu prodaje, a ne samo ukrasu: planiramo kompoziciju, svjetlo i styling prema tome gdje će se fotografija koristiti — u web shopu, katalogu, jelovniku ili kampanji.</p>
        <p>Budući da izrađujemo i web stranice i web shopove, fotografije isporučujemo u formatima koji se odmah uklapaju u vaš digitalni nastup.</p>
      </div>
    </div>
  </section>

  <!-- Kategorije -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Područja" title="Tri vrste fotografije, <em>jedan potpis.</em>" />
      <div class="cat-rows">
        <article v-for="(cat, i) in photoCategories" :key="cat.slug" class="cat-row" :class="{ 'cat-row--flip': i % 2 }">
          <router-link :to="`/fotografija/${cat.slug}`" class="cat-media media hover-zoom" v-reveal :aria-label="cat.name">
            <WvImage :image="cat.image" sizes="(max-width: 900px) 100vw, 55vw" />
            <span class="badge-stock">Ilustracija</span>
          </router-link>
          <div class="cat-text" v-reveal="120">
            <p class="cat-num">0{{ i + 1 }} — {{ cat.short }}</p>
            <h3 class="h2 cat-title">{{ cat.name }}</h3>
            <p class="lead cat-lead">{{ cat.teaser }}</p>
            <ul class="cat-ideal" role="list">
              <li v-for="item in cat.idealFor.slice(0, 4)" :key="item">{{ item }}</li>
            </ul>
            <p class="cat-price">Paketi od <strong>{{ fromEur(cat.slug) }}</strong></p>
            <router-link :to="`/fotografija/${cat.slug}`" class="link-arrow">Istražite {{ cat.name.toLowerCase() }} <span class="arr">→</span></router-link>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- Galerija -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="Galerija"
        title="Smjer i <em>estetika</em>"
        lead="Ovako zamišljamo vašu fotografiju: prirodno svjetlo, čiste kompozicije i topli, neutralni tonovi. Prikazane fotografije su privremene ilustracije s Pexelsa dok pripremamo vlastiti foto portfolio."
      />
      <WvGallery :items="galleryItems" />
    </div>
  </section>

  <!-- Cjenik -->
  <section id="cjenik" class="section">
    <div class="container">
      <WvSectionHead eyebrow="Cjenik" title="Paketi <em>fotografiranja</em>" lead="Odaberite vrstu fotografije i paket koji odgovara vašim potrebama. Svi paketi uključuju profesionalnu obradu i digitalnu isporuku." />
      <div class="tabs" role="tablist" aria-label="Vrste fotografije">
        <button
          v-for="cat in photoCategories"
          :key="cat.slug"
          type="button"
          role="tab"
          class="tab"
          :class="{ 'is-active': activePricing === cat.slug }"
          :aria-selected="activePricing === cat.slug"
          @click="activePricing = cat.slug"
        >{{ cat.name }}</button>
      </div>
      <div v-for="cat in photoCategories" v-show="activePricing === cat.slug" :key="cat.slug" role="tabpanel">
        <WvPricing :plans="pricing[cat.slug].plans" :service-key="cat.serviceKey" :extras="pricing[cat.slug].extras" :note="notes.photo" />
      </div>
    </div>
  </section>

  <WvFaq :items="faq.photo" bg="bg-white" />
  <WvCtaBand title="Spremni za fotografiranje? <em>Dogovorimo termin.</em>" button="Zatraži termin" :to="{ path: '/kontakt', query: { usluga: 'product' } }" />
</template>

<script setup>
import { ref } from 'vue'
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvImage from '../components/WvImage.vue'
import WvGallery from '../components/WvGallery.vue'
import WvPricing from '../components/WvPricing.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { images } from '../data/images'
import { photoCategories } from '../data/services'
import { pricing, notes, fromEur } from '../data/pricing'
import { inspiration } from '../data/portfolio'
import { faq } from '../data/faq'

const activePricing = ref('product')

// Miješana galerija iz svih kategorija (svaka treća iz druge kategorije)
const byCat = (c) => inspiration.filter((i) => i.category === c)
const [p, f, s] = [byCat('product'), byCat('food'), byCat('studio')]
const galleryItems = Array.from({ length: 4 }).flatMap((_, i) => [p[i], f[i], s[i]]).filter(Boolean).map((i) => ({ image: i.image }))
</script>

<style scoped>
.intro-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.intro-quote { font-family: var(--font-serif); font-size: clamp(1.7rem, 2.8vw, 2.4rem); font-style: italic; line-height: 1.25; color: var(--petrol); }
.intro-text { display: grid; gap: 1.2rem; color: var(--text-soft); font-size: 1.02rem; }

.cat-rows { display: grid; gap: clamp(4rem, 9vw, 8rem); }
.cat-row { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: clamp(2rem, 6vw, 6rem); align-items: center; }
.cat-row--flip .cat-media { order: 2; }
.cat-media { aspect-ratio: 5 / 4; display: block; }
.cat-num { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-faint); }
.cat-title { margin-top: 1rem; }
.cat-lead { margin-top: 1.2rem; }
.cat-ideal { list-style: none; margin: 1.8rem 0; display: grid; gap: 0.5rem; }
.cat-ideal li { padding-left: 1.4rem; position: relative; font-size: 0.93rem; }
.cat-ideal li::before { content: ''; position: absolute; left: 0; top: 0.75em; width: 0.8rem; height: 1px; background: var(--petrol); }
.cat-price { margin-bottom: 1.4rem; font-size: 0.95rem; color: var(--text-soft); }
.cat-price strong { font-family: var(--font-serif); font-size: 1.5rem; font-weight: 400; color: var(--charcoal); }

@media (max-width: 900px) {
  .intro-grid, .cat-row { grid-template-columns: 1fr; }
  .cat-row--flip .cat-media { order: 0; }
}
</style>
