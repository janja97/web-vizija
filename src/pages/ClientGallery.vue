<template>
  <div class="cg">
    <header class="cg-bar">
      <div class="container cg-bar-inner">
        <WvLogo />
        <span class="cg-private">🔒 Privatna galerija</span>
      </div>
    </header>

    <!-- Učitavanje -->
    <div v-if="state === 'loading'" class="cg-center"><div class="spinner"></div><p class="muted small">Učitavanje galerije…</p></div>

    <!-- Greške -->
    <div v-else-if="state !== 'ok'" class="cg-center container container--narrow">
      <p class="eyebrow">Galerija</p>
      <h1 class="h2">{{ messages[state].title }}</h1>
      <p class="lead">{{ messages[state].text }}</p>
      <p class="small muted">Kontakt: <a :href="`mailto:${site.email}`">{{ site.email }}</a> · <a :href="site.phoneHref">{{ site.phone }}</a></p>
    </div>

    <!-- Galerija -->
    <template v-else>
      <section class="cg-hero">
        <div v-if="cover" class="cg-cover"><img :src="cover.preview" :alt="cover.file_name" fetchpriority="high" /></div>
        <div class="container cg-hero-text">
          <p class="eyebrow">{{ data.gallery.client_name || 'Vaše fotografije' }}</p>
          <h1 class="h1">{{ data.gallery.title }}</h1>
          <p class="cg-meta">
            <template v-if="data.gallery.shoot_date">{{ fmtDate(data.gallery.shoot_date) }} · </template>
            {{ plural(data.photos.length, 'fotografija', 'fotografije', 'fotografija') }}
            <template v-if="data.gallery.expires_at"> · dostupno do {{ fmtDate(data.gallery.expires_at) }}</template>
          </p>
          <p v-if="data.gallery.message" class="lead cg-message">{{ data.gallery.message }}</p>
          <div v-if="data.gallery.allow_download && data.photos.length" class="cg-actions">
            <button type="button" class="btn btn--primary" :disabled="dl.busy" @click="downloadAll">
              {{ dl.busy ? `Pripremam ZIP… ${dl.done}/${dl.total}` : `Preuzmi sve — ZIP (${fmtSize(totalSize)})` }}
            </button>
            <span v-if="dl.busy" class="small muted">Ne zatvarajte stranicu dok preuzimanje ne završi.</span>
            <span v-else-if="dl.ok" class="small cg-ok">✓ Sve fotografije su preuzete.</span>
            <span v-else class="small muted">Sve fotografije u punoj kvaliteti u jednoj datoteci.</span>
          </div>
          <p v-if="dl.error" class="msg msg--error cg-dl-error" role="alert">
            {{ dl.error }}
            <button type="button" class="linkish" @click="downloadOneByOne">Preuzmi jednu po jednu</button>
          </p>
        </div>
      </section>

      <section class="container cg-grid-wrap">
        <ul class="cg-grid" role="list">
          <li v-for="(p, i) in data.photos" :key="p.id" class="cg-item">
            <button type="button" class="cg-thumb" :aria-label="`Otvori fotografiju ${i + 1}`" @click="active = i">
              <img :src="p.thumb" :alt="p.file_name" loading="lazy" :width="p.width" :height="p.height" />
            </button>
            <a v-if="p.download" :href="p.download" class="cg-dl" download :aria-label="`Preuzmi ${p.file_name}`" title="Preuzmi original">↓</a>
          </li>
        </ul>
      </section>

      <footer class="cg-foot container">
        <p>{{ data.studio?.studio_name || 'Web Vizija' }} · <a :href="`mailto:${contactEmail}`">{{ contactEmail }}</a><template v-if="data.studio?.contact_phone"> · {{ data.studio.contact_phone }}</template></p>
        <p class="small muted">Fotografije su namijenjene isključivo vama. Molimo ne prosljeđujte ovaj link osobama kojima nije namijenjen.</p>
      </footer>

      <WvLightbox v-model:index="active" :items="lightboxItems" />
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import WvLogo from '../components/WvLogo.vue'
import WvLightbox from '../components/WvLightbox.vue'
import { site } from '../data/site'
import { getSupabase } from '../lib/supabase'
import { fmtDate, fmtSize, plural } from '../admin/constants'
import { downloadZip, safeZipName } from '../utils/zipDownload'
import '../admin/admin.css'

const route = useRoute()
const state = ref('loading') // loading | ok | notfound | expired | error
const data = ref(null)
const active = ref(null)
const dl = reactive({ busy: false, done: 0, total: 0, error: '', ok: false })
let refreshTimer = null

const messages = {
  notfound: { title: 'Galerija nije dostupna', text: 'Link nije ispravan ili galerija više nije aktivna. Provjerite jeste li kopirali cijeli link ili nas kontaktirajte.' },
  expired: { title: 'Link je istekao', text: 'Ova galerija više nije dostupna. Ako vam fotografije još trebaju, javite nam se pa ćemo vam poslati novi link.' },
  error: { title: 'Nešto nije u redu', text: 'Galeriju trenutno nije moguće učitati. Pokušajte ponovno za nekoliko minuta.' },
}

const cover = computed(() => data.value?.photos.find((p) => p.id === data.value.gallery.cover_photo_id) || data.value?.photos[0])
const totalSize = computed(() => data.value?.photos.reduce((s, p) => s + (p.size_bytes || 0), 0) || 0)
const contactEmail = computed(() => data.value?.studio?.contact_email || site.email)
const lightboxItems = computed(() => (data.value?.photos || []).map((p) => ({
  image: { provider: 'local', src: p.preview, alt: p.file_name, ratio: p.width / p.height, stock: false },
  caption: p.file_name,
  download: p.download,
})))

