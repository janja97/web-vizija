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

  <!-- Usluge: slika primjera, kratki opis, održavanje i link na detalje -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Usluge" title="Što <em>trebate?</em>" />
      <div class="cards">
        <article v-for="(c, i) in cards" :key="c.to" class="card" v-reveal="i * 100">
          <router-link :to="c.to" class="card-media media hover-zoom" :aria-label="c.name" tabindex="-1">
            <WvImage :image="c.image" sizes="(max-width: 900px) 100vw, 33vw" :position="c.position" />
            <span v-if="c.stock" class="badge-stock">Ilustracija</span>
          </router-link>
          <p v-if="c.example" class="card-example">Primjer: {{ c.example }}</p>
          <h2 class="card-title"><router-link :to="c.to">{{ c.name }}</router-link></h2>
          <p class="card-teaser">{{ c.teaser }}</p>
          <p class="card-care">{{ c.care }}</p>
          <router-link :to="c.to" class="link-arrow card-link">Detalji <span class="arr">→</span></router-link>
        </article>
      </div>

      <!-- Uz web: održavanje i QR cjenici (nisu u glavnom izborniku, pa ih ovdje jasno nudimo) -->
      <div class="extras">
        <router-link v-for="x in extras" :key="x.to" :to="x.to" class="extra">
          <span class="extra-eyebrow">Uz web</span>
          <span class="extra-title">{{ x.title }}</span>
          <span class="extra-text">{{ x.text }}</span>
          <span class="extra-price">{{ x.price }} <span class="arr">→</span></span>
        </router-link>
      </div>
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
import WvImage from '../components/WvImage.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { webServices } from '../data/services'
import { fromEur } from '../data/pricing'
import { publicProjects, projectBySlug } from '../data/portfolio'
import { faq } from '../data/faq'

const svc = (slug) => webServices.find((s) => s.slug === slug)
const care = `Održavanje od ${fromEur('maintenance')}`

// Slika primjera: vlastiti projekt iz portfolija (za web shop naš demo Med & Maslina)
const cards = [
  { slug: 'web-stranice', project: projectBySlug('tvornica-zabave'), care },
  { slug: 'web-shopovi', project: projectBySlug('med-maslina'), care },
  { slug: 'web-aplikacije', project: projectBySlug('kartica-vjernosti'), care },
].map((c) => ({
  to: `/web/${c.slug}`,
  name: svc(c.slug).name,
  teaser: svc(c.slug).teaser,
  image: c.project ? c.project.cover : c.image,
  position: c.project ? 'top center' : undefined,
  example: c.project?.title,
  stock: c.stock,
  care: c.care,
}))

const extras = [
  { to: '/upravljanje', title: 'Održavanje i vođenje weba', text: 'Ažuriranja, sigurnosne kopije, izmjene sadržaja i vođenje web shopa svaki mjesec.', price: `od ${fromEur('maintenance')}` },
  { to: '/qr-cjenici', title: 'QR cjenici', text: 'Digitalni cjenik za kafiće i restorane: gosti skeniraju kod na stolu, vi cijene mijenjate odmah.', price: `od ${fromEur('qr')}` },
]

const featured = publicProjects.filter((p) => p.featured && !p.demo).slice(0, 2)
</script>

<style scoped>
.cards { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: clamp(2rem, 4vw, 3rem) clamp(1.5rem, 3vw, 2.5rem); }
.card { display: flex; flex-direction: column; }
.card-media { position: relative; display: block; aspect-ratio: 4 / 3; }
.card-example { margin-top: 0.9rem; font-size: 0.72rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-faint); }
.card-title { margin-top: 0.5rem; font-size: clamp(1.5rem, 2.2vw, 1.9rem); }
.card-title a { color: inherit; text-decoration: none; }
.card-title a:hover { color: var(--petrol); }
.card-teaser { margin-top: 0.6rem; color: var(--text-soft); }
.card-care { margin-top: 1rem; padding-top: 0.9rem; border-top: 1px solid var(--line); font-size: 0.85rem; color: var(--text); }
.card-link { margin-top: auto; padding-top: 1.2rem; align-self: flex-start; }

.extras { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(1rem, 2vw, 1.5rem); margin-top: clamp(3rem, 6vw, 4.5rem); }
.extra { display: grid; gap: 0.45rem; padding: clamp(1.3rem, 2.5vw, 1.8rem); background: var(--white); border: 1px solid var(--line); color: inherit; text-decoration: none; transition: border-color var(--t-fast), transform var(--t-fast); }
.extra:hover { border-color: var(--petrol); transform: translateY(-2px); }
.extra-eyebrow { font-size: 0.68rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-faint); }
.extra-title { font-family: var(--font-serif); font-size: clamp(1.35rem, 2vw, 1.6rem); }
.extra-text { color: var(--text-soft); }
.extra-price { margin-top: 0.4rem; font-size: 0.85rem; font-weight: 600; color: var(--petrol); }

.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }

@media (max-width: 900px) {
  .cards, .project-grid, .extras { grid-template-columns: 1fr; }
}
</style>
