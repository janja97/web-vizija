<template>
  <article>
    <WvPageHero
      :eyebrow="project.label"
      :title="project.title"
      :lead="project.summary"
      :crumbs="[{ name: 'Portfolio', path: '/portfolio' }, { name: project.title, path: `/portfolio/${project.slug}` }]"
    >
      <template #actions>
        <a v-if="project.url" :href="project.url" target="_blank" rel="noopener" class="btn btn--primary">{{ project.urlLabel || 'Posjeti web stranicu' }} <span class="arr">↗</span></a>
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

    <!-- PRIČA PROJEKTA: dijelovi bez podataka se ne prikazuju (vidi komentar u src/data/portfolio.js) -->

    <!-- Klijent i problem -->
    <section v-if="project.story" class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('story') }}</span> Klijent i problem</p>
        <div class="story">
          <div v-if="project.story.client">
            <h2 class="h3">Klijent</h2>
            <p class="lead">{{ project.story.client }}</p>
          </div>
          <div v-if="project.story.problem">
            <h2 class="h3">Problem</h2>
            <p class="lead">{{ project.story.problem }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Što smo napravili -->
    <section class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('work') }}</span> Što smo napravili</p>
        <div class="details">
          <div class="details-text">
            <h2 class="h3">O projektu</h2>
            <p v-for="(p, i) in project.body" :key="i" class="lead">{{ p }}</p>
          </div>
          <dl class="details-meta">
            <div><dt>Djelatnost</dt><dd>{{ industryLabel }}</dd></div>
            <div><dt>Kategorija</dt><dd>{{ categoryLabel }}</dd></div>
            <div><dt>Usluge</dt><dd>{{ project.services.join(' · ') }}</dd></div>
            <div v-if="project.url && !project.demo"><dt>Web</dt><dd><a :href="project.url" target="_blank" rel="noopener">{{ host }} ↗</a></dd></div>
          </dl>
        </div>
      </div>
    </section>

    <!-- Što sve može (opcionalno) -->
    <section v-if="project.features" class="section--tight">
      <div class="container">
        <h2 class="h3 block-title" v-html="project.featuresTitle || 'Što sve <em>može</em>'"></h2>
        <div class="features">
          <div v-for="(g, i) in project.features" :key="g.title" class="feature-card" v-reveal="i * 100">
            <h3 class="feature-title">{{ g.title }}</h3>
            <ul>
              <li v-for="it in g.items" :key="it">{{ it }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <!-- Galerija ekrana s računala (opcionalno) -->
    <section v-for="g in desktopGalleries" :key="g.title" class="section--tight gallery">
      <div class="container">
        <h2 class="h3 block-title">{{ g.title }}</h2>
        <div class="gallery-grid">
          <div v-for="(s, i) in g.shots" :key="s.src" class="frame" v-reveal="(i % 2) * 100">
            <div class="browser-bar" aria-hidden="true"><span></span><span></span><span></span></div>
            <div class="media frame-screen">
              <WvImage :image="s" sizes="(max-width: 800px) 100vw, 50vw" position="top center" />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Prije i poslije -->
    <section v-if="project.beforeAfter" class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('beforeAfter') }}</span> Prije i poslije</p>
        <h2 class="h3 block-title">Stara i nova stranica — <em>povucite crtu</em></h2>
        <WvBeforeAfter :before="project.beforeAfter.before" :after="project.beforeAfter.after" />
      </div>
    </section>

    <!-- Isprobajte (interaktivni demo) -->
    <section v-if="project.interactiveDemo" class="section--tight">
      <div class="container try">
        <div>
          <p class="step-eyebrow"><span>{{ num('demo') }}</span> Isprobajte</p>
          <h2 class="h3 block-title">Skupite pečate <em>sami</em></h2>
          <p class="lead">Kliknite i pogledajte kako gost skuplja pečate i otključava nagradu — točno onako kako to izgleda na njegovom mobitelu.</p>
        </div>
        <WvLoyaltyDemo v-if="project.interactiveDemo === 'loyalty'" />
      </div>
    </section>

    <!-- Video aplikacije u radu -->
    <section v-if="project.video" class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('video') }}</span> U radu</p>
        <!-- Bez autoplay atributa: video se preuzima i pokreće tek kad dođe na ekran (vidi onMounted) -->
        <video ref="videoEl" :key="project.video.src" class="video" :src="project.video.src" :poster="project.video.poster" muted loop playsinline preload="none" controls></video>
      </div>
    </section>

    <!-- Na mobitelu -->
    <section v-if="mobileShots.length" class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('mobile') }}</span> Na mobitelu</p>
        <h2 class="h3 block-title">Većina posjeta dolazi <em>s mobitela</em></h2>
        <div class="gallery-phones">
          <div v-for="(s, i) in mobileShots" :key="s.src" class="phone phone--gallery media" v-reveal="i * 100">
            <WvImage :image="s" sizes="220px" position="top center" />
          </div>
        </div>
      </div>
    </section>

    <!-- Brojke (samo provjerljive) -->
    <section v-if="project.stats?.length" class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('stats') }}</span> Rezultati</p>
        <dl class="stats">
          <div v-for="s in project.stats" :key="s.label" class="stat" v-reveal>
            <dt>{{ s.label }}</dt>
            <dd>{{ s.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <!-- Korišteni paket -->
    <section v-if="usedPlan" class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('plan') }}</span> Paket</p>
        <div class="plan-box" v-reveal>
          <div>
            <p class="eyebrow">{{ pricing[project.plan.group].title }}</p>
            <h2 class="h3">Paket „{{ usedPlan.name }}”</h2>
            <p class="muted">{{ usedPlan.summary }}</p>
            <ul class="plan-features" role="list">
              <li v-for="f in usedPlan.features.slice(0, 5)" :key="f">{{ f }}</li>
            </ul>
          </div>
          <div class="plan-side">
            <p class="plan-price">{{ usedPlan.from ? 'od ' : '' }}{{ eur(usedPlan) }}</p>
            <router-link :to="`/cjenik#${project.plan.group}`" class="btn btn--primary">Što sve dobivate <span class="arr">→</span></router-link>
          </div>
        </div>
      </div>
    </section>

    <!-- Citat klijenta -->
    <section v-if="project.quote" class="section--tight">
      <div class="container">
        <p class="step-eyebrow"><span>{{ num('quote') }}</span> Riječ klijenta</p>
        <figure class="quote" v-reveal>
          <blockquote><p>„{{ project.quote.text }}”</p></blockquote>
          <figcaption><strong>{{ project.quote.name }}</strong><span v-if="project.quote.role">, {{ project.quote.role }}</span></figcaption>
        </figure>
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
import { computed, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import WvPageHero from '../components/WvPageHero.vue'
import WvImage from '../components/WvImage.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import WvBeforeAfter from '../components/WvBeforeAfter.vue'
import WvLoyaltyDemo from '../components/WvLoyaltyDemo.vue'
import { publicProjects, categories, industries } from '../data/portfolio'
import { pricing, plan, eur } from '../data/pricing'

const route = useRoute()
const index = computed(() => publicProjects.findIndex((p) => p.slug === route.meta.slug))
const project = computed(() => publicProjects[index.value])
const next = computed(() => publicProjects[(index.value + 1) % publicProjects.length])
const host = computed(() => (project.value.url?.startsWith('/') ? 'webvizija.com' + project.value.url : project.value.url)?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''))
const categoryLabel = computed(() => categories.find((c) => c.key === project.value.category)?.label)
const serviceKey = computed(() => ({ ecommerce: 'shop', webapp: 'webapp' }[project.value.category] || 'website'))
const industryLabel = computed(() => industries.find((i) => i.key === project.value.industry)?.label)
const usedPlan = computed(() => (project.value.plan ? plan(project.value.plan.group, project.value.plan.id) : null))

