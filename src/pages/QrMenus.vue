<template>
  <WvPageHero
    eyebrow="QR cjenici · Mostar"
    title="Digitalni QR cjenik za vaš <em>kafić ili restoran</em>"
    lead="Gosti skeniraju QR kod na stolu i odmah vide pregledan cjenik na mobitelu — bez aplikacije. Cijene mijenjate u sekundi, bez ponovnog printanja. Uz to možemo fotografirati i vaša jela i pića."
    :crumbs="[{ name: 'Web', path: '/web' }, { name: 'QR cjenici', path: '/qr-cjenici' }]"
  >
    <template #actions>
      <a href="#primjeri" class="btn btn--primary">Pogledaj primjere <span class="arr">→</span></a>
      <router-link :to="{ path: '/kontakt', query: { usluga: 'qr-menu' } }" class="btn btn--ghost">Zatraži ponudu</router-link>
    </template>
  </WvPageHero>

  <!-- Primjeri u okviru mobitela -->
  <section id="primjeri" class="section bg-white showcase">
    <div class="container">
      <WvSectionHead
        eyebrow="Primjeri"
        title="Isprobajte <em>uživo</em>"
        lead="Šest lokala, šest različitih dizajna. Skrolajte cjenik u mobitelu, kliknite kategorije — ili skenirajte QR kod i otvorite ga na svom telefonu."
      />

      <div class="tabs demo-tabs" role="tablist" aria-label="Primjeri cjenika">
        <button
          v-for="m in demoMenus"
          :key="m.slug"
          type="button"
          role="tab"
          class="tab"
          :class="{ 'is-active': active === m.slug }"
          :aria-selected="active === m.slug"
          @click="active = m.slug"
        >{{ m.label }}</button>
      </div>

      <div class="demo">
        <div ref="phoneEl" class="phone" aria-label="Pregled cjenika">
          <div
            v-for="m in demoMenus"
            v-show="active === m.slug"
            :key="m.slug"
            :ref="(el) => { if (el) screens[m.slug] = el }"
            class="phone-screen"
            data-menu-scroll
            @pointerdown="userActive"
            @touchstart.passive="userActive"
            @touchmove.passive="userActive"
            @wheel.passive="userActive"
            @mouseenter="onHover(true)"
            @mouseleave="onHover(false)"
            @focusin="userActive"
          >
            <component :is="themeOf(m.theme).component" :menu="m" preview />
          </div>
          <!-- Pokazatelj da se cjenik može skrolati (nestaje nakon prve interakcije) -->
          <div class="scroll-hint" :class="{ 'is-hidden': interacted }" aria-hidden="true">
            <span class="hint-desktop">Skrolaj</span><span class="hint-touch">Povucite prstom</span>
            <span class="hint-arrow">↓</span>
          </div>
        </div>

        <div class="demo-info">
          <p class="eyebrow">Dizajn: {{ themeOf(current.theme).name }}</p>
          <h3 class="h2 demo-title">{{ current.content.title }}</h3>
          <p class="lead">{{ themeOf(current.theme).description }}</p>
          <ul class="dash-list demo-facts" role="list">
            <li>{{ plural(itemCount(current), 'artikl', 'artikla', 'artikala') }} u {{ plural(current.content.categories.length, 'kategoriji', 'kategorije', 'kategorija') }}</li>
            <li>Cijene u {{ current.content.currency === '€' ? 'eurima' : 'KM' }}</li>
            <li v-if="current.content.info.wifi_name">Wi-Fi podaci za goste na dnu cjenika</li>
            <li>Artikli kojih trenutno nema jasno su označeni</li>
          </ul>
          <div class="demo-qr">
            <img v-if="qr[current.slug]" :src="qr[current.slug]" :alt="`QR kod — ${current.content.title}`" width="140" height="140" />
            <div v-else class="demo-qr-ph" aria-hidden="true"></div>
            <div>
              <p class="small"><strong>Skenirajte mobitelom</strong><br>i otvorite primjer kao gost.</p>
              <a :href="`/meni/${current.slug}`" target="_blank" rel="noopener" class="link-arrow">Otvori primjer <span class="arr">↗</span></a>
            </div>
          </div>
          <a :href="`/meni/${current.slug}`" target="_blank" rel="noopener" class="btn btn--ghost demo-open">Otvori primjer preko cijelog ekrana ↗</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Svi primjeri kao QR kodovi: skenirajte i isprobajte na svom mobitelu -->
  <section class="section scan" aria-labelledby="qr-scan">
    <div class="container">
      <WvSectionHead
        eyebrow="Skenirajte"
        title="Isprobajte na <em>svom mobitelu</em>"
        lead="Uperite kameru mobitela u bilo koji kod — cjenik se otvara kao što bi se otvorio gostu za stolom."
      />
      <p class="scan-touch small muted">Već ste na mobitelu? Samo dodirnite primjer.</p>
      <ul class="scan-grid" role="list">
        <li v-for="m in demoMenus" :key="m.slug">
          <a :href="`/meni/${m.slug}`" target="_blank" rel="noopener" class="scan-card">
            <img v-if="qr[m.slug]" :src="qr[m.slug]" :alt="`QR kod — ${m.content.title}`" width="140" height="140" loading="lazy" />
            <span v-else class="scan-ph" aria-hidden="true"></span>
            <span class="scan-name">{{ m.content.title }}</span>
            <span class="scan-theme small muted">{{ themeOf(m.theme).name }} · otvori ↗</span>
          </a>
        </li>
      </ul>
    </div>
  </section>

  <!-- Video: promjena cijene u adminu → odmah na mobitelu gosta (prikazuje se kad se doda u src/data/qrShowcase.js) -->
  <section v-if="qrVideo" class="section bg-white">
    <div class="container">
      <WvSectionHead eyebrow="Uživo" title="Promijenite cijenu — gost je vidi <em>odmah.</em>" />
      <video class="qr-video" :src="qrVideo.src" :poster="qrVideo.poster" muted loop playsinline controls preload="none"></video>
    </div>
  </section>

  <!-- Fotografije pravih stalaka i naljepnica (prikazuje se kad se dodaju u src/data/qrShowcase.js) -->
  <section v-if="qrPhotos.length" class="section">
    <div class="container">
      <WvSectionHead eyebrow="Kod naših klijenata" title="QR cjenici <em>na stolovima</em>" />
      <div class="qr-photos">
        <figure v-for="p in qrPhotos" :key="p.src" class="qr-photo" v-reveal>
          <div class="media" :style="{ aspectRatio: p.ratio || 4 / 5 }">
            <WvImage :image="{ provider: 'local', ...p }" sizes="(max-width: 700px) 100vw, 33vw" />
          </div>
          <figcaption v-if="p.caption" class="small muted">{{ p.caption }}</figcaption>
        </figure>
      </div>
    </div>
  </section>

  <!-- Prednosti -->
  <section class="section">
    <div class="container">
      <WvSectionHead eyebrow="Zašto QR cjenik" title="Manje printanja, <em>više prodaje.</em>" />
      <div class="benefits">
        <div v-for="(b, i) in benefits" :key="b.title" class="benefit" v-reveal="(i % 3) * 90">
          <span class="benefit-num">0{{ i + 1 }}</span>
          <h3 class="benefit-title">{{ b.title }}</h3>
          <p class="muted">{{ b.text }}</p>
        </div>
      </div>
    </div>
  </section>

  <!-- Kako ide -->
  <section class="section bg-petrol on-dark">
    <div class="container">
      <WvSectionHead eyebrow="Kako ide" title="Gotovo za <em>par dana.</em>" />
      <ol class="steps" role="list">
        <li v-for="(s, i) in steps" :key="s.title" v-reveal="i * 100">
          <span class="step-num">{{ i + 1 }}</span>
          <h3 class="step-title">{{ s.title }}</h3>
          <p>{{ s.text }}</p>
        </li>
      </ol>
    </div>
  </section>

  <!-- Paketi -->
  <section id="paketi" class="section">
    <div class="container">
      <WvSectionHead eyebrow="Paketi" title="Jasne cijene, <em>bez iznenađenja.</em>" lead="Jednokratno postavljanje i mala mjesečna naknada — izmjene cijena i artikala uključene." />
      <WvPricing :plans="pricing.qr.plans" service-key="qr-menu" :note="notes.qr" />
    </div>
  </section>

  <WvFaq :items="faq.qr" bg="bg-white" />
  <WvCtaBand
    title="Želite QR cjenik <em>za svoj lokal?</em>"
    lead="Pošaljite nam postojeći cjenik (fotografija s mobitela je dovoljna) — dobit ćete besplatnu ponudu i prijedlog dizajna."
    button="Zatraži ponudu"
    :to="{ path: '/kontakt', query: { usluga: 'qr-menu' } }"
  />
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvFaq from '../components/WvFaq.vue'
import WvPricing from '../components/WvPricing.vue'
import { pricing, notes } from '../data/pricing'
import WvCtaBand from '../components/WvCtaBand.vue'
import WvImage from '../components/WvImage.vue'
import { demoMenus } from '../data/demoMenus'
import { qrPhotos, qrVideo } from '../data/qrShowcase'
import { themeOf } from '../menus/themes'
import { menuUrl } from '../menus/menuUtils'
import { faq } from '../data/faq'
import { plural } from '../admin/constants'

