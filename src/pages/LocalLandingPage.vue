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
      <WvSectionHead eyebrow="Usluge" title="Fotografija, web i upravljanje — <em>iz jednog studija.</em>" />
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

  <WvProcess />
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
import { markets, countryList } from '../data/markets'
import { images } from '../data/images'
import { publicProjects } from '../data/portfolio'

const route = useRoute()
const market = computed(() => markets[route.meta.marketKey])
const otherMarkets = computed(() => countryList.filter((m) => m.key !== route.meta.marketKey))
const featured = publicProjects.filter((p) => p.featured).slice(0, 4)

const areas = [
  { to: '/fotografija', title: 'Fotografija', text: 'Fotografija proizvoda za web shopove, fotografija hrane za restorane i tematska studijska fotografiranja.', price: 'Paketi od 35 €', image: images.croissants },
  { to: '/web', title: 'Web & E-commerce', text: 'Poslovne web stranice, web shopovi i web aplikacije po mjeri — brzi, responzivni i optimizirani za Google.', price: 'Web stranice od 350 € · web shopovi od 1.200 €', image: images.laptopWhite },
  { to: '/upravljanje', title: 'Održavanje i upravljanje', text: 'Tehničko održavanje, unos proizvoda, cijene, zalihe, akcije, SEO i mjesečni izvještaji.', price: 'Od 39 € mjesečno', image: images.studioDriftwood },
]
</script>

<style scoped>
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
