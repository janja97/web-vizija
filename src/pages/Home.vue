<template>
  <!-- 1 · HERO — pravi radovi umjesto stock fotografija -->
  <section class="hero">
    <div class="container hero-grid">
      <div class="hero-text">
        <h1 class="eyebrow hero-h1">Izrada web stranica i fotografija proizvoda · Mostar</h1>
        <p class="display hero-title">Vaša vizija. <em>Naš kreativni potpis.</em></p>
        <p class="lead hero-lead">
          Kreativni digitalni studio iz Mostara. Izrađujemo web stranice, web shopove i aplikacije,
          fotografiramo proizvode i hranu — i brinemo da sve radi i nakon objave.
        </p>
        <div class="hero-actions">
          <router-link to="/portfolio" class="btn btn--primary">Pogledajte radove <span class="arr">→</span></router-link>
          <router-link to="/kontakt" class="btn btn--ghost">Zatraži ponudu</router-link>
        </div>
      </div>

      <div class="hero-visual" aria-hidden="true">
        <div class="hv-browser">
          <div class="hv-bar"><span></span><span></span><span></span></div>
          <div class="media hv-screen">
            <WvImage :image="heroMain.cover" eager sizes="(max-width: 900px) 92vw, 46vw" position="top center" />
          </div>
        </div>
        <div class="hv-phone">
          <div class="media hv-phone-screen">
            <WvImage :image="heroPhone.mobile" eager low-priority sizes="160px" position="top center" />
          </div>
        </div>
        <p class="hv-caption">{{ heroMain.title }} · {{ heroPhone.title }}</p>
      </div>
    </div>
  </section>

  <!-- 2 · ODABRANI PROJEKTI — veliki prikaz -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Odabrani projekti" title="Radovi koji <em>govore umjesto nas.</em>">
        <template #aside><router-link to="/portfolio" class="link-arrow">Cijeli portfolio <span class="arr">→</span></router-link></template>
      </WvSectionHead>

      <div class="work">
        <article v-for="(p, i) in featured" :key="p.slug" class="work-row" :class="{ 'is-flip': i % 2 }">
          <router-link :to="`/portfolio/${p.slug}`" class="work-media hover-zoom" :aria-label="`${p.title} — pogledaj projekt`" tabindex="-1" v-reveal>
            <div class="work-browser">
              <div class="hv-bar"><span></span><span></span><span></span></div>
              <div class="media work-screen">
                <WvImage :image="p.cover" sizes="(max-width: 900px) 100vw, 60vw" position="top center" />
              </div>
            </div>
          </router-link>
          <div class="work-text" v-reveal="120">
            <p class="work-num">{{ String(i + 1).padStart(2, '0') }}</p>
            <p class="work-label">{{ p.label }}<span v-if="p.demo" class="work-demo">Demo projekt</span></p>
            <h3 class="h2 work-title"><router-link :to="`/portfolio/${p.slug}`">{{ p.title }}</router-link></h3>
            <p class="muted work-summary">{{ p.summary }}</p>
            <ul class="chips" role="list">
              <li v-for="s in p.services.slice(0, 4)" :key="s">{{ s }}</li>
            </ul>
            <router-link :to="`/portfolio/${p.slug}`" class="link-arrow work-link">Pogledajte projekt <span class="arr">→</span></router-link>
          </div>
        </article>
      </div>
    </div>
  </section>

  <!-- 3 · GLAVNE USLUGE — tri kategorije, različita težina -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Usluge" title="Tri područja, <em>jedan studio.</em>">
        <template #aside><router-link to="/usluge" class="link-arrow">Sve usluge <span class="arr">→</span></router-link></template>
      </WvSectionHead>

      <div class="groups">
        <article v-for="(g, i) in serviceGroups" :key="g.key" class="group" :class="[`group--${g.key}`, { 'on-dark': i === 0 }]" v-reveal="i * 100">
          <p class="group-eyebrow">{{ g.eyebrow }}</p>
          <h3 class="group-title"><router-link :to="g.to">{{ g.title }}</router-link></h3>
          <p class="group-lead">{{ g.lead }}</p>
          <ul class="group-items" role="list">
            <li v-for="it in g.items" :key="it.label"><router-link :to="it.to">{{ it.label }}</router-link></li>
          </ul>
          <router-link :to="g.to" class="link-arrow group-link">Saznajte više <span class="arr">→</span></router-link>
        </article>
      </div>
    </div>
  </section>

  <!-- 4 · FOTOGRAFSKI PORTFOLIO — samo vlastite fotografije (src/assets/foto/) -->
  <section v-if="hasOwnPhotos" class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Fotografija" title="Iz našeg <em>studija.</em>">
        <template #aside><router-link to="/fotografija" class="link-arrow">Fotografija <span class="arr">→</span></router-link></template>
      </WvSectionHead>
      <div v-if="photoGroups.length > 1" class="photo-tabs" role="tablist">
        <button
          v-for="g in photoGroups" :key="g.key" type="button" role="tab"
          :aria-selected="activePhoto === g.key" class="chip-btn" :class="{ 'is-active': activePhoto === g.key }"
          @click="activePhoto = g.key"
        >{{ g.label }}</button>
      </div>
      <div class="photo-grid">
        <figure v-for="ph in shownPhotos" :key="ph.src" class="media photo">
          <img :src="ph.src" :alt="ph.alt" loading="lazy" decoding="async" />
        </figure>
      </div>
    </div>
  </section>

  <!-- 5 · NAŠ PRISTUP RADU -->
  <section class="section bg-petrol on-dark" aria-labelledby="home-process">
    <div class="container">
      <p class="eyebrow">Kako radimo</p>
      <h2 id="home-process" class="h2 process-title">Jasan put od ideje <em>do gotovog projekta.</em></h2>
      <ol class="process" role="list">
        <li v-for="(s, i) in processSteps" :key="s.title" class="step" v-reveal="i * 100">
          <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="step-title">{{ s.title }}</h3>
          <p class="step-text">{{ s.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- 6 · O NAMA -->
  <section class="section" aria-labelledby="home-about">
    <div class="container about-grid">
      <div>
        <p class="eyebrow" v-reveal>O nama</p>
        <h2 id="home-about" class="h2 about-title" v-reveal>Studio u Mostaru — <em>uživo, bez posrednika.</em></h2>
      </div>
      <div class="about-body">
        <p class="lead" v-reveal>
          Fotografija i web pod istim krovom: dogovor uz kavu, snimanje u studiju i gotova stranica
          s ljudima koji stvarno rade na vašem projektu. Radimo za klijente iz cijele Hercegovine i regije.
        </p>
        <ul class="facts" role="list">
          <li v-reveal><strong>Jedan kontakt</strong><span>Od fotografije do web shopa — sve na jednom mjestu.</span></li>
          <li v-reveal="80"><strong>Sami uređujete</strong><span>Svaki web dobiva administraciju i kratku obuku.</span></li>
          <li v-reveal="160"><strong>Ostajemo uz vas</strong><span>Održavanje, izmjene i savjeti i nakon objave.</span></li>
        </ul>
        <router-link to="/o-nama" class="link-arrow about-link">Upoznajte studio <span class="arr">→</span></router-link>
      </div>
    </div>
  </section>

  <!-- 7 · RECENZIJE -->
  <section class="section bg-white" aria-labelledby="home-reviews">
    <div class="container">
      <p class="eyebrow">Iskustva klijenata</p>
      <h2 id="home-reviews" class="h2 reviews-title">Što kažu <em>naši klijenti.</em></h2>
      <div class="reviews">
        <figure v-for="(r, i) in homeReviews" :key="r.name" class="review" v-reveal="i * 100">
          <blockquote>„{{ r.text }}“</blockquote>
          <figcaption><strong>{{ r.name }}</strong><span>{{ r.biz }}</span></figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- 8 · ZAVRŠNI POZIV -->
  <WvCtaBand />
</template>

<script setup>
import { computed, ref } from 'vue'
import WvImage from '../components/WvImage.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { publicProjects, projectBySlug } from '../data/portfolio'
import { serviceGroups, processSteps } from '../data/services'
import { reviews } from '../data/reviews'
import { photoGroups, hasOwnPhotos } from '../data/photoPortfolio'

const heroMain = projectBySlug('kamena-loza')
const heroPhone = projectBySlug('alba-dent')

// Dva rada za klijente + dva demo projekta s administracijom (demo je jasno označen)
const featured = ['tvornica-zabave', 'kamena-loza', 'apartmani-sentic', 'alba-dent']
  .map((slug) => publicProjects.find((p) => p.slug === slug))
  .filter(Boolean)

// Tri recenzije bez brojčanih tvrdnji
const homeReviews = ['Amina H.', 'Dario K.', 'Sara J.']
  .map((n) => reviews.find((r) => r.name === n))
  .filter(Boolean)

const activePhoto = ref(photoGroups[0]?.key)
const shownPhotos = computed(() => (photoGroups.find((g) => g.key === activePhoto.value)?.photos || []).slice(0, 8))
</script>

<style scoped>
/* HERO */
.hero { padding: calc(var(--header-h) + clamp(2.5rem, 6vw, 5rem)) 0 var(--section); overflow: hidden; }
.hero-grid { display: grid; grid-template-columns: 5fr 6fr; gap: clamp(2.5rem, 5vw, 5rem); align-items: center; }
.hero-h1 { font-family: var(--font-sans); font-size: 0.72rem; line-height: 1.5; letter-spacing: 0.2em; }
.hero-title { margin-top: 1.6rem; }
.hero-title em { display: block; color: var(--petrol); }
.hero-lead { margin-top: 1.8rem; max-width: 30em; }
.hero-actions { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-top: 2.5rem; }

.hero-visual { position: relative; padding: 0 0 3.5rem 0; }
.hv-browser, .work-browser {
  background: var(--white); border: 1px solid var(--line);
  box-shadow: 0 40px 80px -50px rgba(12, 43, 39, 0.55);
}
.hv-bar { display: flex; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--line); }
.hv-bar span { width: 8px; height: 8px; border-radius: 50%; background: var(--sand); }
.hv-screen { aspect-ratio: 16 / 10; }
.hv-phone {
  position: absolute; left: -2.5rem; bottom: 0; width: clamp(110px, 24%, 170px);
  padding: 7px; background: var(--charcoal); border-radius: 22px;
  box-shadow: 0 30px 60px -30px rgba(12, 43, 39, 0.6);
}
.hv-phone-screen { aspect-ratio: 390 / 760; border-radius: 16px; }
.hv-caption {
  position: absolute; right: 0; bottom: 0.4rem; font-size: 0.68rem; letter-spacing: 0.2em;
  text-transform: uppercase; color: var(--text-faint);
}

/* ODABRANI PROJEKTI */
.work { display: flex; flex-direction: column; gap: clamp(4.5rem, 9vw, 8rem); }
.work-row { display: grid; grid-template-columns: 7fr 5fr; gap: clamp(2rem, 5vw, 5rem); align-items: center; }
.work-row.is-flip { grid-template-columns: 5fr 7fr; }
.work-row.is-flip .work-media { order: 2; }
.work-media { display: block; text-decoration: none; }
.work-screen { aspect-ratio: 16 / 10; }
.work-num { font-family: var(--font-serif); font-size: 1.1rem; color: var(--terracotta); }
.work-label { margin-top: 0.8rem; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--petrol); }
.work-demo {
  display: inline-block; margin-left: 0.7rem; padding: 0.15rem 0.55rem; border: 1px solid var(--line-strong);
  border-radius: 100px; font-size: 0.62rem; letter-spacing: 0.1em; color: var(--text-soft); vertical-align: 1px;
}
.work-title { margin-top: 0.7rem; }
.work-title a { color: inherit; text-decoration: none; }
.work-title a:hover { color: var(--petrol); }
.work-summary { margin-top: 1rem; }
.chips { display: flex; flex-wrap: wrap; gap: 0.45rem; list-style: none; padding: 0; margin: 1.3rem 0 0; }
.chips li { padding: 0.3rem 0.8rem; border: 1px solid var(--line-strong); border-radius: 100px; font-size: 0.78rem; color: var(--text-soft); }
.work-link { margin-top: 1.8rem; }

