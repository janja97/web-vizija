<template>
  <div class="me">
    <router-link to="/admin/cjenici" class="back small">← Svi cjenici</router-link>

    <div v-if="loading" class="adm-card empty"><div class="spinner" style="margin: 0 auto"></div></div>
    <p v-else-if="!row" class="msg msg--error">{{ error || 'Cjenik nije pronađen.' }}</p>

    <template v-else>
      <!-- Traka s akcijama -->
      <header class="me-bar">
        <div class="me-bar-title">
          <h1>{{ form.name || 'Cjenik' }}</h1>
          <span class="pill" :class="row.is_published ? 'pill--ok' : 'pill--off'">{{ row.is_published ? 'Objavljen' : 'Skriven' }}</span>
          <span v-if="dirty" class="pill pill--warn">Nespremljene izmjene</span>
        </div>
        <div class="adm-actions">
          <a v-if="row.is_published" :href="`/meni/${row.slug}`" target="_blank" rel="noopener" class="btn btn--ghost btn--sm">Otvori ↗</a>
          <button type="button" class="btn btn--ghost btn--sm" :disabled="busy" @click="togglePublish">{{ row.is_published ? 'Sakrij' : 'Objavi' }}</button>
          <button type="button" class="btn btn--primary btn--sm" :disabled="busy || !dirty" @click="save">{{ busy ? 'Spremanje…' : 'Spremi' }}</button>
        </div>
      </header>

      <p v-if="error" class="msg msg--error" role="alert">{{ error }}</p>
      <p v-if="savedMsg" class="msg msg--ok" role="status">{{ savedMsg }}</p>

      <!-- Mobitel: prebacivanje uređivanje / pregled -->
      <div class="me-tabs" role="tablist">
        <button type="button" role="tab" :aria-selected="mobileTab === 'edit'" :class="{ on: mobileTab === 'edit' }" @click="mobileTab = 'edit'">Uređivanje</button>
        <button type="button" role="tab" :aria-selected="mobileTab === 'preview'" :class="{ on: mobileTab === 'preview' }" @click="mobileTab = 'preview'">Pregled</button>
      </div>

      <div class="me-layout" :class="`show-${mobileTab}`">
        <div class="me-form">
          <!-- Osnovno -->
          <section class="adm-card">
            <h2>Osnovno</h2>
            <div class="f-grid">
              <div class="f">
                <label for="me-name">Naziv (interno) *</label>
                <input id="me-name" v-model.trim="form.name" maxlength="120" />
              </div>
              <div class="f">
                <label for="me-slug">Adresa</label>
                <div class="slug-field">
                  <span>/meni/</span>
                  <input id="me-slug" v-model="form.slug" maxlength="60" @input="form.slug = slugify(form.slug)" />
                </div>
              </div>
              <div class="f full">
                <span class="lbl">Dizajn</span>
                <div class="themes">
                  <label v-for="t in themes" :key="t.key" class="theme-opt" :class="{ on: form.theme === t.key }">
                    <input v-model="form.theme" type="radio" :value="t.key" class="sr-only" />
                    <span class="theme-swatch"><i v-for="col in t.swatch" :key="col" :style="{ background: col }"></i></span>
                    <strong>{{ t.name }}</strong>
                    <small>{{ t.description }}</small>
                  </label>
                </div>
              </div>
            </div>
          </section>

          <!-- Zaglavlje -->
          <section class="adm-card">
            <h2>Zaglavlje</h2>
            <div class="f-grid">
              <div class="f">
                <label for="me-title">Naslov</label>
                <input id="me-title" v-model.trim="content.title" maxlength="80" placeholder="Naziv lokala" />
              </div>
              <div class="f">
                <label for="me-sub">Podnaslov</label>
                <input id="me-sub" v-model.trim="content.subtitle" maxlength="80" placeholder="npr. Cjenik pića" />
              </div>
              <div class="f">
                <label for="me-cur">Valuta</label>
                <select id="me-cur" v-model="content.currency">
                  <option value="KM">KM</option>
                  <option value="€">€ (EUR)</option>
                </select>
              </div>
              <div class="f">
                <label for="me-note">Napomena na dnu</label>
                <input id="me-note" v-model.trim="content.note" maxlength="160" placeholder="npr. Cijene s uključenim PDV-om" />
              </div>
              <div class="f">
                <span class="lbl">Logo</span>
                <div class="img-field">
                  <img v-if="content.logo" :src="publicImageUrl(content.logo)" alt="Logo" class="img-thumb img-thumb--contain" />
                  <label class="btn btn--ghost btn--sm">{{ content.logo ? 'Zamijeni' : 'Dodaj logo' }}
                    <input type="file" accept="image/*" class="sr-only" @change="pickImage($event, (img) => (content.logo = img), 600)" />
                  </label>
                  <button v-if="content.logo" type="button" class="linkish" @click="content.logo = null">Ukloni</button>
                </div>
              </div>
              <div class="f">
                <span class="lbl">Naslovna slika</span>
                <div class="img-field">
                  <img v-if="content.cover" :src="publicImageUrl(content.cover)" alt="Naslovna" class="img-thumb" />
                  <label class="btn btn--ghost btn--sm">{{ content.cover ? 'Zamijeni' : 'Dodaj sliku' }}
                    <input type="file" accept="image/*" class="sr-only" @change="pickImage($event, (img) => (content.cover = img), 1800)" />
                  </label>
                  <button v-if="content.cover" type="button" class="linkish" @click="content.cover = null">Ukloni</button>
                </div>
              </div>
            </div>
          </section>

          <!-- Kategorije i artikli -->
          <section class="adm-card">
            <div class="sec-head">
              <h2>Kategorije i artikli</h2>
              <button type="button" class="btn btn--ghost btn--sm" @click="addCategory">+ Kategorija</button>
            </div>

            <div v-for="(cat, ci) in content.categories" :key="cat.id" class="cat">
              <div class="cat-head">
                <input v-model.trim="cat.name" class="cat-name" placeholder="Naziv kategorije (npr. Kava)" :aria-label="`Naziv kategorije ${ci + 1}`" />
                <div class="ctrl">
                  <button type="button" class="icon-btn" title="Gore" :disabled="ci === 0" @click="move(content.categories, ci, -1)">↑</button>
                  <button type="button" class="icon-btn" title="Dolje" :disabled="ci === content.categories.length - 1" @click="move(content.categories, ci, 1)">↓</button>
                  <button type="button" class="icon-btn danger" title="Obriši kategoriju" @click="removeCategory(ci)">✕</button>
                </div>
              </div>
              <input v-model.trim="cat.description" class="cat-desc" placeholder="Opis kategorije (neobavezno)" :aria-label="`Opis kategorije ${ci + 1}`" />

              <div v-for="(it, ii) in cat.items" :key="it.id" class="item" :class="{ off: !it.available }">
                <div class="item-img">
                  <img v-if="it.image" :src="publicImageUrl(it.image)" :alt="it.name" />
                  <label class="item-img-btn" :title="it.image ? 'Zamijeni sliku' : 'Dodaj sliku'">
                    <span v-if="!it.image">+ slika</span>
                    <input type="file" accept="image/*" class="sr-only" @change="pickImage($event, (img) => (it.image = img), 800)" />
                  </label>
                  <button v-if="it.image" type="button" class="item-img-x" title="Ukloni sliku" @click="it.image = null">✕</button>
                </div>
                <div class="item-fields">
                  <input v-model.trim="it.name" class="i-name" placeholder="Naziv artikla" :aria-label="`Naziv artikla ${ii + 1}`" />
                  <input v-model.trim="it.size" class="i-size" placeholder="0,3 l" :aria-label="`Količina artikla ${ii + 1}`" />
                  <div class="i-price">
                    <input :value="priceText(it.price)" inputmode="decimal" placeholder="0,00" :aria-label="`Cijena artikla ${ii + 1}`" @change="it.price = parsePrice($event.target.value); $event.target.value = priceText(it.price)" />
                    <span>{{ content.currency }}</span>
                  </div>
                  <input v-model.trim="it.description" class="i-desc" placeholder="Opis (neobavezno)" :aria-label="`Opis artikla ${ii + 1}`" />
                  <label class="f-check i-avail"><input v-model="it.available" type="checkbox" /> Dostupno</label>
                </div>
                <div class="ctrl ctrl--item">
                  <button type="button" class="icon-btn" title="Gore" :disabled="ii === 0" @click="move(cat.items, ii, -1)">↑</button>
                  <button type="button" class="icon-btn" title="Dolje" :disabled="ii === cat.items.length - 1" @click="move(cat.items, ii, 1)">↓</button>
                  <button type="button" class="icon-btn danger" title="Obriši artikl" @click="cat.items.splice(ii, 1)">✕</button>
                </div>
              </div>
              <button type="button" class="add-item" @click="addItem(cat)">+ Dodaj artikl</button>
            </div>

            <p v-if="!content.categories.length" class="muted small">Još nema kategorija.</p>
            <p v-if="uploading" class="small muted" style="margin-top: 0.8rem">Prijenos slike…</p>
          </section>

          <!-- Informacije -->
          <section class="adm-card">
            <h2>Informacije na dnu</h2>
            <div class="f-grid">
              <div class="f"><label for="me-hours">Radno vrijeme</label><input id="me-hours" v-model.trim="content.info.hours" placeholder="Pon–Sub 07–23 · Ned 08–22" /></div>
              <div class="f"><label for="me-addr">Adresa</label><input id="me-addr" v-model.trim="content.info.address" placeholder="Ulica 1, Mostar" /></div>
              <div class="f"><label for="me-phone">Telefon</label><input id="me-phone" v-model.trim="content.info.phone" type="tel" /></div>
              <div class="f"><label for="me-ig">Instagram</label><input id="me-ig" v-model.trim="content.info.instagram" placeholder="@naziv_lokala" /></div>
              <div class="f"><label for="me-wifi">Wi-Fi mreža</label><input id="me-wifi" v-model.trim="content.info.wifi_name" /></div>
              <div class="f"><label for="me-wifip">Wi-Fi lozinka</label><input id="me-wifip" v-model.trim="content.info.wifi_password" /></div>
            </div>
          </section>

          <!-- QR kod -->
          <section class="adm-card qr">
            <h2>QR kod</h2>
            <p class="muted small">QR kod vodi na <strong>{{ menuUrl(row.slug) }}</strong>. Ako promijenite sadržaj cjenika, isti QR kod i dalje vrijedi — ne treba ga ponovno printati.</p>
            <p v-if="!row.is_published" class="msg msg--info" style="margin-top: 1rem">Cjenik je skriven — gosti će vidjeti „Cjenik nije dostupan” dok ga ne objavite.</p>
            <div class="qr-row">
              <img v-if="qrPng" :src="qrPng" alt="QR kod cjenika" class="qr-img" />
              <div v-else class="qr-img qr-ph"><div class="spinner"></div></div>
              <div class="adm-actions qr-actions">
                <button type="button" class="btn btn--primary btn--sm" :disabled="!qrPng" @click="downloadQr('png')">Preuzmi PNG (print)</button>
                <button type="button" class="btn btn--ghost btn--sm" :disabled="!qrPng" @click="downloadQr('svg')">Preuzmi SVG (vektor)</button>
                <button type="button" class="btn btn--ghost btn--sm" @click="copyLink">{{ copied ? 'Kopirano ✓' : 'Kopiraj link' }}</button>
              </div>
            </div>
          </section>

          <section class="adm-card danger-zone">
            <h2>Brisanje</h2>
            <p class="muted small">Trajno briše cjenik i sve njegove slike. Postojeći QR kodovi prestat će raditi.</p>
            <button type="button" class="btn btn--danger btn--sm" :disabled="busy" @click="removeMenu">Obriši cjenik</button>
          </section>
        </div>

        <!-- Pregled uživo -->
        <aside class="me-preview" aria-label="Pregled cjenika">
          <div class="phone">
            <div class="phone-screen" data-menu-scroll>
              <component :is="themeOf(form.theme).component" :menu="{ name: form.name, content }" preview />
            </div>
          </div>
          <p class="small muted preview-hint">Pregled uživo — gosti vide izmjene tek nakon „Spremi”.</p>
        </aside>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { onBeforeRouteLeave, useRoute, useRouter } from 'vue-router'
