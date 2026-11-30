<template>
  <WvPageHero
    eyebrow="O nama · Mostar"
    title="Kreativnost i tehnologija <em>u službi vašeg brenda.</em>"
    lead="Web Vizija spaja kreativnu fotografiju, moderan web dizajn i tehnološka rješenja kako bi brendovima omogućila profesionalno predstavljanje i jednostavnije poslovanje."
    :image="images.softbox"
    :crumbs="[{ name: 'O nama', path: '/o-nama' }]"
  />

  <!-- Priča -->
  <section class="section bg-white">
    <div class="container story">
      <p class="story-quote" v-reveal>We create. <em>We capture.</em> We grow.</p>
      <div class="story-text" v-reveal="120">
        <p class="lead">Od fotografiranja proizvoda i izrade web shopa do svakodnevnog upravljanja digitalnim sadržajem — pružamo podršku kroz sve faze digitalnog razvoja.</p>
        <p>Web Vizija je nastala iz izrade web stranica i web aplikacija za tvrtke iz Bosne i Hercegovine i regije. S vremenom smo shvatili da i najbolji web ne može prodavati bez dobrih fotografija — i da ga netko mora održavati kad projekt završi. Zato danas radimo kao kreativni digitalni studio: fotografiju, razvoj i upravljanje spajamo u jedan dosljedan potpis vašeg brenda.</p>
        <p>Fotografiju radimo u suradnji s foto studiom Fotogram, a web stranice, web shopove i aplikacije razvijamo sami — od dizajna do objave i održavanja.</p>
      </div>
    </div>
  </section>

  <!-- Vrijednosti -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Kako razmišljamo" title="Tri stupa <em>našeg rada</em>" />
      <div class="pillars">
        <div v-for="(p, i) in pillars" :key="p.title" class="pillar" v-reveal="i * 100">
          <p class="pillar-en">{{ p.en }}</p>
          <h3 class="h3">{{ p.title }}</h3>
          <p class="muted">{{ p.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Zašto mi -->
  <section class="section bg-petrol on-dark">
    <div class="container why">
      <h2 class="h2" v-reveal>Zašto klijenti <em>biraju nas</em></h2>
      <ul class="why-list" role="list">
        <li v-for="(w, i) in why" :key="w.title" v-reveal="(i % 2) * 80">
          <h3 class="why-title">{{ w.title }}</h3>
          <p>{{ w.text }}</p>
        </li>
      </ul>
    </div>
  </section>

  <WvProcess />

  <!-- Iskustva klijenata -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Iskustva klijenata" title="Što kažu <em>naši klijenti</em>" />
      <div class="reviews">
        <figure v-for="(r, i) in reviews" :key="r.name" class="review" v-reveal="(i % 3) * 90">
          <blockquote>„{{ r.text }}”</blockquote>
          <figcaption><strong>{{ r.name }}</strong> · {{ r.biz }}</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <WvCtaBand />
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvProcess from '../components/WvProcess.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { images } from '../data/images'
import { reviews } from '../data/reviews'

const pillars = [
  { en: 'We capture', title: 'Fotografija', text: 'Svjetlo, kompozicija i styling koji ističu kvalitetu vaših proizvoda, jela i prostora te grade prepoznatljiv vizualni identitet.' },
  { en: 'We create', title: 'Web i e-commerce', text: 'Brze, elegantne i pouzdane web stranice, web shopovi i aplikacije — tehnički precizni, optimizirani za Google i jednostavni za korištenje.' },
  { en: 'We grow', title: 'Upravljanje', text: 'Održavanje, unos proizvoda, akcije, SEO i izvještaji — dugoročna podrška kako bi vaš digitalni nastup rastao zajedno s poslovanjem.' },
]

const why = [
  { title: 'Sve na jednom mjestu', text: 'Fotografija, web i održavanje bez prebacivanja između agencija, fotografa i programera.' },
  { title: 'Izravna komunikacija', text: 'Razgovarate s ljudima koji rade na vašem projektu — bez posrednika i nepotrebnih koordinatora.' },
  { title: 'Prilagodba i fleksibilnost', text: 'Svaki projekt je drugačiji. Prilagođavamo se vašim potrebama, budžetu i rokovima.' },
  { title: 'Besplatan prvi razgovor', text: 'Uvodni razgovor bez obveze i bez prodajnog pritiska — dobijete savjet i jasnu ponudu.' },
  { title: 'Brza isporuka', text: 'Web stranica u pravilu je gotova za 7 do 14 dana, uz jasne rokove za svaki projekt.' },
  { title: 'Regionalno iskustvo', text: 'Poznajemo tržišta BiH, Hrvatske, Srbije i Crne Gore — jezik, kulturu i navike kupaca.' },
]
</script>

<style scoped>
.story { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.story-quote { font-family: var(--font-serif); font-size: clamp(2.4rem, 4.6vw, 4rem); line-height: 1.05; color: var(--petrol); }
.story-text { display: grid; gap: 1.3rem; color: var(--text-soft); }
.story-text .lead { color: var(--charcoal); }

.pillars { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem; }
.pillar { border-top: 1px solid var(--line-strong); padding-top: 1.5rem; display: grid; gap: 0.8rem; align-content: start; }
.pillar-en { font-family: var(--font-serif); font-style: italic; font-size: 1.15rem; color: var(--petrol); }

.why { display: grid; grid-template-columns: 0.7fr 1.3fr; gap: clamp(2rem, 6vw, 6rem); }
.why-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; gap: 0 2.5rem; }
.why-list li { padding: 1.4rem 0; border-top: 1px solid var(--line-dark); }
.why-title { font-size: 1.4rem; line-height: 1.2; }
.why-list p { margin-top: 0.4rem; font-size: 0.9rem; color: var(--on-dark-soft); }

.reviews { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem; }
.review { margin: 0; padding-top: 1.5rem; border-top: 1px solid var(--line-strong); display: grid; gap: 1.2rem; align-content: start; }
.review blockquote { font-family: var(--font-serif); font-size: 1.3rem; line-height: 1.4; }
.review figcaption { font-size: 0.82rem; color: var(--text-soft); }

@media (max-width: 900px) {
  .story, .why { grid-template-columns: 1fr; }
  .pillars, .reviews { grid-template-columns: 1fr; }
}
@media (max-width: 560px) { .why-list { grid-template-columns: 1fr; } }
</style>