/* USLUGE */
.groups { display: grid; grid-template-columns: 1.35fr 1fr; grid-template-rows: auto auto; gap: clamp(1rem, 2vw, 1.5rem); }
.group {
  display: flex; flex-direction: column; padding: clamp(1.8rem, 3.5vw, 3rem);
  background: var(--white); border: 1px solid var(--line);
  transition: border-color var(--t-fast), transform var(--t-fast);
}
.group:hover { border-color: var(--petrol); }
.group--digital { grid-row: 1 / 3; background: var(--petrol); border-color: var(--petrol); }
.group-eyebrow { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--terracotta); }
.group--digital .group-eyebrow { color: var(--muted-green); }
.group-title { margin-top: 1rem; font-size: clamp(1.7rem, 2.6vw, 2.3rem); }
.group--digital .group-title { font-size: clamp(2.2rem, 4vw, 3.4rem); }
.group-title a { color: inherit; text-decoration: none; }
.group-lead { margin-top: 0.9rem; color: var(--text-soft); max-width: 32em; }
.group--digital .group-lead { color: var(--on-dark-soft); font-size: 1.08rem; }
.group-items { list-style: none; padding: 0; margin: 1.6rem 0 0; border-top: 1px solid var(--line); }
.group--digital .group-items { border-color: var(--line-dark); margin-top: auto; padding-top: 0; }
.group--digital .group-lead { margin-bottom: 2.5rem; }
.group-items li { border-bottom: 1px solid var(--line); }
.group--digital .group-items li { border-color: var(--line-dark); }
.group-items a {
  display: flex; justify-content: space-between; padding: 0.85rem 0; color: inherit; text-decoration: none;
  font-weight: 500; transition: color var(--t-fast), padding var(--t-fast);
}
.group--digital .group-items a { padding: 1.1rem 0; font-size: 1.1rem; }
.group-items a::after { content: '→'; opacity: 0.4; transition: opacity var(--t-fast); }
.group-items a:hover { padding-left: 0.4rem; color: var(--petrol); }
.group--digital .group-items a:hover { color: var(--muted-green); }
.group-items a:hover::after { opacity: 1; }
.group-link { margin-top: 1.6rem; align-self: flex-start; }