async function load(silent = false) {
  if (!silent) state.value = 'loading'
  try {
    const supabase = await getSupabase()
    const { data: res, error } = await supabase.functions.invoke('gallery', { body: { token: route.params.token } })
    if (error) {
      const status = error.context?.status
      state.value = status === 410 ? 'expired' : status === 404 ? 'notfound' : 'error'
      return
    }
    data.value = res
    state.value = 'ok'
    // potpisani linkovi vrijede 1 h — osvježi ih prije isteka
    clearTimeout(refreshTimer)
    refreshTimer = setTimeout(() => load(true), Math.max(60, (res.expires_in || 3600) - 300) * 1000)
  } catch {
    if (!silent) state.value = 'error'
  }
}

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)) }

// Sve fotografije u jednoj ZIP datoteci
async function downloadAll() {
  dl.busy = true; dl.done = 0; dl.total = data.value.photos.length; dl.error = ''; dl.ok = false
  try {
    const files = data.value.photos.filter((p) => p.download).map((p) => ({ name: p.file_name, url: p.download }))
    const finished = await downloadZip(files, safeZipName(data.value.gallery.title), (done, total) => {
      dl.done = done; dl.total = total
    })
    dl.ok = finished
  } catch (e) {
    console.error(e)
    dl.error = 'ZIP preuzimanje nije uspjelo (možda je link za preuzimanje istekao — osvježite stranicu).'
  } finally {
    dl.busy = false
  }
}

// Rezervna opcija: datoteku po datoteku
async function downloadOneByOne() {
  dl.busy = true; dl.done = 0; dl.total = data.value.photos.length; dl.error = ''
  for (const p of data.value.photos) {
    if (!p.download) continue
    const a = document.createElement('a')
    a.href = p.download
    a.download = p.file_name
    document.body.appendChild(a)
    a.click()
    a.remove()
    dl.done++
    await sleep(900) // razmak da preglednik ne blokira uzastopna preuzimanja
  }
  dl.busy = false
}

onMounted(() => {
  // link sadrži tajni token — ne šalji ga drugim stranicama kao referrer
  const meta = document.createElement('meta')
  meta.name = 'referrer'
  meta.content = 'no-referrer'
  document.head.appendChild(meta)
  load()
})
onUnmounted(() => clearTimeout(refreshTimer))
</script>

<style scoped>
.cg { min-height: 100vh; background: var(--ivory); }
.cg-bar { border-bottom: 1px solid var(--line); background: rgba(244, 241, 235, 0.95); }
.cg-bar-inner { display: flex; justify-content: space-between; align-items: center; height: 72px; }
.cg-private { font-size: 0.78rem; color: var(--text-soft); }
.cg-center { min-height: 60vh; display: grid; place-content: center; justify-items: center; gap: 1rem; text-align: center; padding: 3rem 1rem; }
.cg-center .lead { margin: 0 auto; }
.cg-center a { color: var(--petrol); }

.cg-hero { position: relative; }
.cg-cover { height: min(62vh, 620px); overflow: hidden; background: var(--sand); }
.cg-cover img { width: 100%; height: 100%; object-fit: cover; }
.cg-hero-text { padding-top: 2.5rem; padding-bottom: 2rem; }
.cg-hero-text .h1 { margin-top: 1rem; }
.cg-meta { margin-top: 0.8rem; color: var(--text-soft); font-size: 0.9rem; }
.cg-message { margin-top: 1.2rem; }
.cg-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.8rem 1.4rem; margin-top: 1.8rem; }
.cg-actions .small { max-width: 30rem; }
.cg-ok { color: #2f6b4f; font-weight: 600; }
.cg-dl-error { margin-top: 1rem; display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; align-items: baseline; }
.linkish { background: none; border: 0; padding: 0; color: inherit; font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; }

.cg-grid-wrap { padding-bottom: 4rem; }
.cg-grid { list-style: none; columns: 3; column-gap: 0.9rem; }
.cg-item { position: relative; break-inside: avoid; margin-bottom: 0.9rem; }
.cg-thumb { display: block; width: 100%; padding: 0; border: 0; background: var(--sand-soft); cursor: zoom-in; overflow: hidden; }
.cg-thumb img { width: 100%; height: auto; display: block; transition: transform 0.8s var(--ease); }
.cg-thumb:hover img { transform: scale(1.03); }
.cg-dl {
  position: absolute; right: 0.6rem; bottom: 0.6rem; width: 38px; height: 38px; display: grid; place-items: center;
  background: rgba(244, 241, 235, 0.94); color: var(--charcoal); text-decoration: none; font-weight: 700; border-radius: 50%;
  opacity: 0; transition: opacity var(--t-fast);
}
.cg-item:hover .cg-dl, .cg-dl:focus { opacity: 1; }
@media (hover: none) { .cg-dl { opacity: 1; } }

.cg-foot { padding-top: 2rem; padding-bottom: 3rem; border-top: 1px solid var(--line); display: grid; gap: 0.4rem; font-size: 0.9rem; }
.cg-foot a { color: var(--petrol); }

@media (max-width: 900px) { .cg-grid { columns: 2; } }
@media (max-width: 520px) {
  .cg-grid { columns: 2; column-gap: 0.5rem; }
  .cg-item { margin-bottom: 0.5rem; }
  .cg-dl { width: 32px; height: 32px; right: 0.4rem; bottom: 0.4rem; }
  .cg-cover { height: 44vh; }
  .cg-actions .btn { width: 100%; }
}
</style>
