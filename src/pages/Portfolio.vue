<template>
  <WvPageHero
    eyebrow="Portfolio"
    title="Radovi koji govore <em>sami za sebe.</em>"
    lead="Web stranice, web shopovi i web aplikacije: radovi za klijente iz BiH i regije i cjeloviti demo projekti s administracijom."
    :crumbs="[{ name: 'Portfolio', path: '/portfolio' }]"
  />

  <section class="portfolio">
    <div class="container">
      <div class="tabs filter" role="group" aria-label="Filtriraj portfolio">
        <button
          v-for="f in filters"
          :key="f.key"
          type="button"
          class="tab"
          :class="{ 'is-active': active === f.key }"
          :aria-pressed="active === f.key"
          @click="setFilter(f.key)"
        >{{ f.label }} <span class="count">{{ f.count }}</span></button>
      </div>

      <!-- Stvarni klijentski projekti -->
      <section v-if="clientProjects.length" class="block" aria-labelledby="pf-projects">
        <div class="block-head">
          <h2 id="pf-projects" class="h3">Klijentski projekti</h2>
          <p class="muted small">Stvarni radovi za naše klijente — kliknite za detalje projekta.</p>
        </div>
        <div class="project-grid">
          <WvProjectCard v-for="p in clientProjects" :key="p.slug" :project="p" />
        </div>
      </section>

      <!-- Vlastiti demo projekti (izmišljene tvrtke i podaci) — odvojeno, da se ne miješaju s klijentskima -->
      <section v-if="demoProjects.length" class="block" aria-labelledby="pf-demos">
        <div class="block-head">
          <h2 id="pf-demos" class="h3">Demo projekti</h2>
          <p class="muted small">Cjeloviti projekti koje smo izradili da pokažemo što možemo napraviti za vaš posao — tvrtke i podaci su izmišljeni.</p>
        </div>
        <div class="project-grid">
          <WvProjectCard v-for="p in demoProjects" :key="p.slug" :project="p" />
        </div>
      </section>

    </div>
  </section>

  <WvCtaBand title="Vaš projekt može biti <em>sljedeći.</em>" />
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WvPageHero from '../components/WvPageHero.vue'
import WvProjectCard from '../components/WvProjectCard.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { categories, publicProjects } from '../data/portfolio'

const route = useRoute()
const router = useRouter()
const active = ref('all')

const countFor = (key) => publicProjects.filter((p) => p.category === key).length

const filters = [
  { key: 'all', label: 'Sve', count: publicProjects.length },
  ...categories.map((c) => ({ key: c.key, label: c.label, count: countFor(c.key) })).filter((f) => f.count > 0),
]

const visibleProjects = computed(() =>
  active.value === 'all' ? publicProjects : publicProjects.filter((p) => p.category === active.value))
const clientProjects = computed(() => visibleProjects.value.filter((p) => !p.demo))
const demoProjects = computed(() => visibleProjects.value.filter((p) => p.demo))

function setFilter(key) {
  active.value = key
  router.replace({ query: key === 'all' ? {} : { kategorija: key } })
}

// Filter iz URL-a (npr. /portfolio?kategorija=web) primjenjuje se nakon hidracije
onMounted(() => {
  const k = route.query.kategorija
  if (typeof k === 'string' && filters.some((f) => f.key === k)) active.value = k
})
</script>

<style scoped>
.portfolio { padding-bottom: var(--section); }
/* Filteri se lijepe točno ispod navigacije (bez praznine kroz koju se vidi sadržaj) */
.filter { position: sticky; top: var(--header-h); z-index: 5; padding: 0.6rem; margin: 0 -0.6rem 3rem; background: rgba(244, 241, 235, 0.96); backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
.count { margin-left: 0.25rem; font-size: 0.7rem; opacity: 0.6; }
.block + .block { margin-top: clamp(4rem, 8vw, 6rem); }
.block-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: baseline; gap: 0.5rem 2rem; padding-bottom: 1.2rem; margin-bottom: 2rem; border-bottom: 1px solid var(--line-strong); }
.block-head p { max-width: 36rem; }
.project-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(2.5rem, 5vw, 4rem) clamp(1.5rem, 3vw, 3rem); }
@media (max-width: 760px) {
  .project-grid { grid-template-columns: 1fr; }
  /* mobitel: traka preko cijele širine ekrana, da sa strane ne proviruje sadržaj */
  .filter {
    flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none;
    margin-left: calc(-1 * var(--gutter)); margin-right: calc(-1 * var(--gutter));
    padding: 0.55rem var(--gutter); margin-bottom: 2rem; border-bottom: 1px solid var(--line);
  }
  .filter::-webkit-scrollbar { display: none; }
  .filter .tab { white-space: nowrap; }
}
</style>
