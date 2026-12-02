<template>
  <!-- 1 · HERO -->
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-text">
        <h1 class="eyebrow hero-h1">Fotografiranje proizvoda i izrada web stranica · Mostar</h1>
        <p class="display hero-title">Vaša vizija. <em>Naš kreativni potpis.</em></p>
        <p class="lead hero-lead">
          Kreativni digitalni studio iz Mostara: profesionalno fotografiranje proizvoda za web shopove i kataloge
          te izrada brzih web stranica koje predstavljaju vaš brend i donose upite.
        </p>
        <div class="hero-actions">
          <router-link to="/portfolio" class="btn btn--primary">Pogledaj portfolio <span class="arr">→</span></router-link>
          <router-link to="/kontakt" class="btn btn--ghost">Zatraži ponudu</router-link>
        </div>
        <ul class="hero-services" role="list">
          <li><router-link to="/fotografija/product">Fotografiranje proizvoda</router-link></li>
          <li><router-link to="/izrada-web-stranica-mostar">Izrada web stranica Mostar</router-link></li>
          <li><router-link to="/upravljanje">Održavanje i upravljanje</router-link></li>
        </ul>
      </div>

      <div class="hero-collage" aria-hidden="false">
        <div class="collage-main media">
          <WvImage :image="images.perfumeSand" eager sizes="(max-width: 900px) 70vw, 34vw" />
        </div>
        <div class="collage-top media">
          <WvImage :image="images.fineDiningPour" eager sizes="(max-width: 900px) 40vw, 18vw" />
        </div>
        <div class="collage-bottom media">
          <WvImage :image="images.goldPendant" sizes="(max-width: 900px) 45vw, 20vw" />
        </div>
        <p class="collage-caption">We create. We capture. We grow.</p>
      </div>
    </div>
  </section>

  <!-- 2 · FOTOGRAFIJA -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="Fotografija"
        title="Fotografija koja vaš proizvod stavlja <em>u prvi plan.</em>"
        lead="Profesionalna fotografija koja ističe kvalitetu vaših proizvoda, priča priču vašeg brenda i stvara prvi dojam koji se pamti."
      >
        <template #aside><router-link to="/fotografija" class="link-arrow">Sve o fotografiji <span class="arr">→</span></router-link></template>
      </WvSectionHead>

      <div class="photo-blocks">
        <router-link
          v-for="(cat, i) in photoCategories"
          :key="cat.slug"
          :to="`/fotografija/${cat.slug}`"
          class="photo-block hover-zoom"
          :class="`photo-block--${i}`"
          v-reveal="i * 110"
        >
          <div class="media photo-block-media">
            <WvImage :image="photoBlockImages[i]" :sizes="i === 0 ? '(max-width: 900px) 100vw, 58vw' : '(max-width: 900px) 100vw, 40vw'" />
          </div>
          <div class="photo-block-text">
            <p class="photo-block-num">0{{ i + 1 }} — {{ cat.short }}</p>
            <h3 class="h3">{{ cat.name }}</h3>
            <p class="muted">{{ cat.teaser }}</p>
            <span class="link-arrow">Istražite <span class="arr">→</span></span>
          </div>
        </router-link>
      </div>
    </div>
  </section>

  <!-- 3 · WEB -->
  <section class="section" aria-labelledby="home-web">
    <div class="container web-grid">
      <div class="web-visual" v-reveal>
        <div class="device-laptop">
          <div class="browser-bar" aria-hidden="true"><span></span><span></span><span></span></div>
          <div class="media device-screen">
            <WvImage :image="tvornica.cover" sizes="(max-width: 900px) 92vw, 46vw" position="top center" />
          </div>
        </div>
        <div class="device-phone media">
          <WvImage :image="sentic.mobile" sizes="160px" position="top center" />
        </div>
        <p class="web-visual-caption">Stvarni projekti: <router-link to="/portfolio/tvornica-zabave">Tvornica Zabave</router-link> i <router-link to="/portfolio/apartmani-sentic">Apartmani Sentić</router-link></p>
      </div>

      <div class="web-text">
        <p class="eyebrow" v-reveal>Web & E-commerce</p>
        <h2 id="home-web" class="h2 web-title" v-reveal>Digitalno iskustvo koje pretvara <em>posjetitelje u kupce.</em></h2>
        <p class="lead web-lead" v-reveal>Od poslovnih web stranica do naprednih web shopova i aplikacija — razvijamo digitalna rješenja prilagođena vašem poslovanju.</p>
        <ol class="web-list" role="list">
          <li v-for="(s, i) in webServices" :key="s.slug" v-reveal="i * 90">
            <router-link :to="`/web/${s.slug}`" class="web-item">
              <span class="web-item-num">0{{ i + 1 }}</span>
              <span class="web-item-body">
                <span class="web-item-title">{{ s.name }}</span>
                <span class="web-item-text">{{ s.teaser }}</span>
              </span>
              <span class="web-item-arr" aria-hidden="true">→</span>
            </router-link>
          </li>
        </ol>
        <router-link to="/web" class="btn btn--ghost web-cta">Paketi i cijene <span class="arr">→</span></router-link>
      </div>
    </div>
  </section>

  <!-- 4 · ODRŽAVANJE I UPRAVLJANJE -->
  <section class="section bg-petrol on-dark" aria-labelledby="home-mgmt">
    <div class="container mgmt-grid">
      <div class="mgmt-intro">
        <p class="eyebrow" v-reveal>Održavanje i upravljanje</p>
        <h2 id="home-mgmt" class="h2 mgmt-title" v-reveal>Vaš web shop ne završava objavom. <em>Tu počinje njegov razvoj.</em></h2>
        <p class="lead mgmt-lead" v-reveal>
          Vi se posvetite poslovanju — mi brinemo o vašem digitalnom nastupu. Proizvodi, cijene, akcije,
          fotografije i tehnička ispravnost uvijek su ažurni, a svaki mjesec dobivate jasan izvještaj.
        </p>
        <div class="mgmt-actions" v-reveal>
          <router-link to="/upravljanje" class="btn btn--light">Paketi održavanja <span class="arr">→</span></router-link>
          <span class="mgmt-from">od {{ fromEur('maintenance') }} mjesečno</span>
        </div>
      </div>
      <ul class="mgmt-list" role="list">
        <li v-for="(item, i) in managementItems" :key="item.title" v-reveal="(i % 2) * 80">
          <span class="mgmt-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <h3 class="mgmt-item-title">{{ item.title }}</h3>
            <p class="mgmt-item-text">{{ item.text }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>

  <!-- 5 · PORTFOLIO -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Portfolio" title="Radovi koji govore <em>sami za sebe.</em>">
        <template #aside><router-link to="/portfolio" class="link-arrow">Cijeli portfolio <span class="arr">→</span></router-link></template>
      </WvSectionHead>

      <div class="tabs" role="tablist" aria-label="Kategorije portfolija">
        <button
          v-for="t in tabs"
          :key="t.key"
          type="button"
          role="tab"
          class="tab"
          :class="{ 'is-active': activeTab === t.key }"
          :aria-selected="activeTab === t.key"
          @click="activeTab = t.key"
        >{{ t.label }}</button>
      </div>

      <div v-show="activeTab === 'photo'" class="tab-panel" role="tabpanel">
        <p class="stock-note">Primjeri smjera i estetike naše fotografije — privremene ilustracije dok pripremamo vlastiti foto portfolio.</p>
        <WvGallery :items="photoTeaser" />
      </div>
      <div v-for="t in tabs.filter((t) => t.key !== 'photo')" v-show="activeTab === t.key" :key="t.key" class="tab-panel" role="tabpanel">
        <div class="project-grid">
          <WvProjectCard v-for="p in projectsBy(t.key)" :key="p.slug" :project="p" />
        </div>
      </div>
    </div>
  </section>

  <!-- 6 · PROCES -->
  <WvProcess bg="bg-white" />

  <!-- 7 · O NAMA -->
  <section class="section about" aria-labelledby="home-about">
    <div class="container about-grid">
      <div class="about-media media" v-reveal>
        <WvImage :image="images.studioDriftwood" sizes="(max-width: 900px) 100vw, 50vw" />
        <span class="badge-stock">Ilustracija</span>
      </div>
      <div class="about-text">
        <p class="eyebrow" v-reveal>O nama</p>
        <h2 id="home-about" class="h2" v-reveal>Kreativnost i tehnologija <em>u službi vašeg brenda.</em></h2>
        <p class="lead about-p" v-reveal>
          Web Vizija spaja kreativnu fotografiju, moderan web dizajn i tehnološka rješenja kako bi brendovima
          omogućila profesionalno predstavljanje i jednostavnije poslovanje.
        </p>
        <p class="about-p muted" v-reveal>
          Od fotografiranja proizvoda i izrade web shopa do svakodnevnog upravljanja digitalnim sadržajem —
          pružamo podršku kroz sve faze digitalnog razvoja.
        </p>
        <router-link to="/o-nama" class="link-arrow about-link">Upoznajte studio <span class="arr">→</span></router-link>
      </div>
    </div>
  </section>

  <!-- LOKALNO · MOSTAR -->
  <section class="section bg-white local" aria-labelledby="home-local">
    <div class="container local-grid">
      <div>
        <p class="eyebrow" v-reveal>Studio u Mostaru</p>
        <h2 id="home-local" class="h2 local-title" v-reveal>Fotografiranje proizvoda i web stranice — <em>lokalno, uživo, bez posrednika.</em></h2>
        <p class="lead local-lead" v-reveal>
          Studio je u Mostaru, pa s tvrtkama, obrtima i proizvođačima iz Mostara i Hercegovine radimo uživo:
          dogovor uz kavu, fotografiranje proizvoda u studiju i predaja gotove web stranice — s ljudima koji
          stvarno rade na vašem projektu.
        </p>
        <div class="local-links" v-reveal>
          <router-link to="/fotografija/product" class="local-card">
            <span class="local-card-title">Fotografiranje proizvoda u Mostaru</span>
            <span class="local-card-meta">Paketi od {{ fromEur('product') }} · do 5 proizvoda</span>
          </router-link>
          <router-link to="/izrada-web-stranica-mostar" class="local-card">
            <span class="local-card-title">Izrada web stranica u Mostaru</span>
            <span class="local-card-meta">Od {{ fromEur('web') }} · isporuka 7–14 dana</span>
          </router-link>
        </div>
      </div>
      <div class="local-aside" v-reveal="120">
        <h3 class="local-h">Dolazimo i radimo za klijente iz</h3>
        <ul class="local-towns" role="list">
          <li v-for="town in towns" :key="town">{{ town }}</li>
        </ul>
        <address class="local-nap">
          <strong>Web Vizija</strong><br>
          {{ site.city }}, {{ site.country }}<br>
          <a :href="site.phoneHref">{{ site.phone }}</a> · <a :href="`mailto:${site.email}`">{{ site.email }}</a><br>
          <span class="muted">{{ site.hours }}</span>
        </address>
      </div>
    </div>
  </section>

  <WvFaq :items="faq.general" />

  <!-- 8 · CTA -->
  <WvCtaBand />
</template>

<script setup>
import { ref } from 'vue'
import WvImage from '../components/WvImage.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvGallery from '../components/WvGallery.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvProcess from '../components/WvProcess.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { site } from '../data/site'
import { images } from '../data/images'
import { photoCategories, webServices, managementItems } from '../data/services'
import { publicProjects, projectBySlug } from '../data/portfolio'
import { faq } from '../data/faq'
import { fromEur } from '../data/pricing'

const photoBlockImages = [images.serumAmber, images.croissants, images.christmasBaubles]
const tvornica = projectBySlug('tvornica-zabave')
const sentic = projectBySlug('apartmani-sentic')

// Kartice bez projekata se ne prikazuju
const tabs = [
  { key: 'photo', label: 'Fotografija' },
  { key: 'web', label: 'Web stranice' },
  { key: 'ecommerce', label: 'Web shopovi' },
  { key: 'webapp', label: 'Web aplikacije' },
].filter((t) => t.key === 'photo' || publicProjects.some((p) => p.category === t.key))
const activeTab = ref('photo')
const projectsBy = (cat) => publicProjects.filter((p) => p.category === cat).slice(0, 4)

const towns = ['Mostar', 'Široki Brijeg', 'Čitluk', 'Međugorje', 'Ljubuški', 'Čapljina', 'Stolac', 'Konjic', 'Jablanica', 'Posušje', 'Grude', 'Neum']

const photoTeaser =['perfumeGlass', 'fineDiningPlates', 'serumBottles', 'latteWood', 'easterTable', 'watchSteel']
  .map((key) => ({ image: images[key] }))
</script>

<style scoped>
/* HERO */
.hero { padding: calc(var(--header-h) + clamp(2.5rem, 6vw, 5rem)) 0 var(--section); }
.hero-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 6vw, 6rem); align-items: center; }
.hero-h1 { font-family: var(--font-sans); font-size: 0.72rem; line-height: 1.5; letter-spacing: 0.2em; }
.hero-title { margin-top: 1.6rem; }