import { getSupabase, errorMessage } from '../lib/supabase'
import { themes, themeOf } from '../menus/themes'
import { MENU_BUCKET, normalizeContent, publicImageUrl, parsePrice, slugify, uid, menuUrl, emptyContent } from '../menus/menuUtils'
import { resizeToWebp } from './imageProcessing'

const route = useRoute()
const router = useRouter()
const id = route.params.id

const row = ref(null)
const form = reactive({ name: '', slug: '', theme: 'elegant' })
const content = reactive(emptyContent())
const loading = ref(true)
const busy = ref(false)
const uploading = ref(false)
const error = ref('')
const savedMsg = ref('')
const copied = ref(false)
const mobileTab = ref('edit')
const qrPng = ref('')
let saved = '' // snimka spremljenog stanja (za "nespremljene izmjene")
let savedPaths = new Set()

const snapshot = () => JSON.stringify({ form, content })
const dirty = computed(() => (row.value ? snapshot() !== saved : false))

function imagePaths(c) {
  const s = new Set()
  if (c.logo?.path) s.add(c.logo.path)
  if (c.cover?.path) s.add(c.cover.path)
  for (const cat of c.categories) for (const it of cat.items) if (it.image?.path) s.add(it.image.path)
  return s
}

function apply(data) {
  row.value = data
  Object.assign(form, { name: data.name, slug: data.slug, theme: data.theme })
  Object.assign(content, normalizeContent(data.content))
  saved = snapshot()
  savedPaths = imagePaths(content)
}

