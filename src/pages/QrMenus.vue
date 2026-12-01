<template>
  <WvPageHero
    eyebrow="QR cjenici · Mostar"
    title="Digitalni QR cjenik za vaš <em>kafić ili restoran</em>"
    lead="Gosti skeniraju QR kod na stolu i odmah vide pregledan cjenik na mobitelu — bez aplikacije. Cijene mijenjate u sekundi, bez ponovnog printanja. Uz to možemo fotografirati i vaša jela i pića."
    :crumbs="[{ name: 'QR cjenici', path: '/qr-cjenici' }]"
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
        lead="Četiri lokala, četiri različita dizajna. Skrolajte cjenik u mobitelu, kliknite kategorije — ili skenirajte QR kod i otvorite ga na svom telefonu."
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
        <div class="phone" aria-label="Pregled cjenika">
          <div v-for="m in demoMenus" v-show="active === m.slug" :key="m.slug" class="phone-screen" data-menu-scroll>
            <component :is="themeOf(m.theme).component" :menu="m" preview />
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

  <WvFaq :items="faq.qr" bg="bg-white" />
  <WvCtaBand
    title="Želite QR cjenik <em>za svoj lokal?</em>"
    lead="Pošaljite nam postojeći cjenik (fotografija s mobitela je dovoljna) — dobit ćete besplatnu ponudu i prijedlog dizajna."
    button="Zatraži ponudu"
    :to="{ path: '/kontakt', query: { usluga: 'qr-menu' } }"
  />
</template>

<script setup>
import { computed, onMounted, reactive, ref, watch } from 'vue'
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { demoMenus } from '../data/demoMenus'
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
onMounted(() => makeQr(active.value))
watch(active, makeQr)

const benefits = [
  { title: 'Cijene mijenjate odmah', text: 'Nova cijena ili novi artikl vidljiv je gostima istog trena — bez ponovnog printanja cjenika i QR kodova.' },
  { title: 'Bez aplikacije', text: 'Gost skenira QR kod kamerom mobitela i cjenik se otvara u pregledniku. Radi na svakom telefonu.' },
  { title: 'Dizajn za vaš lokal', text: 'Pet dizajna — od elegantnog za restorane do tamnog za barove — prilagođenih vašim bojama i logotipu.' },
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
.phone { width: 100%; max-width: 380px; margin: 0 auto; border: 10px solid #1d1f1e; border-radius: 40px; overflow: hidden; background: #000; box-shadow: 0 40px 80px -40px rgba(18, 61, 55, 0.6); }
.phone-screen { position: relative; height: min(72vh, 700px); overflow-y: auto; overscroll-behavior: contain; background: #fff; }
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
</style>
