<template>
  <WvPageHero
    :eyebrow="`Fotografija · ${cat.short}`"
    :title="cat.heroTitle"
    :lead="cat.intro"
    :image="cat.image"
    :crumbs="[{ name: 'Fotografija', path: '/fotografija' }, { name: cat.name, path: `/fotografija/${cat.slug}` }]"
  >
    <template #actions>
      <a href="#paketi" class="btn btn--primary">Paketi i cijene <span class="arr">→</span></a>
      <router-link :to="{ path: '/kontakt', query: { usluga: cat.serviceKey } }" class="btn btn--ghost">Zatraži ponudu</router-link>
    </template>
  </WvPageHero>

  <!-- Što dobivate -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Što dobivate" :title="`${cat.name}, <em>do detalja.</em>`" />
      <div class="includes">
        <div v-for="(item, i) in cat.includes" :key="item.title" class="include" v-reveal="i * 90">
          <span class="include-num">0{{ i + 1 }}</span>
          <h3 class="include-title">{{ item.title }}</h3>
          <p class="muted">{{ item.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Za koga -->
  <section class="section--tight">
    <div class="container ideal-grid">
      <h2 class="h2" v-reveal>Idealno <em>za</em></h2>
      <ul class="ideal-list" role="list" v-reveal="100">
        <li v-for="item in cat.idealFor" :key="item">{{ item }}</li>
      </ul>
    </div>
  </section>

  <!-- Lokalno (Mostar) -->
  <section v-if="cat.local" class="section bg-petrol on-dark">
    <div class="container local">
      <h2 class="h2" v-reveal v-html="cat.local.title"></h2>
      <div class="local-body" v-reveal="120">
        <p v-for="(p, i) in cat.local.paragraphs" :key="i">{{ p }}</p>
        <router-link to="/izrada-web-stranica-mostar" class="link-arrow">Izrada web stranica u Mostaru <span class="arr">→</span></router-link>
      </div>
    </div>
  </section>

  <!-- Galerija -->
  <section class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="Galerija"
        title="Smjer i <em>estetika</em>"
        lead="Privremene ilustrativne fotografije (Pexels) koje prikazuju stil kojem težimo — uskoro ih zamjenjujemo vlastitim radovima."
      />
      <WvGallery :items="galleryItems" />
    </div>
  </section>

  <!-- Paketi -->
  <section id="paketi" class="section">
    <div class="container">
      <WvSectionHead eyebrow="Cjenik" :title="`Paketi — <em>${cat.name.toLowerCase()}</em>`" />
      <WvPricing :plans="pricing[cat.slug].plans" :service-key="cat.serviceKey" :extras="pricing[cat.slug].extras" :note="notes.photo" />
    </div>
  </section>

  <!-- Ostale kategorije -->
  <section class="section--tight bg-white">
    <div class="container">
      <p class="eyebrow">Ostala fotografija</p>
      <div class="others">
        <router-link v-for="o in others" :key="o.slug" :to="`/fotografija/${o.slug}`" class="other hover-zoom">
          <div class="media other-media"><WvImage :image="o.image" sizes="(max-width: 700px) 100vw, 45vw" /></div>
          <div class="other-text">
            <h3 class="h3">{{ o.name }}</h3>
            <span class="link-arrow">Istražite <span class="arr">→</span></span>
          </div>
        </router-link>
      </div>
    </div>
  </section>

  <WvFaq v-if="cat.faqKey" :items="faq[cat.faqKey]" />

  <WvCtaBand
    :title="`Razgovarajmo o vašem <em>fotografiranju.</em>`"
    button="Zatraži ponudu"
    :to="{ path: '/kontakt', query: { usluga: cat.serviceKey } }"
  />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvImage from '../components/WvImage.vue'
import WvGallery from '../components/WvGallery.vue'
import WvPricing from '../components/WvPricing.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import WvFaq from '../components/WvFaq.vue'
import { faq } from '../data/faq'
import { images } from '../data/images'
import { photoCategories } from '../data/services'
import { pricing, notes } from '../data/pricing'

const route = useRoute()
const cat = computed(() => photoCategories.find((c) => c.slug === route.meta.slug))
const others = computed(() => photoCategories.filter((c) => c.slug !== cat.value.slug))
const galleryItems = computed(() => cat.value.gallery.map((key) => ({ image: images[key] })))
</script>

<style scoped>
.includes { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; }
.include { border-top: 1px solid var(--line-strong); padding-top: 1.5rem; }
.include-num { font-family: var(--font-serif); font-style: italic; font-size: 1.3rem; color: var(--petrol); }
.include-title { margin: 1rem 0 0.6rem; font-size: 1.45rem; line-height: 1.2; }

.ideal-grid { display: grid; grid-template-columns: 0.6fr 1.4fr; gap: 2rem; align-items: start; }
.ideal-list { list-style: none; display: grid; grid-template-columns: 1fr 1fr; border-top: 1px solid var(--line-strong); }
.ideal-list li { padding: 1.1rem 0; border-bottom: 1px solid var(--line); font-family: var(--font-serif); font-size: 1.35rem; }
.ideal-list li:nth-child(odd) { padding-right: 1.5rem; }

.local { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.local-body { display: grid; gap: 1.2rem; color: var(--on-dark-soft); font-size: 1.02rem; justify-items: start; }
@media (max-width: 760px) { .local { grid-template-columns: 1fr; } }
.others { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-top: 1.5rem; }
.other { display: grid; grid-template-columns: 0.9fr 1.1fr; gap: 1.5rem; align-items: center; text-decoration: none; color: inherit; }
.other-media { aspect-ratio: 1; }
.other-text { display: grid; gap: 0.9rem; justify-items: start; }

@media (max-width: 1000px) { .includes { grid-template-columns: 1fr 1fr; } }
@media (max-width: 760px) {
  .ideal-grid, .ideal-list, .others { grid-template-columns: 1fr; }
  .ideal-list li:nth-child(odd) { padding-right: 0; }
}
@media (max-width: 560px) { .includes { grid-template-columns: 1fr; } }
</style>