async function load() {
  loading.value = true; error.value = ''
  try {
    const supabase = await getSupabase()
    const { data, error: e } = await supabase.from('menus').select('*').eq('id', id).maybeSingle()
    if (e) throw e
    if (data) apply(data)
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
}

// ── Uređivanje ───────────────────────────────────────────
const priceText = (p) => (p === null || p === undefined || p === '' ? '' : Number(p).toLocaleString('hr-HR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }))

function move(list, i, step) {
  const j = i + step
  if (j < 0 || j >= list.length) return
  const [x] = list.splice(i, 1)
  list.splice(j, 0, x)
}
function addCategory() {
  content.categories.push({ id: uid(), name: '', description: '', items: [newItem()] })
}
function newItem() { return { id: uid(), name: '', description: '', size: '', price: null, image: null, available: true } }
function addItem(cat) { cat.items.push(newItem()) }
function removeCategory(i) {
  const cat = content.categories[i]
  if (cat.items.some((it) => it.name) && !confirm(`Obrisati kategoriju „${cat.name || 'bez naziva'}” i sve njezine artikle?`)) return
  content.categories.splice(i, 1)
}

async function pickImage(e, setter, maxSide) {
  const file = e.target.files?.[0]
  e.target.value = ''
  if (!file) return
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) { error.value = 'Podržane su JPG, PNG i WebP slike.'; return }
  uploading.value = true; error.value = ''
  try {
    const blob = await resizeToWebp(file, maxSide, 0.84)
    const supabase = await getSupabase()
    const path = `${id}/${uid()}.webp`
    const { error: ue } = await supabase.storage.from(MENU_BUCKET).upload(path, blob, { contentType: 'image/webp', cacheControl: '31536000', upsert: false })
    if (ue) throw ue
    setter({ path })
  } catch (err) {
    error.value = errorMessage(err)
  } finally {
    uploading.value = false
  }
}

// ── Spremanje ────────────────────────────────────────────
async function save() {
  error.value = ''; savedMsg.value = ''
  if (!form.name) { error.value = 'Upišite naziv cjenika.'; return }
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(form.slug) || form.slug.length < 2) { error.value = 'Adresa smije sadržavati samo mala slova, brojeve i crtice.'; return }
  if (form.slug !== row.value.slug && row.value.is_published &&
      !confirm(`Promjena adrese: QR kodovi koji vode na /meni/${row.value.slug} prestat će raditi. Nastaviti?`)) return
  busy.value = true
  try {
    const supabase = await getSupabase()
    const payload = JSON.parse(JSON.stringify(content))
    const { data, error: e } = await supabase.from('menus').update({
      name: form.name, slug: form.slug, theme: form.theme, content: payload, updated_at: new Date().toISOString(),
    }).eq('id', id).select('*').single()
    if (e) throw e
    // obriši slike koje više nisu u cjeniku
    const now = imagePaths(content)
    const removed = [...savedPaths].filter((p) => !now.has(p))
    if (removed.length) await supabase.storage.from(MENU_BUCKET).remove(removed).catch(() => {})
    apply(data)
    savedMsg.value = row.value.is_published ? 'Spremljeno — gosti već vide nove izmjene.' : 'Spremljeno.'
    setTimeout(() => (savedMsg.value = ''), 3500)
  } catch (e) {
    error.value = e?.code === '23505' ? 'Ta adresa je već zauzeta — odaberite drugu.' : errorMessage(e)
  } finally {
    busy.value = false
  }
}

async function togglePublish() {
  if (dirty.value && !row.value.is_published) {
    await save()
    if (dirty.value) return
  }
  busy.value = true; error.value = ''
  try {
    const supabase = await getSupabase()
    const { data, error: e } = await supabase.from('menus').update({ is_published: !row.value.is_published }).eq('id', id).select('*').single()
    if (e) throw e
    row.value = data
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}

async function removeMenu() {
  if (!confirm(`Trajno obrisati cjenik „${row.value.name}”? QR kodovi prestaju raditi.`)) return
  busy.value = true
  try {
    const supabase = await getSupabase()
    const { data: files } = await supabase.storage.from(MENU_BUCKET).list(id, { limit: 1000 })
    if (files?.length) await supabase.storage.from(MENU_BUCKET).remove(files.map((f) => `${id}/${f.name}`))
    const { error: e } = await supabase.from('menus').delete().eq('id', id)
    if (e) throw e
    saved = snapshot() // ne pitaj za nespremljene izmjene
    router.replace('/admin/cjenici')
  } catch (e) {
    error.value = errorMessage(e)
    busy.value = false
  }
}

// ── QR kod ───────────────────────────────────────────────
const QR_OPTS = { errorCorrectionLevel: 'M', margin: 2, color: { dark: '#000000', light: '#ffffff' } }

async function renderQr() {
  if (!row.value) return
  const QRCode = (await import('qrcode')).default
  qrPng.value = await QRCode.toDataURL(menuUrl(row.value.slug), { ...QR_OPTS, width: 1200 })
}

async function downloadQr(type) {
  const QRCode = (await import('qrcode')).default
  const url = menuUrl(row.value.slug)
  const a = document.createElement('a')
  if (type === 'svg') {
    const svg = await QRCode.toString(url, { ...QR_OPTS, type: 'svg' })
    a.href = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }))
  } else {
    a.href = qrPng.value
  }
  a.download = `qr-${row.value.slug}.${type}`
  a.click()
}