const active = ref(demoMenus[0].slug)
const current = computed(() => demoMenus.find((m) => m.slug === active.value))
const itemCount = (m) => m.content.categories.reduce((s, c) => s + c.items.length, 0)

// QR kodovi se generiraju u pregledniku (posjetitelj s računala može skenirati mobitelom)
const qr = reactive({})
async function makeQr(slug) {
  if (qr[slug]) return
  const QRCode = (await import('qrcode')).default
  qr[slug] = await QRCode.toDataURL(menuUrl(slug), { margin: 1, width: 280, color: { dark: '#123D37', light: '#ffffff' } })
}
// prvo aktivni primjer, zatim kodovi za mrežu svih primjera
onMounted(async () => {
  await makeQr(active.value)
  for (const m of demoMenus) await makeQr(m.slug)
})
watch(active, makeQr)

// ── Automatsko polagano skrolanje cjenika u okviru mobitela ──
// Pauzira se čim posjetitelj dotakne/skrola cjenik ili drži miš iznad njega,
// a nastavlja nekoliko sekundi nakon zadnje interakcije. Radi samo dok je okvir vidljiv.
const SPEED = 32          // px u sekundi
const RESUME_AFTER = 5000 // ms nakon zadnje interakcije
const EDGE_PAUSE = 1600   // ms pauze na vrhu i dnu