// Snimke s mobitela iz galerije idu u zaseban dio „Na mobitelu”; ako ih nema, koristi se glavna snimka
const desktopGalleries = computed(() => (project.value.gallery || []).filter((g) => g.shots?.length))
const mobileShots = computed(() => {
  const fromGallery = (project.value.gallery || []).flatMap((g) => g.mobile || [])
  return fromGallery.length ? fromGallery : project.value.mobile ? [project.value.mobile] : []
})

// Redni brojevi koraka priče — računaju se samo za dijelove koji postoje
const steps = computed(() => {
  const p = project.value
  return [
    p.story && 'story', 'work', p.beforeAfter && 'beforeAfter', p.interactiveDemo && 'demo', p.video && 'video',
    mobileShots.value.length && 'mobile', p.stats?.length && 'stats', usedPlan.value && 'plan', p.quote && 'quote',
  ].filter(Boolean)
})
const num = (key) => String(steps.value.indexOf(key) + 1).padStart(2, '0')

// Video se preuzima i pušta tek kad je na ekranu, a pauzira kad ode s ekrana (ušteda podataka na mobitelu)
const videoEl = ref(null)
let io = null
watch(videoEl, (el) => {
  io?.disconnect()
  if (!el || typeof IntersectionObserver === 'undefined') return
  io = new IntersectionObserver(([e]) => {
    if (e.isIntersecting) el.play().catch(() => {})
    else el.pause()
  }, { threshold: 0.35 })
  io.observe(el)
})
onBeforeUnmount(() => io?.disconnect())
</script>