/* LOKALNO */
.local-grid { display: grid; grid-template-columns: 1.25fr 0.75fr; gap: clamp(2.5rem, 6vw, 6rem); align-items: start; }
.local-title { margin-top: 1.1rem; }
.local-lead { margin-top: 1.4rem; }
.local-links { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; margin-top: 2.2rem; }
.local-card { display: grid; gap: 0.4rem; padding: 1.4rem 1.5rem; border: 1px solid var(--line-strong); text-decoration: none; transition: border-color var(--t-fast), background var(--t-fast); }
.local-card:hover { border-color: var(--petrol); background: var(--ivory); }
.local-card-title { font-family: var(--font-serif); font-size: 1.35rem; line-height: 1.2; }
.local-card-meta { font-size: 0.82rem; color: var(--text-soft); }
.local-aside { padding: 2rem; background: var(--ivory); }
.local-h { font-family: var(--font-sans); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--petrol); }
.local-towns { list-style: none; display: flex; flex-wrap: wrap; gap: 0.45rem; margin: 1.1rem 0 1.8rem; }
.local-towns li { padding: 0.3rem 0.8rem; border: 1px solid var(--line-strong); border-radius: 100px; font-size: 0.8rem; }
.local-nap { font-style: normal; font-size: 0.9rem; line-height: 1.8; padding-top: 1.4rem; border-top: 1px solid var(--line); }
.local-nap a { color: var(--petrol); }
@media (max-width: 900px) { .local-grid, .local-links { grid-template-columns: 1fr; } }
.hero-title em { display: block; color: var(--petrol); }
.hero-lead { margin-top: 1.8rem; max-width: 30em; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-top: 2.5rem; }
.hero-services { display: flex; flex-wrap: wrap; gap: 0.5rem 1.6rem; list-style: none; margin-top: 3.2rem; padding-top: 1.5rem; border-top: 1px solid var(--line); }
.hero-services a { font-size: 0.82rem; color: var(--text-soft); text-decoration: none; }
.hero-services a:hover { color: var(--petrol); }