/* FOTO */
.photo-tabs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; }
.chip-btn {
  padding: 0.45rem 1rem; border: 1px solid var(--line-strong); border-radius: 100px; background: transparent;
  font: inherit; font-size: 0.85rem; cursor: pointer; color: var(--text);
}
.chip-btn.is-active { background: var(--petrol); border-color: var(--petrol); color: var(--ivory); }
.photo-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(0.5rem, 1.2vw, 1rem); }
.photo { margin: 0; aspect-ratio: 4 / 5; }
.photo:nth-child(1), .photo:nth-child(6) { grid-column: span 2; grid-row: span 2; aspect-ratio: auto; }

/* PROCES */
.process-title { margin-top: 1.1rem; max-width: 16em; }
.process { display: grid; grid-template-columns: repeat(4, 1fr); gap: clamp(1.5rem, 3vw, 2.5rem); list-style: none; padding: 0; margin: clamp(3rem, 6vw, 4.5rem) 0 0; }
.step { padding-top: 1.4rem; border-top: 1px solid var(--line-dark); }
.step-num { font-family: var(--font-serif); font-size: 2.6rem; line-height: 1; color: var(--muted-green); }
.step-title { margin-top: 1.2rem; font-family: var(--font-sans); font-size: 1.05rem; font-weight: 600; }
.step-text { margin-top: 0.6rem; color: var(--on-dark-soft); font-size: 0.95rem; line-height: 1.65; }

