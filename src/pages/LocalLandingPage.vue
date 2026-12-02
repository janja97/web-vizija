<template>
  <WvPageHero
    :eyebrow="market.eyebrow"
    :title="market.heroTitleHtml"
    :lead="market.heroDesc"
    :image="images.serumAmber"
    :crumbs="[{ name: market.introHeading, path: `/${market.slug}` }]"
  >
    <template #actions>
      <router-link to="/kontakt" class="btn btn--primary">Zatraži ponudu <span class="arr">→</span></router-link>
      <router-link to="/portfolio" class="btn btn--ghost">Pogledaj portfolio</router-link>
    </template>
  </WvPageHero>

  <!-- Lokalni uvod -->
  <section class="section bg-white">
    <div class="container local">
      <h2 class="h2" v-reveal>{{ market.introHeading }}</h2>
      <div class="local-body" v-reveal="120">
        <p v-for="(p, i) in market.introParagraphs" :key="i">{{ p }}</p>
        <ul class="cities" role="list" aria-label="Gradovi">
          <li v-for="city in market.cities" :key="city">{{ city }}</li>
        </ul>
        <p class="others">
          Radimo i za klijente u:
          <template v-for="(m, i) in otherMarkets" :key="m.key">
            <router-link :to="`/${m.slug}`">{{ m.country }}</router-link><span v-if="i < otherMarkets.length - 1">, </span>
          </template>
        </p>
      </div>
    </div>
  </section>

  <!-- Tri područja -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Usluge" title="Web stranice i fotografiranje proizvoda — <em>iz jednog studija.</em>" />
      <div class="areas">
        <router-link v-for="(a, i) in areas" :key="a.to" :to="a.to" class="area hover-zoom" v-reveal="i * 100">
          <div class="media area-media"><WvImage :image="a.image" sizes="(max-width: 900px) 100vw, 33vw" /></div>
          <h3 class="h3 area-title">{{ a.title }}</h3>
          <p class="muted">{{ a.text }}</p>
          <p class="area-price">{{ a.price }}</p>
        </router-link>
      </div>
    </div>
  </section>

  <!-- Projekti -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Portfolio" title="Odabrani <em>projekti</em>">
        <template #aside><router-link to="/portfolio" class="link-arrow">Cijeli portfolio <span class="arr">→</span></router-link></template>
      </WvSectionHead>
      <div class="project-grid">
        <WvProjectCard v-for="p in featured" :key="p.slug" :project="p" />
      </div>
    </div>
  </section>

  <!-- Cjenik web stranica (samo gdje je uključen, npr. Mostar) -->
  <section v-if="market.showWebPricing" class="section">
    <div class="container">
      <WvSectionHead
        eyebrow="Cijene"
        title="Koliko košta izrada web stranice <em>u Mostaru?</em>"
        :lead="`Jasne polazne cijene bez iznenađenja. Uz web stranicu možete dodati i profesionalno fotografiranje proizvoda — paketi od ${fromEur('product')}.`"
      />
      <WvPricing :plans="pricing.web.plans.slice(0, 2)" service-key="website" :note="notes.web" />
      <p class="pricing-links">
        <router-link to="/fotografija/product#paketi" class="link-arrow">Paketi fotografiranja proizvoda <span class="arr">→</span></router-link>
        <router-link to="/web/web-shopovi" class="link-arrow">Izrada web shopa <span class="arr">→</span></router-link>
      </p>
    </div>
  </section>

  <WvProcess :bg="market.showWebPricing ? 'bg-white' : ''" />
  <WvFaq v-if="market.faqKey" :items="faq[market.faqKey]" />
  <WvCtaBand />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvImage from '../components/WvImage.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvProcess from '../components/WvProcess.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import WvPricing from '../components/WvPricing.vue'
import WvFaq from '../components/WvFaq.vue'
import { pricing, notes, fromEur } from '../data/pricing'
import { faq } from '../data/faq'
import { markets, countryList } from '../data/markets'
import { images } from '../data/images'
import { publicProjects } from '../data/portfolio'

const route = useRoute()
const market = computed(() => markets[route.meta.marketKey])
const otherMarkets = computed(() => countryList.filter((m) => m.key !== route.meta.marketKey))
const featured = publicProjects.filter((p) => p.featured).slice(0, 4)

// Prioritet: izrada web stranica i fotografiranje proizvoda
const areas = [
  { to: '/web/web-stranice', title: 'Izrada web stranica', text: 'Poslovne web stranice po mjeri — brze, responzivne, optimizirane za Google i jednostavne za samostalno uređivanje.', price: `Od ${fromEur('web')}`, image: images.laptopWhite },
  { to: '/fotografija/product', title: 'Fotografiranje proizvoda', text: 'Produktna fotografija u studiju za web shopove, kataloge i društvene mreže — čista pozadina ili kreativni styling.', price: `Paketi od ${fromEur('product')}`, image: images.serumBottles },
  { to: '/upravljanje', title: 'Održavanje i vođenje web shopa', text: 'Ažuriranja, sigurnost, unos proizvoda, cijene, akcije i mjesečni izvještaji — dok se vi bavite poslom.', price: `Od ${fromEur('maintenance')} mjesečno`, image: images.studioDriftwood },
]
</script>

<style scoped>
.pricing-links { display: flex; flex-wrap: wrap; gap: 1rem 2.5rem; margin-top: 2rem; }
.local { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.local-body { display: grid; gap: 1.2rem; color: var(--text-soft); font-size: 1.02rem; }
.cities { list-style: none; display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 0.5rem; }
.cities li { padding: 0.35rem 0.9rem; border: 1px solid var(--line-strong); border-radius: 100px; font-size: 0.82rem; color: var(--charcoal); }
.others { font-size: 0.9rem; }
.others a { color: var(--petrol); }

.areas { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(1.5rem, 3vw, 2.5rem); }
.area { display: grid; gap: 0.7rem; align-content: start; text-decoration: none; color: inherit; }
.area-media { aspect-ratio: 4 / 5; margin-bottom: 0.7rem; }
.area-title { transition: color var(--t-fast); }
.area:hover .area-title { color: var(--petrol); }
.area-price { font-family: var(--font-serif); font-style: italic; font-size: 1.15rem; color: var(--petrol); }

.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }

@media (max-width: 900px) {
  .local, .areas, .project-grid { grid-template-columns: 1fr; }
  .area-media { aspect-ratio: 16 / 10; }
}
</style>