<style scoped>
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


.block-title { margin-bottom: 1.6rem; }
.features { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1.5rem; }
.feature-card { padding: clamp(1.4rem, 3vw, 2rem); background: var(--white); border: 1px solid var(--line); }
.feature-title { font-size: 1.05rem; margin-bottom: 1rem; }
.feature-card ul { display: grid; gap: 0.7rem; padding: 0; list-style: none; }
.feature-card li { position: relative; padding-left: 1.4rem; color: var(--text-soft); line-height: 1.55; }
.feature-card li::before { content: '✓'; position: absolute; left: 0; color: var(--petrol); font-weight: 600; }

.gallery-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: clamp(1rem, 2.5vw, 2rem); }
.gallery-grid > .frame:last-child:nth-child(odd) { grid-column: 1 / -1; }
.gallery-phones { display: flex; flex-wrap: wrap; justify-content: center; gap: clamp(1rem, 3vw, 2.5rem); margin-top: clamp(1.5rem, 4vw, 3rem); }
.phone--gallery { width: 200px; aspect-ratio: 390 / 844; }

/* Koraci priče */
.step-eyebrow { display: flex; align-items: center; gap: 0.8rem; margin-bottom: 1.4rem; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-faint); }
.step-eyebrow span { display: grid; place-items: center; width: 2.2rem; height: 2.2rem; border: 1px solid var(--line-strong); border-radius: 50%; color: var(--petrol); letter-spacing: 0; }
.story { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(1.5rem, 5vw, 5rem); }
.story .h3 { margin-bottom: 0.7rem; }
.try { display: grid; grid-template-columns: 1fr 1fr; gap: clamp(2rem, 6vw, 5rem); align-items: center; }
.try .lead { margin-top: -0.6rem; }
.video { display: block; width: 100%; max-height: 80vh; background: var(--charcoal); border: 1px solid var(--line); }
.stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 1px; background: var(--line); border: 1px solid var(--line); }
.stat { display: flex; flex-direction: column-reverse; gap: 0.5rem; padding: clamp(1.3rem, 3vw, 2rem); background: var(--white); }
.stat dd { font-family: var(--font-serif); font-size: clamp(2.2rem, 4vw, 3.2rem); line-height: 1; color: var(--petrol); }
.stat dt { color: var(--text-soft); font-size: 0.9rem; }
.plan-box { display: grid; grid-template-columns: 1fr auto; gap: 2rem; align-items: end; padding: clamp(1.5rem, 4vw, 2.5rem); background: var(--white); border: 1px solid var(--line); }
.plan-box .h3 { margin: 0.5rem 0; }
.plan-features { display: grid; gap: 0.4rem; margin-top: 1rem; padding: 0; list-style: none; color: var(--text-soft); }
.plan-features li::before { content: '✓ '; color: var(--petrol); font-weight: 600; }
.plan-side { display: grid; gap: 1rem; justify-items: end; text-align: right; }
.plan-price { font-family: var(--font-serif); font-size: clamp(1.6rem, 3vw, 2.2rem); color: var(--petrol); }
.quote { max-width: 52rem; padding-left: clamp(1.2rem, 3vw, 2rem); border-left: 3px solid var(--petrol); }
.quote blockquote p { font-family: var(--font-serif); font-size: clamp(1.4rem, 2.6vw, 2rem); line-height: 1.35; }
.quote figcaption { margin-top: 1rem; color: var(--text-soft); }

.next { border-top: 1px solid var(--line); }
.next-inner { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 2rem; }
.next-link { display: grid; gap: 0.7rem; justify-items: end; text-decoration: none; text-align: right; }
.next-title { transition: color var(--t-fast); }
.next-link:hover .next-title { color: var(--petrol); }

@media (max-width: 800px) {
  .shots-grid.has-mobile { grid-template-columns: 1fr; }
  .shots .phone { display: none; }
  .gallery-grid { grid-template-columns: 1fr; }
  .phone--gallery { width: calc(50% - 0.75rem); max-width: 200px; }
  .details, .story, .try, .plan-box { grid-template-columns: 1fr; }
  .plan-side { justify-items: start; text-align: left; }
  .next-link { justify-items: start; text-align: left; }
}
</style>