.hero-collage { position: relative; display: grid; grid-template-columns: repeat(12, 1fr); grid-template-rows: repeat(12, minmax(0, 1fr)); aspect-ratio: 5 / 6; }
.collage-main { grid-column: 3 / 11; grid-row: 1 / 12; }
.collage-top { grid-column: 9 / 13; grid-row: 2 / 6; z-index: 1; border: 6px solid var(--ivory); }
.collage-bottom { grid-column: 1 / 6; grid-row: 8 / 13; z-index: 1; border: 6px solid var(--ivory); }
.collage-caption {
  position: absolute; right: 0; bottom: 0; writing-mode: vertical-rl; transform: rotate(180deg);
  font-size: 0.66rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--text-faint);
}

/* FOTOGRAFIJA */
.photo-blocks { display: grid; grid-template-columns: 1.35fr 1fr; grid-template-rows: auto auto; gap: clamp(1.5rem, 3vw, 2.5rem); }
.photo-block { display: flex; flex-direction: column; text-decoration: none; color: inherit; }
.photo-block--0 { grid-row: 1 / 3; }
.photo-block--0 .photo-block-media { aspect-ratio: 4 / 5; }
.photo-block--1 .photo-block-media, .photo-block--2 .photo-block-media { aspect-ratio: 16 / 10; }
.photo-block-text { padding-top: 1.4rem; display: grid; gap: 0.6rem; justify-items: start; }
.photo-block-num { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-faint); }
.photo-block .muted { max-width: 30rem; }

