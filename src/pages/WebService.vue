<template>
  <WvPageHero
    eyebrow="Web stranice i shopovi"
    :title="service.heroTitle"
    :lead="service.intro"
    :crumbs="[{ name: 'Web', path: '/web' }, { name: service.name, path: `/web/${service.slug}` }]"
  >
    <template #actions>
      <router-link v-if="plans.length" :to="`/cjenik#${service.planGroup}`" class="btn btn--primary">Paketi i cijene <span class="arr">→</span></router-link>
      <router-link :to="{ path: '/kontakt', query: { usluga: service.serviceKey } }" class="btn" :class="plans.length ? 'btn--ghost' : 'btn--primary'">Zatraži ponudu</router-link>
    </template>
  </WvPageHero>

  <!-- Značajke -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Što dobivate" title="Tehnička izvrsnost, <em>elegantan izgled.</em>" />
      <div class="features">
        <div v-for="(f, i) in service.features" :key="f.title" class="feature" v-reveal="i * 90">
          <span class="feature-num">0{{ i + 1 }}</span>
          <h3 class="feature-title">{{ f.title }}</h3>
          <p class="muted">{{ f.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Projekti -->
  <section v-if="related.length" class="section">
    <div class="container">
      <WvSectionHead eyebrow="Iz portfolija" :title="related.some((p) => p.demo) ? 'Primjer <em>našeg rada</em>' : 'Projekti za <em>stvarne klijente</em>'">
        <template #aside><router-link to="/portfolio" class="link-arrow">Cijeli portfolio <span class="arr">→</span></router-link></template>
      </WvSectionHead>
      <div class="project-grid">
        <WvProjectCard v-for="p in related" :key="p.slug" :project="p" />
      </div>
    </div>
  </section>

  <!-- Paketi -->
  <section v-if="plans.length" id="paketi" class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Paketi" title="Jasne cijene, <em>bez iznenađenja.</em>" />
      <WvPricing :plans="plans" :service-key="service.serviceKey" :note="notes.web" />
    </div>
  </section>

  <!-- Web aplikacije — individualna ponuda -->
  <section v-else class="section bg-white">
    <div class="container narrow-box" v-reveal>
      <p class="eyebrow">Individualna ponuda</p>
      <h2 class="h2 box-title">Svaka aplikacija je <em>drugačija.</em></h2>
      <p class="lead box-lead">Zato web aplikacije ne nudimo kao paket s fiksnom cijenom. Nakon besplatnog razgovora definiramo opseg, funkcionalnosti i faze razvoja te pripremamo detaljnu ponudu s rokovima.</p>
      <router-link :to="{ path: '/kontakt', query: { usluga: 'webapp' } }" class="btn btn--primary">Opišite svoju ideju <span class="arr">→</span></router-link>
    </div>
  </section>

  <!-- Upravljanje (cross-sell) -->
  <section class="section--tight">
    <div class="container upsell" v-reveal>
      <div>
        <p class="eyebrow">Nakon objave</p>
        <h2 class="h3 upsell-title">{{ service.slug === 'web-shopovi' ? 'Prepustite nam vođenje web shopa' : 'Održavanje i podrška nakon objave' }}</h2>
        <p class="muted">{{ service.slug === 'web-shopovi'
          ? `Održavanje od ${fromEur('maintenance')} — a uz paket Standard unosimo i proizvode, cijene i akcije te šaljemo mjesečni izvještaj.`
          : `Ažuriranja, sigurnosne kopije, hosting i manje izmjene — paketi tehničkog održavanja od ${fromEur('maintenance')}.` }}</p>
      </div>
      <router-link to="/upravljanje" class="link-arrow">Paketi održavanja <span class="arr">→</span></router-link>
    </div>
  </section>

  <WvCtaBand :title="`Razgovarajmo o vašem <em>projektu.</em>`" button="Zatraži ponudu" :to="{ path: '/kontakt', query: { usluga: service.serviceKey } }" />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvPricing from '../components/WvPricing.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { webServices } from '../data/services'
import { pricing, notes, fromEur } from '../data/pricing'
import { publicProjects } from '../data/portfolio'

const route = useRoute()
const service = computed(() => webServices.find((s) => s.slug === route.meta.slug))
const plans = computed(() => pricing[service.value.planGroup]?.plans || [])
const related = computed(() => publicProjects.filter((p) => p.category === service.value.projectCategory).slice(0, 4))
</script>

<style scoped>
.features { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; }
.feature { border-top: 1px solid var(--line-strong); padding-top: 1.5rem; }
.feature-num { font-family: var(--font-serif); font-style: italic; font-size: 1.3rem; color: var(--petrol); }
.feature-title { margin: 1rem 0 0.6rem; font-size: 1.45rem; line-height: 1.2; }
.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }
.narrow-box { max-width: calc(var(--container-narrow) + 2 * var(--gutter)); }
.box-title { margin-top: 1rem; }
.box-lead { margin: 1.4rem 0 2.2rem; }
.upsell { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 1.5rem 3rem; padding-top: 2rem; padding-bottom: 2rem; border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.upsell > div { flex: 1 1 420px; }
.upsell-title { margin: 0.8rem 0 0.5rem; }
@media (max-width: 1000px) { .features { grid-template-columns: 1fr 1fr; } }
@media (max-width: 760px) { .project-grid { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .features { grid-template-columns: 1fr; } }
</style>
