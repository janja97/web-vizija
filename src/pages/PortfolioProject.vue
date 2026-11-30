<template>
  <article>
    <WvPageHero
      :eyebrow="project.label"
      :title="project.title"
      :lead="project.summary"
      :crumbs="[{ name: 'Portfolio', path: '/portfolio' }, { name: project.title, path: `/portfolio/${project.slug}` }]"
    >
      <template #actions>
        <a v-if="project.url" :href="project.url" target="_blank" rel="noopener" class="btn btn--primary">Posjeti web stranicu <span class="arr">↗</span></a>
        <span v-else class="demo-note">Projekt nije javno dostupan — demo na zahtjev.</span>
        <router-link :to="{ path: '/kontakt', query: { usluga: serviceKey } }" class="btn btn--ghost">Želim sličan projekt</router-link>
      </template>
    </WvPageHero>

    <section class="shots">
      <div class="container shots-grid" :class="{ 'has-mobile': project.mobile }">
        <div class="frame" v-reveal>
          <div class="browser-bar" aria-hidden="true"><span></span><span></span><span></span><em v-if="project.url">{{ host }}</em></div>
          <div class="media frame-screen">
            <WvImage :image="project.cover" eager sizes="(max-width: 1000px) 100vw, 70vw" :position="project.coverPosition || 'top center'" />
          </div>
        </div>
        <div v-if="project.mobile" class="phone media" v-reveal="150">
          <WvImage :image="project.mobile" sizes="240px" position="top center" />
        </div>
      </div>
    </section>

    <section class="section--tight">
      <div class="container details">
        <div class="details-text">
          <h2 class="h3">O projektu</h2>
          <p v-for="(p, i) in project.body" :key="i" class="lead">{{ p }}</p>
        </div>
        <dl class="details-meta">
          <div><dt>Kategorija</dt><dd>{{ categoryLabel }}</dd></div>
          <div><dt>Usluge</dt><dd>{{ project.services.join(' · ') }}</dd></div>
          <div v-if="project.url"><dt>Web</dt><dd><a :href="project.url" target="_blank" rel="noopener">{{ host }} ↗</a></dd></div>
        </dl>
      </div>
    </section>

    <nav class="section--tight next" aria-label="Sljedeći projekt">
      <div class="container next-inner">
        <router-link to="/portfolio" class="link-arrow">← Svi projekti</router-link>
        <router-link :to="`/portfolio/${next.slug}`" class="next-link">
          <span class="eyebrow">Sljedeći projekt</span>
          <span class="h2 next-title">{{ next.title }} <span aria-hidden="true">→</span></span>
        </router-link>
      </div>
    </nav>
  </article>

  <WvCtaBand title="Trebate nešto <em>slično?</em>" button="Zatraži ponudu" :to="{ path: '/kontakt', query: { usluga: serviceKey } }" />
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import WvPageHero from '../components/WvPageHero.vue'
import WvImage from '../components/WvImage.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { publicProjects, categories } from '../data/portfolio'

const route = useRoute()
const index = computed(() => publicProjects.findIndex((p) => p.slug === route.meta.slug))
const project = computed(() => publicProjects[index.value])
const next = computed(() => publicProjects[(index.value + 1) % publicProjects.length])
const host = computed(() => project.value.url?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))
const categoryLabel = computed(() => categories.find((c) => c.key === project.value.category)?.label)
const serviceKey = computed(() => ({ ecommerce: 'shop', webapp: 'webapp' }[project.value.category] || 'website'))
</script>

<style scoped>
.demo-note { align-self: center; font-size: 0.85rem; color: var(--text-soft); }
.shots { padding-bottom: clamp(3rem, 6vw, 5rem); }
.shots-grid { display: grid; gap: 2rem; align-items: end; }
.shots-grid.has-mobile { grid-template-columns: 1fr 220px; }
.frame { background: var(--white); border: 1px solid var(--line); box-shadow: 0 50px 100px -60px rgba(18, 61, 55, 0.6); }
.browser-bar { display: flex; align-items: center; gap: 6px; padding: 12px 14px; border-bottom: 1px solid var(--line); }
.browser-bar span { width: 9px; height: 9px; border-radius: 50%; background: var(--sand); }
.browser-bar em { margin-left: 1rem; font-style: normal; font-size: 0.75rem; color: var(--text-faint); }
.frame-screen { aspect-ratio: 16 / 10; }
.phone { aspect-ratio: 9 / 19; border: 7px solid var(--charcoal); border-radius: 26px; box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.45); }

.details { display: grid; grid-template-columns: 1.4fr 0.6fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.details-text { display: grid; gap: 1.2rem; }
.details-meta { border-top: 1px solid var(--line-strong); }
.details-meta > div { padding: 1rem 0; border-bottom: 1px solid var(--line); }
.details-meta dt { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--text-faint); }
.details-meta dd { margin-top: 0.3rem; }
.details-meta a { color: var(--petrol); }

.next { border-top: 1px solid var(--line); }
.next-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 2rem; }
.next-link { display: grid; gap: 0.7rem; justify-items: end; text-decoration: none; text-align: right; }
.next-title { transition: color var(--t-fast); }
.next-link:hover .next-title { color: var(--petrol); }

@media (max-width: 800px) {
  .shots-grid.has-mobile { grid-template-columns: 1fr; }
  .phone { display: none; }
  .details { grid-template-columns: 1fr; }
  .next-link { justify-items: start; text-align: left; }
}
</style>