/* WEB */
.web-grid { display: grid; grid-template-columns: 1.1fr 0.9fr; gap: clamp(3rem, 6vw, 6rem); align-items: center; }
.web-visual { position: relative; padding: 0 2.5rem 3rem 0; }
.device-laptop { background: var(--white); border: 1px solid var(--line); box-shadow: 0 40px 80px -50px rgba(18, 61, 55, 0.55); }
.browser-bar { display: flex; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--line); }
.browser-bar span { width: 8px; height: 8px; border-radius: 50%; background: var(--sand); }
.device-screen { aspect-ratio: 16 / 10; }
.device-phone {
  position: absolute; right: 0; bottom: 0; width: 26%; aspect-ratio: 9 / 19;
  border: 6px solid var(--charcoal); border-radius: 22px; box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.45);
}
.web-visual-caption { margin-top: 1rem; font-size: 0.78rem; color: var(--text-faint); }
.web-visual-caption a { color: var(--text-soft); }
.web-title { margin-top: 1.1rem; }
.web-lead { margin-top: 1.4rem; }
.web-list { list-style: none; margin-top: 2.5rem; border-top: 1px solid var(--line-strong); }
.web-item { display: grid; grid-template-columns: 2.5rem 1fr auto; gap: 1rem; align-items: start; padding: 1.4rem 0; border-bottom: 1px solid var(--line); text-decoration: none; color: inherit; }
.web-item-num { font-family: var(--font-serif); font-style: italic; font-size: 1.2rem; color: var(--petrol); }
.web-item-body { display: grid; gap: 0.3rem; }
.web-item-title { font-family: var(--font-serif); font-size: 1.55rem; line-height: 1.15; }
.web-item-text { font-size: 0.9rem; color: var(--text-soft); }
.web-item-arr { font-size: 1.2rem; transition: transform var(--t-fast); }
.web-item:hover .web-item-arr { transform: translateX(6px); }
.web-item:hover .web-item-title { color: var(--petrol); }
.web-cta { margin-top: 2.2rem; }