const screens = {}
const phoneEl = ref(null)
const interacted = ref(false)
const pauseHover = ref(false)
let lastUser = 0
let inView = false
let raf = 0
let lastTs = 0
let pos = 0
let holdUntil = 0
let io = null

function userActive() {
  interacted.value = true
  lastUser = performance.now()
}

// Pauza dok je miš iznad cjenika — samo na uređajima s mišem
// (na dodirnim ekranima mouseenter se okine pri dodiru, a mouseleave nikad)
function onHover(on) {
  if (!window.matchMedia('(hover: hover)').matches) return
  pauseHover.value = on
  if (!on) userActive()
}

let rewinding = false

function tick(ts) {
  raf = requestAnimationFrame(tick)
  const dt = lastTs ? Math.min(ts - lastTs, 100) : 0
  lastTs = ts
  const el = screens[active.value]
  if (!el) return
  const blocked = !inView || pauseHover.value || rewinding || ts - lastUser < RESUME_AFTER || ts < holdUntil
  if (blocked) {
    pos = el.scrollTop // nastavi od mjesta gdje je posjetitelj stao
    return
  }
  const max = el.scrollHeight - el.clientHeight
  if (max <= 0) return
  if (pos >= max - 1) {
    // na dnu: kratka pauza, pa glatko natrag na vrh (osim ako posjetitelj u međuvremenu sam skrola)
    rewinding = true
    setTimeout(() => {
      if (performance.now() - lastUser > RESUME_AFTER) el.scrollTo({ top: 0, behavior: 'smooth' })
      holdUntil = performance.now() + EDGE_PAUSE + 900
      rewinding = false
    }, EDGE_PAUSE)
    return
  }
  pos = Math.min(max, pos + (SPEED * dt) / 1000)
  el.scrollTop = pos
}

