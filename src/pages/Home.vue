<template>
  <!-- 1 · HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-text">
        <h1 class="eyebrow hero-h1">Fotografiranje proizvoda i izrada web stranica · Mostar</h1>
        <p class="display hero-title">Vaša vizija. <em>Naš kreativni potpis.</em></p>
        <p class="lead hero-lead">
          Kreativni digitalni studio iz Mostara. Fotografiramo proizvode i hranu, izrađujemo web stranice
          i web shopove te brinemo da sve to radi i nakon objave.
        </p>
        <div class="hero-actions">
          <a href="#usluge" class="btn btn--primary">Što radimo <span class="arr">→</span></a>
          <router-link to="/kontakt" class="btn btn--ghost">Zatraži ponudu</router-link>
        </div>
      </div>

      <div class="hero-collage">
        <div class="collage-main media">
          <WvImage :image="images.perfumeSand" eager sizes="(max-width: 900px) min(62vw, 350px), 34vw" />
        </div>
        <div class="collage-top media">
          <WvImage :image="images.fineDiningPour" eager low-priority sizes="(max-width: 900px) min(32vw, 180px), 18vw" />
        </div>
        <div class="collage-bottom media">
          <WvImage :image="images.goldPendant" sizes="(max-width: 900px) min(40vw, 230px), 20vw" />
        </div>
        <p class="collage-caption">We create. We capture. We grow.</p>
      </div>
    </div>
  </section>

  <!-- 2 · ŠTO RADIMO -->
  <section id="usluge" class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="Što radimo"
        title="Četiri usluge, <em>jedan studio.</em>"
        lead="Odaberite uslugu — na njenoj stranici je objašnjeno što dobivate i koliko košta."
      />
      <div class="svc-grid">
        <article v-for="(s, i) in services" :key="s.to" class="svc" v-reveal="(i % 2) * 100">
          <router-link :to="s.to" class="svc-media media hover-zoom" :aria-label="s.title" tabindex="-1">
            <WvImage :image="s.image" sizes="(max-width: 900px) 100vw, 45vw" :position="s.position" />
          </router-link>
          <div class="svc-body">
            <div class="svc-head">
              <h2 class="h3 svc-title"><router-link :to="s.to">{{ s.title }}</router-link></h2>
              <span class="svc-price">{{ s.price }}</span>
            </div>
            <p class="muted">{{ s.text }}</p>
            <ul v-if="s.subs.length" class="svc-subs" role="list">
              <li v-for="sub in s.subs" :key="sub.to"><router-link :to="sub.to">{{ sub.label }}</router-link></li>
            </ul>
            <router-link :to="s.to" class="link-arrow svc-link">Saznajte više <span class="arr">→</span></router-link>
          </div>
        </article>
      </div>
      <p class="svc-note">Cijene su polazne („od“) i uključuju PDV — konačnu ponudu dobivate nakon kratkog, besplatnog razgovora.</p>
    </div>
  </section>

  <!-- 3 · RADOVI -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Portfolio" title="Odabrani <em>radovi.</em>">
        <template #aside><router-link to="/portfolio" class="link-arrow">Cijeli portfolio <span class="arr">→</span></router-link></template>
      </WvSectionHead>
      <div class="project-grid">
        <WvProjectCard v-for="p in featured" :key="p.slug" :project="p" />
      </div>
    </div>
  </section>

  <!-- 4 · O NAMA -->
  <section class="section bg-white about" aria-labelledby="home-about">
    <div class="container about-grid">
      <div class="about-media media" v-reveal>
        <WvImage :image="images.studioDriftwood" sizes="(max-width: 900px) 100vw, 50vw" />
        <span class="badge-stock">Ilustracija</span>
      </div>
      <div class="about-text">
        <p class="eyebrow" v-reveal>O nama</p>
        <h2 id="home-about" class="h2" v-reveal>Studio u Mostaru — <em>uživo, bez posrednika.</em></h2>
        <p class="lead about-p" v-reveal>
          Fotografija i web pod istim krovom: dogovor uz kavu, snimanje u našem studiju i gotova stranica
          s ljudima koji stvarno rade na vašem projektu. Radimo za klijente iz cijele Hercegovine i regije.
        </p>
        <router-link to="/o-nama" class="link-arrow about-link">Upoznajte studio <span class="arr">→</span></router-link>
      </div>
    </div>
  </section>

  <WvCtaBand />
</template>

<script setup>
import WvImage from '../components/WvImage.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { images } from '../data/images'
import { publicProjects, projectBySlug } from '../data/portfolio'
import { fromEur } from '../data/pricing'

