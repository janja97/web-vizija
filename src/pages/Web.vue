<template>
  <WvPageHero
    eyebrow="Web stranice i shopovi"
    title="Web stranice i web shopovi koji <em>rade za vas.</em>"
    lead="Od poslovnih web stranica do naprednih web shopova i aplikacija — razvijamo brza, elegantna i SEO optimizirana digitalna rješenja prilagođena vašem poslovanju."
    :crumbs="[{ name: 'Web', path: '/web' }]"
  >
    <template #actions>
      <router-link to="/web/web-stranice" class="btn btn--primary">Web stranice <span class="arr">→</span></router-link>
      <router-link to="/web/web-shopovi" class="btn btn--ghost">Web shopovi</router-link>
    </template>
  </WvPageHero>

  <!-- Usluge -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Usluge" title="Što <em>trebate?</em>" lead="Odaberite vrstu weba — na njegovoj stranici su paketi, što dobivate i cijene." />
      <div class="services">
        <router-link v-for="(s, i) in webServices" :key="s.slug" :to="`/web/${s.slug}`" class="service" v-reveal="i * 100">
          <span class="service-num">0{{ i + 1 }}</span>
          <h2 class="service-title">{{ s.name }}</h2>
          <p class="muted">{{ s.teaser }}</p>
          <ul class="dash-list service-list" role="list">
            <li v-for="f in s.features.slice(0, 3)" :key="f.title">{{ f.title }}</li>
          </ul>
          <p class="service-price">{{ priceOf(s) }}</p>
          <span class="link-arrow">Paketi i detalji <span class="arr">→</span></span>
        </router-link>
      </div>
      <p class="services-note">Cijene su polazne i uključuju PDV — konačna ponuda ovisi o opsegu projekta. Svi webovi su responzivni i SEO optimizirani.</p>
    </div>
  </section>

  <!-- Projekti -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Odabrani radovi" title="Projekti za <em>stvarne klijente</em>">
        <template #aside><router-link to="/portfolio?kategorija=web" class="link-arrow">Svi web projekti <span class="arr">→</span></router-link></template>
      </WvSectionHead>
      <div class="project-grid">
        <WvProjectCard v-for="p in featured" :key="p.slug" :project="p" />
      </div>
    </div>
  </section>

  <WvFaq :items="faq.web" />
  <WvCtaBand title="Trebate novu web stranicu ili <em>web shop?</em>" button="Zatraži ponudu" :to="{ path: '/kontakt', query: { usluga: 'website' } }" />
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { webServices } from '../data/services'
import { pricing, fromEur } from '../data/pricing'
import { publicProjects } from '../data/portfolio'
import { faq } from '../data/faq'

const priceOf = (s) => (pricing[s.planGroup]?.plans.some((p) => p.price != null) ? `od ${fromEur(s.planGroup)}` : 'po ponudi')
const featured = publicProjects.filter((p) => p.featured).slice(0, 2)
</script>

<style scoped>

.services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
.service { display: flex; flex-direction: column; gap: 1rem; padding: clamp(2rem, 3vw, 2.75rem); background: var(--ivory); text-decoration: none; color: inherit; transition: background var(--t-fast); }
.service:hover { background: var(--white); }
.service-num { font-family: var(--font-serif); font-style: italic; font-size: 1.3rem; color: var(--petrol); }
.service-title { font-size: 2rem; }
.service-list { margin: 0.5rem 0 1rem; font-size: 0.9rem; }
.service-price { font-family: var(--font-serif); font-style: italic; font-size: 1.4rem; color: var(--petrol); margin-top: auto; }
.services-note { margin-top: 1.6rem; font-size: 0.85rem; color: var(--text-soft); }
.service .link-arrow { align-self: flex-start; }


.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }

@media (max-width: 900px) {
  .services, .project-grid { grid-template-columns: 1fr; }
  }
</style>