async function copyLink() {
  try { await navigator.clipboard.writeText(menuUrl(row.value.slug)) } catch { /* ignoriraj */ }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

watch(() => row.value?.slug, renderQr)

// ── Upozorenje za nespremljene izmjene ───────────────────
function beforeUnload(e) { if (dirty.value) { e.preventDefault(); e.returnValue = '' } }
onBeforeRouteLeave(() => (dirty.value ? confirm('Imate nespremljene izmjene. Napustiti stranicu bez spremanja?') : true))
onMounted(() => { load(); window.addEventListener('beforeunload', beforeUnload) })
onBeforeUnmount(() => window.removeEventListener('beforeunload', beforeUnload))
</script>

<style scoped>
.back { display: inline-block; margin-bottom: 1rem; color: var(--text-soft); }

.me-bar {
  position: sticky; top: 0; z-index: 20; display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.6rem 1rem;
  padding: 0.8rem 0; margin-bottom: 1rem; background: var(--ivory); border-bottom: 1px solid var(--line);
}
.me-bar-title { display: flex; flex-wrap: wrap; align-items: center; gap: 0.5rem 0.8rem; min-width: 0; }
.me-bar h1 { font-size: clamp(1.5rem, 2.6vw, 2rem); }
.me > .msg { margin-bottom: 1rem; }

.me-tabs { display: none; }
.me-layout { display: grid; grid-template-columns: minmax(0, 1fr) 390px; gap: 1.5rem; align-items: start; }
.me-form { min-width: 0; }
.me-form .adm-card + .adm-card { margin-top: 1.25rem; }

/* Pregled u okviru mobitela */
.me-preview { position: sticky; top: 5.5rem; }
.phone { width: 100%; max-width: 390px; margin: 0 auto; border: 10px solid #1d1f1e; border-radius: 38px; overflow: hidden; background: #000; box-shadow: 0 30px 60px -30px rgba(0, 0, 0, 0.5); }
.phone-screen { height: min(78vh, 760px); overflow-y: auto; overscroll-behavior: contain; background: #fff; }
.preview-hint { text-align: center; margin-top: 0.8rem; }

.slug-field { display: flex; align-items: stretch; border: 1px solid var(--line-strong); border-radius: var(--radius); background: #fff; }
.slug-field span { display: flex; align-items: center; padding: 0 0.1rem 0 0.8rem; font-size: 0.85rem; color: var(--text-soft); }
.slug-field input { border: 0 !important; padding-left: 0.1rem !important; min-width: 0; box-shadow: none !important; }
.slug-field:focus-within { border-color: var(--petrol); box-shadow: 0 0 0 3px rgba(18, 61, 55, 0.12); }

.themes { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 0.6rem; }
.theme-opt { display: grid; gap: 0.3rem; padding: 0.8rem; border: 1px solid var(--line-strong); cursor: pointer; font-size: 0.85rem; }
.theme-opt small { color: var(--text-soft); font-size: 0.75rem; line-height: 1.4; }
.theme-opt.on { border-color: var(--petrol); box-shadow: inset 0 0 0 1px var(--petrol); background: #f3f7f5; }
.theme-swatch { display: flex; gap: 3px; }
.theme-swatch i { width: 22px; height: 22px; border-radius: 50%; border: 1px solid rgba(0, 0, 0, 0.08); }

.img-field { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem; }
.img-thumb { width: 64px; height: 64px; object-fit: cover; border: 1px solid var(--line); }
.img-thumb--contain { object-fit: contain; background: #fff; }
.img-field .btn { cursor: pointer; }
.linkish { background: none; border: 0; padding: 0; color: var(--text-soft); text-decoration: underline; cursor: pointer; font-size: 0.82rem; }

.sec-head { display: flex; justify-content: space-between; align-items: center; gap: 1rem; margin-bottom: 1rem; }
.sec-head h2 { margin: 0 !important; }

.cat { border: 1px solid var(--line); padding: 0.9rem; background: #fcfbf9; }
.cat + .cat { margin-top: 1rem; }
.cat-head { display: flex; gap: 0.5rem; align-items: center; }
.cat-name { flex: 1; min-width: 0; font-family: var(--font-serif); font-size: 1.2rem; padding: 0.45rem 0.6rem; border: 1px solid var(--line-strong); background: #fff; }
.cat-desc { width: 100%; margin-top: 0.5rem; padding: 0.45rem 0.6rem; border: 1px solid var(--line); background: #fff; font-size: 0.85rem; }
.ctrl { display: flex; gap: 0.25rem; flex-shrink: 0; }
.ctrl .icon-btn { width: 32px; height: 32px; background: #fff; }
.icon-btn.danger:hover { border-color: #9b3a2a; color: #9b3a2a; }
.icon-btn:disabled { opacity: 0.35; cursor: default; }

.item { display: grid; grid-template-columns: 56px minmax(0, 1fr) auto; gap: 0.6rem; align-items: start; margin-top: 0.6rem; padding: 0.6rem; background: #fff; border: 1px solid var(--line); }
.item.off { opacity: 0.6; }
.item-img { position: relative; width: 56px; height: 56px; border: 1px dashed var(--line-strong); background: #faf9f6; }
.item-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
.item-img-btn { position: absolute; inset: 0; display: grid; place-items: center; cursor: pointer; font-size: 0.66rem; color: var(--text-soft); text-align: center; }
.item-img-x { position: absolute; top: -8px; right: -8px; width: 20px; height: 20px; border-radius: 50%; border: 0; background: #1d1f1e; color: #fff; font-size: 0.6rem; cursor: pointer; }
.item-fields { display: grid; grid-template-columns: minmax(0, 1fr) 90px 110px; gap: 0.4rem; }
.item-fields input:not([type='checkbox']) { width: 100%; padding: 0.45rem 0.55rem; border: 1px solid var(--line-strong); font-size: 0.88rem; background: #fff; min-width: 0; }
.i-name { font-weight: 600; }
.i-price { display: flex; align-items: stretch; border: 1px solid var(--line-strong); }
.i-price input { border: 0 !important; text-align: right; }
.i-price span { display: flex; align-items: center; padding: 0 0.45rem; font-size: 0.78rem; color: var(--text-soft); background: #f6f4ef; }
.i-desc { grid-column: 1 / 3; font-size: 0.82rem !important; }
.i-avail { font-size: 0.8rem; }
.ctrl--item { flex-direction: column; }
.ctrl--item .icon-btn { width: 28px; height: 26px; font-size: 0.75rem; }
.add-item { margin-top: 0.6rem; width: 100%; padding: 0.6rem; border: 1px dashed var(--line-strong); background: transparent; cursor: pointer; font-size: 0.85rem; color: var(--petrol); }
.add-item:hover { border-color: var(--petrol); background: #f3f7f5; }

.qr-row { display: flex; flex-wrap: wrap; align-items: center; gap: 1.2rem; margin-top: 1rem; }
.qr-img { width: 180px; height: 180px; border: 1px solid var(--line); background: #fff; }
.qr-ph { display: grid; place-items: center; }
.qr-actions { flex-direction: column; align-items: stretch; }
.danger-zone h2 { color: #9b3a2a; }
.danger-zone .btn { margin-top: 0.8rem; }

@media (max-width: 860px) {
  /* admin navigacija je ovdje zalijepljena na vrhu — traka s akcijama ide ispod nje */
  .me-bar { top: var(--adm-bar-h, 92px); }
}
@media (max-width: 1100px) {
  .me-tabs { display: flex; gap: 0.4rem; margin-bottom: 1rem; }
  .me-tabs button { flex: 1; padding: 0.65rem; border: 1px solid var(--line-strong); background: #fff; font: inherit; font-size: 0.85rem; font-weight: 600; cursor: pointer; }
  .me-tabs button.on { background: var(--charcoal); color: var(--ivory); border-color: var(--charcoal); }
  .me-layout { grid-template-columns: 1fr; }
  .me-layout.show-edit .me-preview { display: none; }
  .me-layout.show-preview .me-form { display: none; }
  .me-preview { position: static; }
  .phone-screen { height: 72vh; }
}
@media (max-width: 640px) {
  .item { grid-template-columns: 48px minmax(0, 1fr); }
  .item-img { width: 48px; height: 48px; }
  .ctrl--item { grid-column: 1 / -1; flex-direction: row; justify-content: flex-end; }
  .item-fields { grid-template-columns: 1fr 1fr; }
  .i-name, .i-desc { grid-column: 1 / -1; }
  .item-fields input:not([type='checkbox']) { font-size: 16px; }
  .cat-name { font-size: 1.1rem; }
  .phone { border-width: 6px; border-radius: 24px; }
}
</style>