const services = [
  {
    to: '/fotografija',
    title: 'Fotografija',
    text: 'Fotografije proizvoda za web shop i kataloge te fotografija hrane za restorane, kafiće i QR cjenike.',
    price: `od ${fromEur('product')}`,
    image: images.serumAmber,
    subs: [
      { to: '/fotografija/product', label: 'Proizvodi' },
      { to: '/fotografija/food', label: 'Hrana' },
    ],
  },
  {
    to: '/web',
    title: 'Web stranice i shopovi',
    text: 'Brze, responzivne i SEO optimizirane web stranice i web shopovi koje sami uređujete.',
    price: `od ${fromEur('web')}`,
    image: projectBySlug('tvornica-zabave').cover,
    position: 'top center',
    subs: [
      { to: '/web/web-stranice', label: 'Web stranice' },
      { to: '/web/web-shopovi', label: 'Web shopovi' },
    ],
  },
  {
    to: '/upravljanje',
    title: 'Mjesečno održavanje',
    text: 'Hosting, sigurnost, backup i izmjene — ili kompletno vođenje vašeg web shopa.',
    price: `od ${fromEur('maintenance')}`,
    image: images.laptopWhite,
    subs: [],
  },
  {
    to: '/qr-cjenici',
    title: 'QR cjenici',
    text: 'Digitalni cjenik za kafiće i restorane — gosti skeniraju kod na stolu, vi cijene mijenjate odmah.',
    price: `od ${fromEur('qr')}`,
    image: images.latteWood,
    subs: [],
  },
]

// Dva rada za klijente + dva demo projekta s administracijom (oznaka "demo" vidi se na kartici)
const featured = ['tvornica-zabave', 'apartmani-sentic', 'kamena-loza', 'alba-dent']
  .map((slug) => publicProjects.find((p) => p.slug === slug))
  .filter(Boolean)
</script>

<style scoped>
/* HERO */
.hero { padding: calc(var(--header-h) + clamp(2.5rem, 6vw, 5rem)) 0 var(--section); }
.hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 6vw, 6rem); align-items: center; }
.hero-h1 { font-family: var(--font-sans); font-size: 0.72rem; line-height: 1.5; letter-spacing: 0.2em; }
.hero-title { margin-top: 1.6rem; }
.hero-title em { display: block; color: var(--petrol); }
.hero-lead { margin-top: 1.8rem; max-width: 30em; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-top: 2.5rem; }

.hero-collage { position: relative; display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: repeat(12, minmax(0, 1fr)); aspect-ratio: 5 / 6; }
.collage-main { grid-column: 3 / 11; grid-row: 1 / 12; }
.collage-top { grid-column: 9 / 13; grid-row: 2 / 6; z-index: 1; border: 6px solid var(--ivory); }
.collage-bottom { grid-column: 1 / 6; grid-row: 8 / 13; z-index: 1; border: 6px solid var(--ivory); }
.collage-caption {
  position: absolute; right: 0; bottom: 0; writing-mode: vertical-rl; transform: rotate(180deg);
  font-size: 0.66rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--text-faint);
}

/* ŠTO RADIMO */
.svc-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }
.svc { display: flex; flex-direction: column; }
.svc-media { aspect-ratio: 16 / 10; display: block; }
.svc-body { display: flex; flex-direction: column; gap: 0.7rem; padding-top: 1.3rem; flex: 1; }
.svc-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
.svc-title a { color: inherit; text-decoration: none; }
.svc-title a:hover { color: var(--petrol); }
.svc-price { flex-shrink: 0; font-family: var(--font-serif); font-style: italic; font-size: 1.25rem; color: var(--petrol); }
.svc-subs { display: flex; flex-wrap: wrap; gap: 0.45rem; list-style: none; padding: 0; margin: 0.2rem 0 0; }
.svc-subs a { display: inline-block; padding: 0.3rem 0.8rem; border: 1px solid var(--line-strong); border-radius: 100px; font-size: 0.8rem; color: var(--text); text-decoration: none; }
.svc-subs a:hover { border-color: var(--petrol); color: var(--petrol); }
.svc-link { margin-top: auto; padding-top: 0.6rem; align-self: flex-start; }
.svc-note { margin-top: 2.5rem; font-size: 0.85rem; color: var(--text-soft); }

/* RADOVI */
.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }

/* O NAMA */
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(3rem, 7vw, 7rem); align-items: center; }
.about-media { aspect-ratio: 4 / 3; }
.about-text .h2 { margin-top: 1.1rem; }
.about-p { margin-top: 1.4rem; }
.about-link { margin-top: 2rem; }

@media (max-width: 900px) {
  .hero-grid, .about-grid, .svc-grid, .project-grid { grid-template-columns: 1fr; }
  .hero-collage { max-width: 560px; width: 100%; margin: 0 auto; }
}
</style>
