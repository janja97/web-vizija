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

  <!-- Problem → rješenje (web aplikacije) -->
  <section v-if="service.problemSolution" class="section">
    <div class="container">
      <WvSectionHead eyebrow="Problem → rješenje" title="Što aplikacija <em>rješava</em>" />
      <ol class="ps" role="list">
        <li v-for="(r, i) in service.problemSolution" :key="r.problem" class="ps-row" v-reveal="i * 90">
          <p class="ps-problem"><span class="ps-label">Problem</span>{{ r.problem }}</p>
          <span class="ps-arrow" aria-hidden="true">→</span>
          <p class="ps-solution"><span class="ps-label">Rješenje</span>{{ r.solution }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Isprobajte: interaktivni demoi (web aplikacije) -->
  <section v-if="service.demos" id="isprobajte" class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="Isprobajte"
        title="Aplikacija se vidi <em>tek u radu.</em>"
        lead="Dva mala demoa koja možete kliknuti odmah, bez prijave. Ništa se ne sprema i ne šalje."
      />
      <div class="demos">
        <div class="demo-col">
          <h3 class="h3 demo-title">Kartica vjernosti</h3>
          <p class="muted demo-lead">Gost skuplja pečate na mobitelu umjesto na papiru.</p>
          <WvLoyaltyDemo />
          <router-link to="/portfolio/kartica-vjernosti" class="link-arrow demo-link">Pogledaj projekt <span class="arr">→</span></router-link>
        </div>
        <div class="demo-col">
          <h3 class="h3 demo-title">Rezervacija termina</h3>
          <p class="muted demo-lead">Gost sam bira dan i slobodan termin, vi ga vidite u kalendaru.</p>
          <WvBookingDemo />
          <router-link :to="`/cjenik#${service.planGroup}`" class="link-arrow demo-link">Booking sustav — cijena <span class="arr">→</span></router-link>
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
import WvLoyaltyDemo from '../components/WvLoyaltyDemo.vue'
import WvBookingDemo from '../components/WvBookingDemo.vue'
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
/* Problem → rješenje */
.ps { display: grid; gap: 1rem; padding: 0; list-style: none; }
.ps-row { display: grid; grid-template-columns: 1fr auto 1fr; gap: 1.2rem; align-items: stretch; }
.ps-problem, .ps-solution { display: grid; gap: 0.4rem; align-content: start; padding: 1.3rem 1.5rem; border: 1px solid var(--line); line-height: 1.5; }
.ps-problem { background: var(--white); color: var(--text-soft); }
.ps-solution { background: var(--petrol); color: var(--ivory); border-color: var(--petrol); }
.ps-label { font-size: 0.65rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; opacity: 0.7; }
.ps-arrow { align-self: center; font-size: 1.5rem; color: var(--petrol); }
/* Demoi */
.demos { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 6vw, 5rem); align-items: start; }
.demo-col { display: grid; gap: 1rem; justify-items: center; text-align: center; }
.demo-lead { margin-top: -0.4rem; margin-bottom: 0.6rem; }
.demo-link { margin-top: 0.5rem; }
.demo-col :deep(.booking) { text-align: left; }
@media (max-width: 900px) { .demos { grid-template-columns: 1fr; } }
@media (max-width: 700px) {
  .ps-row { grid-template-columns: 1fr; gap: 0.3rem; }
  .ps-arrow { justify-self: center; transform: rotate(90deg); }
}
@media (max-width: 1000px) { .features { grid-template-columns: 1fr 1fr; } }
@media (max-width: 760px) { .project-grid { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .features { grid-template-columns: 1fr; } }
</style>
