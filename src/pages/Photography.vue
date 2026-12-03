<template>
  <WvPageHero
    eyebrow="Fotografija · Studio Mostar"
    title="Fotografija koja vaš brend čini <em>nezaboravnim.</em>"
    lead="Fotografija proizvoda za web shopove i kataloge, fotografija hrane za restorane i kafiće te tematska studijska fotografiranja za posebne prigode — svjetlo, kompozicija i obrada u jednom prepoznatljivom potpisu."
    :image="images.perfumeGlass"
    :crumbs="[{ name: 'Fotografija', path: '/fotografija' }]"
  >
    <template #actions>
      <router-link to="/fotografija/product#paketi" class="btn btn--primary">Pogledaj pakete <span class="arr">→</span></router-link>
      <router-link :to="{ path: '/kontakt', query: { usluga: 'product' } }" class="btn btn--ghost">Zatraži ponudu</router-link>
    </template>
  </WvPageHero>

  <!-- Uvod -->
  <section class="section--tight bg-white">
    <div class="container intro-grid">
      <p class="intro-quote" v-reveal>„Dobra fotografija ne prikazuje samo proizvod — ona prenosi osjećaj koji kupac želi imati.”</p>
      <div class="intro-text" v-reveal="120">
        <p>Kupci danas odlučuju u nekoliko sekundi, najčešće na ekranu mobitela. Zato fotografiji pristupamo kao dijelu prodaje, a ne samo ukrasu: planiramo kompoziciju, svjetlo i styling prema tome gdje će se fotografija koristiti — u web shopu, katalogu, jelovniku ili kampanji.</p>
        <p>Budući da izrađujemo i web stranice i web shopove, fotografije isporučujemo u formatima koji se odmah uklapaju u vaš digitalni nastup.</p>
      </div>
    </div>
  </section>

  <!-- Kategorije -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Područja" title="Tri vrste fotografije, <em>jedan potpis.</em>" />
      <div class="cat-rows">
        <article v-for="(cat, i) in photoCategories" :key="cat.slug" class="cat-row" :class="{ 'cat-row--flip': i % 2 }">
          <router-link :to="`/fotografija/${cat.slug}`" class="cat-media media hover-zoom" v-reveal :aria-label="cat.name">
            <WvImage :image="cat.image" sizes="(max-width: 900px) 100vw, 55vw" />
            <span class="badge-stock">Ilustracija</span>
          </router-link>
          <div class="cat-text" v-reveal="120">
            <p class="cat-num">0{{ i + 1 }} — {{ cat.short }}</p>
            <h3 class="h2 cat-title">{{ cat.name }}</h3>
            <p class="lead cat-lead">{{ cat.teaser }}</p>
            <ul class="cat-ideal" role="list">
              <li v-for="item in cat.idealFor.slice(0, 4)" :key="item">{{ item }}</li>
            </ul>
            <div class="cat-options">
              <p class="cat-options-title">Opcije</p>
              <ul class="cat-options-list" role="list">
                <li v-for="o in optionsOf(cat)" :key="o">{{ o }}</li>
              </ul>
            </div>
            <router-link :to="`/fotografija/${cat.slug}`" class="link-arrow">Istražite {{ cat.name.toLowerCase() }} <span class="arr">→</span></router-link>
          </div>
        </article>
      </div>
      <p class="price-note">Pakete i cijene pogledajte na stranici svake vrste fotografije ili u <router-link to="/cjenik">cjeniku</router-link>.</p>
    </div>
  </section>

  <!-- Galerija -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="Galerija"
        title="Smjer i <em>estetika</em>"
        lead="Ovako zamišljamo vašu fotografiju: prirodno svjetlo, čiste kompozicije i topli, neutralni tonovi. Prikazane fotografije su privremene ilustracije s Pexelsa dok pripremamo vlastiti foto portfolio."
      />
      <WvGallery :items="galleryItems" />
    </div>
  </section>


  <WvFaq :items="faq.photo" bg="bg-white" />
  <WvCtaBand title="Spremni za fotografiranje? <em>Dogovorimo termin.</em>" button="Zatraži termin" :to="{ path: '/kontakt', query: { usluga: 'product' } }" />
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvImage from '../components/WvImage.vue'
import WvGallery from '../components/WvGallery.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { images } from '../data/images'
import { photoCategories } from '../data/services'
import { productOptions } from '../data/pricing'
import { inspiration } from '../data/portfolio'
import { faq } from '../data/faq'


// Miješana galerija iz svih kategorija (svaka treća iz druge kategorije)
// Opcije po vrsti fotografije: kod proizvoda iz paketa, inače glavne stavke usluge
const optionsOf = (cat) => (cat.slug === 'product' ? productOptions : cat.includes.slice(0, 3).map((i) => i.title))

const byCat = (c) => inspiration.filter((i) => i.category === c)
const [p, f, s] = [byCat('product'), byCat('food'), byCat('studio')]
const galleryItems = Array.from({ length: 4 }).flatMap((_, i) => [p[i], f[i], s[i]]).filter(Boolean).map((i) => ({ image: i.image }))
</script>

<style scoped>
.price-note { margin-top: 2.5rem; font-size: 0.85rem; color: var(--text-soft); }
.intro-grid { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.intro-quote { font-family: var(--font-serif); font-size: clamp(1.7rem, 2.8vw, 2.4rem); font-style: italic; line-height: 1.25; color: var(--petrol); }
.intro-text { display: grid; gap: 1.2rem; color: var(--text-soft); font-size: 1.02rem; }

.cat-rows { display: grid; gap: clamp(4rem, 9vw, 8rem); }
.cat-row { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: clamp(2rem, 6vw, 6rem); align-items: center; }
.cat-row--flip .cat-media { order: 2; }
.cat-media { aspect-ratio: 5 / 4; display: block; }
.cat-num { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-faint); }
.cat-title { margin-top: 1rem; }
.cat-lead { margin-top: 1.2rem; }
.cat-ideal { list-style: none; margin: 1.8rem 0; display: grid; gap: 0.5rem; }
.cat-ideal li { padding-left: 1.4rem; position: relative; font-size: 0.93rem; }
.cat-ideal li::before { content: ''; position: absolute; left: 0; top: 0.75em; width: 0.8rem; height: 1px; background: var(--petrol); }
.cat-options { margin-bottom: 1.4rem; }
.cat-options-title { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-soft); margin-bottom: 0.6rem; }
.cat-options-list { display: flex; flex-wrap: wrap; gap: 0.45rem; list-style: none; padding: 0; margin: 0; }
.cat-options-list li { padding: 0.3rem 0.8rem; border: 1px solid var(--line-strong); border-radius: 100px; font-size: 0.8rem; }

@media (max-width: 900px) {
  .intro-grid, .cat-row { grid-template-columns: 1fr; }
  .cat-row--flip .cat-media { order: 0; }
}
</style>