/* O NAMA */
.about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2.5rem, 7vw, 7rem); align-items: start; }
.about-title { margin-top: 1.1rem; }
.facts { list-style: none; padding: 0; margin: 2.2rem 0 0; border-top: 1px solid var(--line); }
.facts li { display: grid; grid-template-columns: 11rem 1fr; gap: 1rem; padding: 1.1rem 0; border-bottom: 1px solid var(--line); }
.facts strong { font-weight: 600; }
.facts span { color: var(--text-soft); }
.about-link { margin-top: 2rem; }

/* RECENZIJE */
.reviews-title { margin-top: 1.1rem; }
.reviews { display: grid; grid-template-columns: repeat(3, 1fr); gap: clamp(1rem, 2.5vw, 2rem); margin-top: clamp(2.5rem, 5vw, 4rem); }
.review { margin: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 2rem; padding: clamp(1.6rem, 3vw, 2.4rem); background: var(--ivory); }
.review blockquote { margin: 0; font-family: var(--font-serif); font-size: 1.3rem; line-height: 1.45; }
.review figcaption { display: flex; flex-direction: column; gap: 0.2rem; font-size: 0.85rem; }
.review figcaption span { color: var(--text-soft); }

@media (max-width: 1000px) {
  .process { grid-template-columns: repeat(2, 1fr); }
  .reviews { grid-template-columns: 1fr; }
}
@media (max-width: 900px) {
  .hero-grid, .about-grid, .work-row, .work-row.is-flip, .groups { grid-template-columns: 1fr; }
  .work-row.is-flip .work-media { order: 0; }
  .group--digital { grid-row: auto; }
  .hero-visual { padding-left: 2rem; }
  .hv-phone { left: 0; }
  .photo-grid { grid-template-columns: repeat(2, 1fr); }
  .photo:nth-child(6) { grid-column: auto; grid-row: auto; aspect-ratio: 4 / 5; }
}
@media (max-width: 560px) {
  .process { grid-template-columns: 1fr; }
  .facts li { grid-template-columns: 1fr; gap: 0.3rem; }
  .hv-caption { display: none; }
}
</style>