watch(active, () => {
  // novi primjer kreće s vrha, uz kratku pauzu
  const el = screens[active.value]
  if (el) el.scrollTop = 0
  pos = 0
  holdUntil = performance.now() + EDGE_PAUSE
})

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  holdUntil = performance.now() + 1200
  io = new IntersectionObserver(([e]) => { inView = e.isIntersecting }, { threshold: 0.35 })
  if (phoneEl.value) io.observe(phoneEl.value)
  raf = requestAnimationFrame(tick)
})
onUnmounted(() => {
  cancelAnimationFrame(raf)
  io?.disconnect()
})

const benefits = [
  { title: 'Cijene mijenjate odmah', text: 'Nova cijena ili novi artikl vidljiv je gostima istog trena — bez ponovnog printanja cjenika i QR kodova.' },
  { title: 'Bez aplikacije', text: 'Gost skenira QR kod kamerom mobitela i cjenik se otvara u pregledniku. Radi na svakom telefonu.' },
  { title: 'Dizajn za vaš lokal', text: 'Sedam dizajna — od elegantnog za restorane i veselog za brunch barove do konobe s pločom i kredom — prilagođenih vašim bojama i logotipu.' },
  { title: 'Fotografije artikala', text: 'Profesionalno fotografiramo vaša jela i pića. Gost lakše bira, a bolje fotografije prodaju više.' },
  { title: 'Wi-Fi i informacije', text: 'Wi-Fi lozinka, radno vrijeme, adresa i Instagram na jednom mjestu — manje pitanja za osoblje.' },
  { title: 'QR kod spreman za print', text: 'Dobivate QR kod u visokoj rezoluciji za naljepnice na stolu, stalke ili izlog.' },
]

const steps = [
  { title: 'Pošaljete cjenik', text: 'Fotografija postojećeg cjenika ili popis artikala i cijena — dovoljno je.' },
  { title: 'Mi ga oblikujemo', text: 'Odaberemo dizajn, unesemo artikle i po želji fotografiramo jela i pića.' },
  { title: 'Gosti skeniraju', text: 'Dobivate QR kod za print, a izmjene cijena radimo brzo kad god zatrebaju.' },
]
</script>

