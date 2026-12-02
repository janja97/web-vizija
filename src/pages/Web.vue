<template>
  <WvPageHero
    eyebrow="Web & E-commerce"
    title="Web stranice i web shopovi koji <em>rade za vas.</em>"
    lead="Od poslovnih web stranica do naprednih web shopova i aplikacija — razvijamo brza, elegantna i SEO optimizirana digitalna rješenja prilagođena vašem poslovanju."
    :crumbs="[{ name: 'Web & E-commerce', path: '/web' }]"
  >
    <template #actions>
      <a href="#paketi" class="btn btn--primary">Paketi i cijene <span class="arr">→</span></a>
      <router-link to="/portfolio?kategorija=web" class="btn btn--ghost">Pogledaj radove</router-link>
    </template>
  </WvPageHero>

  <!-- Istaknuti projekt -->
  <section class="showcase">
    <div class="container">
      <div class="showcase-frame" v-reveal>
        <div class="browser-bar" aria-hidden="true"><span></span><span></span><span></span><em>tvornica-zabave.com</em></div>
        <div class="media showcase-screen">
          <WvImage :image="showcase.cover" eager sizes="(max-width: 1300px) 100vw, 1280px" position="top center" />
        </div>
      </div>
      <p class="showcase-caption">Stvarni projekt — <router-link to="/portfolio/tvornica-zabave">Tvornica Zabave, web stranica igraonice</router-link></p>
    </div>
  </section>

  <!-- Usluge -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Usluge" title="Što <em>razvijamo</em>" />
      <div class="services">
        <router-link v-for="(s, i) in webServices" :key="s.slug" :to="`/web/${s.slug}`" class="service" v-reveal="i * 100">
          <span class="service-num">0{{ i + 1 }}</span>
          <h3 class="service-title">{{ s.name }}</h3>
          <p class="muted">{{ s.teaser }}</p>
          <ul class="dash-list service-list" role="list">
            <li v-for="f in s.features" :key="f.title">{{ f.title }}</li>
          </ul>
          <span class="link-arrow">Saznajte više <span class="arr">→</span></span>
        </router-link>
      </div>
    </div>
  </section>

  <!-- Paketi -->
  <section id="paketi" class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Paketi" title="Jasne cijene, <em>bez iznenađenja.</em>" lead="Odaberite polazni paket — konačnu ponudu prilagođavamo vašem sadržaju, funkcionalnostima i rokovima." />
      <WvPricing :plans="pricing.web.plans" service-key="website" :note="notes.web" />
      <p class="pricing-links">
        <router-link to="/web/web-shopovi#paketi" class="link-arrow">Web shopovi od {{ fromEur('shop') }} <span class="arr">→</span></router-link>
        <router-link to="/web/web-aplikacije" class="link-arrow">Booking i aplikacije po mjeri <span class="arr">→</span></router-link>
      </p>

      <div class="custom-app" v-reveal>
        <div>
          <p class="eyebrow">Individualna ponuda</p>
          <h3 class="h3 custom-title">Web aplikacije po mjeri</h3>
          <p class="muted">Booking sustavi za rezervacije počinju od {{ formatNumber(plan('custom', 'booking').price) }} €. Programi vjernosti, korisnički portali i poslovne integracije nemaju fiksnu cijenu — opseg i ponudu definiramo zajedno, nakon besplatnog razgovora.</p>
        </div>
        <router-link :to="{ path: '/kontakt', query: { usluga: 'webapp' } }" class="btn btn--primary">Zatraži individualnu ponudu <span class="arr">→</span></router-link>
      </div>

      <div class="custom-app custom-app--qr" v-reveal>
        <div>
          <p class="eyebrow">Novo · za ugostitelje</p>
          <h3 class="h3 custom-title">QR cjenici za kafiće i restorane</h3>
          <p class="muted">Digitalni cjenik koji gosti otvaraju skeniranjem QR koda na stolu — bez aplikacije, s cijenama koje se mijenjaju odmah. Pogledajte šest primjera uživo.</p>
        </div>
        <router-link to="/qr-cjenici" class="btn btn--ghost">Pogledaj primjere <span class="arr">→</span></router-link>
      </div>
    </div>
  </section>

  <!-- Projekti -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Odabrani radovi" title="Projekti za <em>stvarne klijente</em>">
        <template #aside><router-link to="/portfolio?kategorija=web" class="link-arrow">Svi web projekti <span class="arr">→</span></router-link></template>
      </WvSectionHead>
      <div class="project-grid">
        <WvProjectCard v-for="p in featured" :key="p.slug" :project="p" />
      </div>
    </div>
  </section>

  <WvProcess bg="bg-white" />
  <WvFaq :items="faq.web" />
  <WvCtaBand title="Trebate novu web stranicu ili <em>web shop?</em>" button="Zatraži ponudu" :to="{ path: '/kontakt', query: { usluga: 'website' } }" />
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvImage from '../components/WvImage.vue'
import WvPricing from '../components/WvPricing.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvProcess from '../components/WvProcess.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { webServices } from '../data/services'
import { pricing, notes, plan, fromEur } from '../data/pricing'
import { formatNumber } from '../utils/image'
import { publicProjects, projectBySlug } from '../data/portfolio'
import { faq } from '../data/faq'

const showcase = projectBySlug('tvornica-zabave')
const featured = publicProjects.filter((p) => p.featured && p.slug !== showcase.slug).slice(0, 4)
</script>

<style scoped>
.pricing-links { display: flex; flex-wrap: wrap; gap: 1rem 2.5rem; margin-top: 2rem; }
.showcase { padding-bottom: var(--section); }
.showcase-frame { background: var(--white); border: 1px solid var(--line); box-shadow: 0 50px 100px -60px rgba(18, 61, 55, 0.6); }
.browser-bar { display: flex; align-items: center; gap: 6px; padding: 12px 14px; border-bottom: 1px solid var(--line); }
.browser-bar span { width: 9px; height: 9px; border-radius: 50%; background: var(--sand); }
.browser-bar em { margin-left: 1rem; font-style: normal; font-size: 0.75rem; color: var(--text-faint); }
.showcase-screen { aspect-ratio: 16 / 8; }
.showcase-caption { margin-top: 1rem; font-size: 0.82rem; color: var(--text-faint); }
.showcase-caption a { color: var(--text-soft); }

.services { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--line); border: 1px solid var(--line); }
.service { display: flex; flex-direction: column; gap: 1rem; padding: clamp(2rem, 3vw, 2.75rem); background: var(--ivory); text-decoration: none; color: inherit; transition: background var(--t-fast); }
.service:hover { background: var(--white); }
.service-num { font-family: var(--font-serif); font-style: italic; font-size: 1.3rem; color: var(--petrol); }
.service-title { font-size: 2rem; }
.service-list { margin: 0.5rem 0 1rem; font-size: 0.9rem; }
.service .link-arrow { margin-top: auto; align-self: flex-start; }

.custom-app {
  display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 2rem;
  margin-top: 3rem; padding: clamp(2rem, 4vw, 3rem); background: var(--sand-soft);
}
.custom-app > div { flex: 1 1 420px; }
.custom-app--qr { margin-top: 1rem; background: var(--ivory); border: 1px solid var(--line); }
.custom-title { margin: 0.9rem 0 0.7rem; }

.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }

@media (max-width: 900px) {
  .services, .project-grid { grid-template-columns: 1fr; }
  .showcase-screen { aspect-ratio: 16 / 10; }
}
</style>