/* ODRŽAVANJE */
.mgmt-grid { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: clamp(3rem, 7vw, 7rem); }
.mgmt-title { margin-top: 1.1rem; }
.mgmt-lead { margin-top: 1.6rem; }
.mgmt-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.6rem; margin-top: 2.4rem; }
.mgmt-from { font-family: var(--font-serif); font-style: italic; font-size: 1.3rem; color: var(--muted-green); }
.mgmt-list { display: grid; grid-template-columns: 1fr 1fr; gap: 0 2.5rem; list-style: none; align-self: start; }
.mgmt-list li { display: grid; grid-template-columns: 2.2rem 1fr; gap: 0.6rem; padding: 1.5rem 0; border-top: 1px solid var(--line-dark); }
.mgmt-num { font-size: 0.72rem; letter-spacing: 0.12em; color: var(--muted-green); padding-top: 0.35rem; }
.mgmt-item-title { font-size: 1.35rem; line-height: 1.2; }
.mgmt-item-text { margin-top: 0.4rem; font-size: 0.88rem; color: var(--on-dark-soft); }

/* PORTFOLIO */
.stock-note { font-size: 0.85rem; color: var(--text-soft); margin-bottom: 1.5rem; }
.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }

/* O NAMA */
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(3rem, 7vw, 7rem); align-items: center; }
.about-media { aspect-ratio: 4 / 3; }
.about-text .h2 { margin-top: 1.1rem; }
.about-p { margin-top: 1.4rem; }
.about-link { margin-top: 2rem; }

@media (max-width: 1000px) {
  .mgmt-grid { grid-template-columns: 1fr; }
}
@media (max-width: 900px) {
  .hero-grid, .web-grid, .about-grid { grid-template-columns: 1fr; }
  .hero-collage { max-width: 560px; width: 100%; margin: 0 auto; }
  .photo-blocks { grid-template-columns: 1fr; }
  .photo-block--0 { grid-row: auto; }
  .photo-block--0 .photo-block-media { aspect-ratio: 4 / 3; }
  .project-grid { grid-template-columns: 1fr; }
}
@media (max-width: 560px) {
  .mgmt-list { grid-template-columns: 1fr; }
  .web-visual { padding-right: 1.5rem; }
}
</style>