<style scoped>
.demo-tabs { margin-bottom: 2rem; }
.demo { display: grid; grid-template-columns: 400px minmax(0, 1fr); gap: clamp(2rem, 6vw, 5rem); align-items: center; }
.demo > * { min-width: 0; } /* traka kategorija u cjeniku ne smije rastegnuti stupac */
.phone { position: relative; width: 100%; max-width: 380px; margin: 0 auto; border: 10px solid #1d1f1e; border-radius: 40px; overflow: hidden; background: #000; box-shadow: 0 40px 80px -40px rgba(18, 61, 55, 0.6); }
.phone-screen {
  position: relative; height: min(72vh, 700px); overflow-y: auto; overscroll-behavior: contain; background: #fff;
  scrollbar-width: none; /* skrivena traka — skrolanje i dalje radi */
}
.phone-screen::-webkit-scrollbar { display: none; }

/* Pokazatelj skrolanja na dnu okvira */
.scroll-hint {
  position: absolute; left: 0; right: 0; bottom: 0; z-index: 6; pointer-events: none;
  display: flex; flex-direction: column; align-items: center; gap: 0.1rem;
  padding: 2.6rem 0 0.9rem; font-size: 0.68rem; font-weight: 700; letter-spacing: 0.18em; text-transform: uppercase; color: #fff;
  background: linear-gradient(transparent, rgba(18, 22, 20, 0.62));
  transition: opacity 0.6s var(--ease);
}
.scroll-hint.is-hidden { opacity: 0; }
.hint-arrow { font-size: 1.2rem; line-height: 1; animation: hint-bounce 1.6s var(--ease) infinite; }
.hint-touch { display: none; }
@media (hover: none) { .hint-desktop { display: none; } .hint-touch { display: inline; } }
@keyframes hint-bounce { 0%, 100% { transform: translateY(0); opacity: 1; } 50% { transform: translateY(6px); opacity: 0.6; } }
.demo-title { margin: 0.9rem 0 0.8rem; }
.demo-facts { margin: 1.6rem 0; font-size: 0.95rem; }
.demo-qr { display: flex; align-items: center; gap: 1.2rem; padding: 1rem; background: var(--ivory); border: 1px solid var(--line); max-width: 420px; }
.demo-qr img, .demo-qr-ph { width: 120px; height: 120px; flex-shrink: 0; background: #fff; }
.demo-qr .small { margin-bottom: 0.6rem; line-height: 1.5; }
.demo-open { display: none; }

.benefits { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem 2.5rem; }
.benefit { border-top: 1px solid var(--line-strong); padding-top: 1.4rem; }
.benefit-num { font-family: var(--font-serif); font-style: italic; font-size: 1.3rem; color: var(--petrol); }
.benefit-title { margin: 0.8rem 0 0.5rem; font-size: 1.45rem; line-height: 1.2; }

.steps { list-style: none; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2rem; }
.steps li { border-top: 1px solid var(--line-dark); padding-top: 1.4rem; }
.step-num { font-family: var(--font-serif); font-size: 3rem; line-height: 1; color: var(--muted-green); }
.step-title { margin: 0.8rem 0 0.4rem; font-size: 1.45rem; }
.steps p { color: var(--on-dark-soft); font-size: 0.95rem; }

@media (max-width: 900px) {
  .demo { grid-template-columns: minmax(0, 1fr); }
  .benefits, .steps { grid-template-columns: 1fr 1fr; }
}
@media (max-width: 560px) {
  .demo-tabs { flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; margin-left: calc(-1 * var(--gutter)); margin-right: calc(-1 * var(--gutter)); padding: 0 var(--gutter); }
  .demo-tabs .tab { white-space: nowrap; }
  .phone { border-width: 7px; border-radius: 30px; }
  .phone-screen { height: 68vh; }
  .demo-qr { display: none; } /* na mobitelu skeniranje nema smisla — umjesto toga gumb .demo-open */
  .demo-open { display: flex; width: 100%; }
  .benefits, .steps { grid-template-columns: 1fr; }
}
/* Mreža QR kodova svih primjera */
.scan-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; padding: 0; list-style: none; }
.scan-card {
  display: grid; justify-items: center; gap: 0.5rem; height: 100%; padding: 1.4rem 1rem; text-align: center;
  text-decoration: none; color: var(--text); background: var(--white); border: 1px solid var(--line);
  transition: border-color var(--t-fast), transform var(--t-fast);
}
.scan-card:hover { border-color: var(--petrol); transform: translateY(-2px); }
.scan-card img, .scan-ph { width: 140px; height: 140px; }
.scan-ph { background: var(--sand-soft); }
.scan-name { font-family: var(--font-serif); font-size: 1.2rem; line-height: 1.2; }
.scan-touch { display: none; margin: -1rem 0 1.5rem; }
.qr-video { display: block; width: 100%; max-height: 80vh; background: var(--charcoal); }
.qr-photos { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1.5rem; }
.qr-photo figcaption { margin-top: 0.6rem; }
@media (max-width: 900px) { .scan-grid, .qr-photos { grid-template-columns: repeat(2, 1fr); } }
/* Na dodirnim ekranima skeniranje vlastitog ekrana nema smisla: manji kodovi, poruka da se dodirne */
@media (hover: none) and (max-width: 700px) {
  .scan-touch { display: block; }
  .scan-card img, .scan-ph { width: 88px; height: 88px; }
}
@media (max-width: 480px) { .qr-photos { grid-template-columns: 1fr; } }
</style>
