<template>
  <div>
    <router-link to="/admin/galerije" class="back small">← Sve galerije</router-link>

    <div v-if="loading" class="adm-card empty"><div class="spinner" style="margin: 0 auto"></div></div>
    <p v-else-if="!gallery" class="msg msg--error">{{ error || 'Galerija nije pronađena.' }}</p>

    <template v-else>
      <header class="adm-page-head">
        <div>
          <h1>{{ gallery.title }}</h1>
          <p>
            <template v-if="gallery.client_name">{{ gallery.client_name }} · </template>
            <template v-if="gallery.shoot_date">{{ fmtDate(gallery.shoot_date) }} · </template>
            {{ plural(photos.length, 'fotografija', 'fotografije', 'fotografija') }} · {{ fmtSize(totalSize) }}
          </p>
        </div>
        <span class="pill" :class="status.cls">{{ status.label }}</span>
      </header>

      <p v-if="error" class="msg msg--error" role="alert">{{ error }}</p>

      <!-- Link za dijeljenje -->
      <section class="adm-card share">
        <h2>Link za klijenta</h2>
        <p class="muted small">Fotografije može vidjeti samo onaj tko ima ovaj link. Link nije javno vidljiv niti se pojavljuje na Googleu.</p>
        <div class="share-row">
          <input class="share-input" :value="shareUrl" readonly aria-label="Link galerije" @focus="$event.target.select()" />
          <button type="button" class="btn btn--primary" @click="copy">{{ copied ? 'Kopirano ✓' : 'Kopiraj link' }}</button>
          <a :href="shareUrl" target="_blank" rel="noopener" class="btn btn--ghost">Otvori kao klijent ↗</a>
        </div>
        <div class="share-actions">
          <a v-if="gallery.client_email" :href="mailLink" class="link-arrow">Pošalji e-mailom <span class="arr">→</span></a>
          <button type="button" class="btn btn--ghost btn--sm" :disabled="busy" @click="toggleActive">
            {{ gallery.is_active ? 'Ugasi link' : 'Ponovno aktiviraj link' }}
          </button>
          <button type="button" class="btn btn--ghost btn--sm" :disabled="busy" @click="rotateToken">Novi link (stari prestaje raditi)</button>
        </div>
        <p class="small muted views">Pregledano {{ plural(gallery.view_count, 'put', 'puta', 'puta') }}<template v-if="gallery.last_viewed_at"> · zadnji put {{ fmtDateTime(gallery.last_viewed_at) }}</template></p>
      </section>

      <!-- Upload -->
      <section class="adm-card">
        <div class="photos-head">
          <h2>Fotografije</h2>
          <button v-if="photos.length" type="button" class="btn btn--ghost btn--sm" :disabled="zip.busy || uploading" @click="downloadAll">
            {{ zip.busy ? `Pripremam ZIP… ${zip.done}/${zip.total}` : `Preuzmi sve — ZIP (${fmtSize(totalSize)})` }}
          </button>
        </div>
        <p v-if="zip.error" class="msg msg--error" role="alert" style="margin-bottom: 1rem">{{ zip.error }}</p>
        <label
          class="drop"
          :class="{ 'is-over': dragOver, 'is-busy': uploading }"
          @dragover.prevent="dragOver = true"
          @dragleave.prevent="dragOver = false"
          @drop.prevent="onDrop"
        >
          <input type="file" multiple :accept="ACCEPTED_TYPES.join(',')" class="sr-only" :disabled="uploading" @change="onPick" />
          <strong>{{ uploading ? `Prijenos… ${done}/${queue.length}` : 'Povucite fotografije ovdje ili kliknite za odabir' }}</strong>
          <span class="small muted">JPG, PNG ili WebP u punoj kvaliteti · do 50 MB po fotografiji · originali se ne mijenjaju</span>
        </label>

        <ul v-if="queue.length" class="queue" role="list">
          <li v-for="q in queue" :key="q.id" :class="`q-${q.state}`">
            <span class="q-name">{{ q.name }}</span>
            <span class="q-size">{{ fmtSize(q.size) }}</span>
            <span class="q-state">{{ { waiting: 'Čeka', working: 'Prijenos…', done: '✓', error: q.error }[q.state] }}</span>
          </li>
        </ul>

        <div v-if="photos.length" class="photos">
          <figure v-for="p in photos" :key="p.id" class="photo" :class="{ 'is-cover': gallery.cover_photo_id === p.id }">
            <img v-if="thumbs[p.id]" :src="thumbs[p.id]" :alt="p.file_name" loading="lazy" />
            <div v-else class="photo-ph"></div>
            <figcaption>
              <span class="photo-name" :title="p.file_name">{{ p.file_name }}</span>
              <span class="photo-meta">{{ p.width }}×{{ p.height }} · {{ fmtSize(p.size_bytes) }}</span>
            </figcaption>
            <div class="photo-actions">
              <button type="button" class="icon-btn" :title="gallery.cover_photo_id === p.id ? 'Naslovna fotografija' : 'Postavi kao naslovnu'" @click="setCover(p)">★</button>
              <button type="button" class="icon-btn" title="Obriši fotografiju" @click="removePhoto(p)">✕</button>
            </div>
          </figure>
        </div>
        <p v-else-if="!queue.length" class="muted small" style="margin-top: 1rem">Još nema fotografija u ovoj galeriji.</p>
      </section>

      <!-- Postavke galerije -->
      <form class="adm-card" @submit.prevent="saveSettings">
        <h2>Postavke galerije</h2>
        <div class="f-grid">
          <div class="f full">
            <label for="gs-title">Naziv *</label>
            <input id="gs-title" v-model.trim="form.title" required maxlength="160" />
          </div>
          <div class="f">
            <label for="gs-client">Klijent</label>
            <input id="gs-client" v-model.trim="form.client_name" />
          </div>
          <div class="f">
            <label for="gs-email">E-mail klijenta</label>
            <input id="gs-email" v-model.trim="form.client_email" type="email" />
          </div>
          <div class="f">
            <label for="gs-date">Datum slikanja</label>
            <input id="gs-date" v-model="form.shoot_date" type="date" />
          </div>
          <div class="f">
            <label for="gs-exp">Link vrijedi do</label>
            <input id="gs-exp" v-model="form.expires" type="date" />
            <span class="f-hint">Prazno = bez isteka.</span>
          </div>
          <div class="f full">
            <label for="gs-msg">Poruka klijentu</label>
            <textarea id="gs-msg" v-model.trim="form.message"></textarea>
          </div>
          <label class="f-check full">
            <input v-model="form.allow_download" type="checkbox" /> Klijent smije preuzeti fotografije u punoj kvaliteti
          </label>
        </div>
        <p v-if="saved" class="msg msg--ok" style="margin-top: 1rem">Postavke su spremljene.</p>
        <div class="modal-foot">
          <button type="button" class="btn btn--danger" :disabled="busy" @click="removeGallery">Obriši galeriju</button>
          <div class="right"><button type="submit" class="btn btn--primary" :disabled="busy">Spremi postavke</button></div>
        </div>
      </form>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getSupabase, errorMessage, randomToken } from '../lib/supabase'
import { fmtDate, fmtDateTime, fmtSize, plural, galleryUrl, ymd } from './constants'
import { processImage, extensionOf, ACCEPTED_TYPES, MAX_FILE_SIZE } from './imageProcessing'
import { downloadZip, safeZipName } from '../utils/zipDownload'

const BUCKET = 'galleries'
const route = useRoute()
const router = useRouter()
const id = route.params.id

const gallery = ref(null)
const photos = ref([])
const thumbs = reactive({})
const loading = ref(true)
const error = ref('')
const busy = ref(false)
const copied = ref(false)
const saved = ref(false)
const dragOver = ref(false)
const uploading = ref(false)
const queue = ref([])
const done = computed(() => queue.value.filter((q) => q.state === 'done' || q.state === 'error').length)
const form = reactive({})

const shareUrl = computed(() => (gallery.value ? galleryUrl(gallery.value.token) : ''))
const totalSize = computed(() => photos.value.reduce((s, p) => s + (p.size_bytes || 0), 0))
const status = computed(() => {
  const g = gallery.value
  if (!g.is_active) return { label: 'Link ugašen', cls: 'pill--off' }
  if (g.expires_at && new Date(g.expires_at) < new Date()) return { label: 'Istekla', cls: 'pill--warn' }
  return { label: 'Aktivna', cls: 'pill--ok' }
})
const mailLink = computed(() => {
  const g = gallery.value
  const body = `Poštovani,\n\nvaše fotografije su spremne. Možete ih pregledati i preuzeti ovdje:\n${shareUrl.value}\n${g.expires_at ? `\nLink vrijedi do ${fmtDate(g.expires_at)}.\n` : ''}\nLijep pozdrav,\nWeb Vizija`
  return `mailto:${g.client_email}?subject=${encodeURIComponent(`Vaše fotografije — ${g.title}`)}&body=${encodeURIComponent(body)}`
})

function fillForm(g) {
  Object.assign(form, {
    title: g.title, client_name: g.client_name ?? '', client_email: g.client_email ?? '',
    shoot_date: g.shoot_date ?? '', expires: g.expires_at ? ymd(new Date(g.expires_at)) : '',
    message: g.message ?? '', allow_download: g.allow_download,
  })
}

async function signThumbs(list) {
  const paths = list.map((p) => p.thumb_path || p.full_path)
  if (!paths.length) return
  const supabase = await getSupabase()
  const { data } = await supabase.storage.from(BUCKET).createSignedUrls(paths, 3600)
  list.forEach((p, i) => { if (data?.[i]?.signedUrl) thumbs[p.id] = data[i].signedUrl })
}

async function load() {
  loading.value = true; error.value = ''
  try {
    const supabase = await getSupabase()
    const [{ data: g, error: e1 }, { data: ps, error: e2 }] = await Promise.all([
      supabase.from('galleries').select('*').eq('id', id).maybeSingle(),
      supabase.from('gallery_photos').select('*').eq('gallery_id', id).order('position').order('created_at'),
    ])
    if (e1) throw e1
    if (e2) throw e2
    gallery.value = g
    photos.value = ps || []
    if (g) fillForm(g)
    await signThumbs(photos.value)
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
}

async function updateGallery(patch) {
  const supabase = await getSupabase()
  const { data, error: e } = await supabase.from('galleries').update(patch).eq('id', id).select('*').single()
  if (e) throw e
  gallery.value = data
}

async function copy() {
  try {
    await navigator.clipboard.writeText(shareUrl.value)
  } catch {
    const el = document.querySelector('.share-input'); el.select(); document.execCommand('copy')
  }
  copied.value = true
  setTimeout(() => (copied.value = false), 2000)
}

async function run(fn) {
  busy.value = true; error.value = ''
  try { await fn() } catch (e) { error.value = errorMessage(e) } finally { busy.value = false }
}

const toggleActive = () => run(() => updateGallery({ is_active: !gallery.value.is_active }))
const rotateToken = () => {
  if (!confirm('Napraviti novi link? Stari link odmah prestaje raditi — klijentu ćete morati poslati novi.')) return
  run(() => updateGallery({ token: randomToken() }))
}
const setCover = (p) => run(() => updateGallery({ cover_photo_id: p.id }))

function saveSettings() {
  saved.value = false
  run(async () => {
    await updateGallery({
      title: form.title,
      client_name: form.client_name || null,
      client_email: form.client_email || null,
      shoot_date: form.shoot_date || null,
      expires_at: form.expires ? new Date(`${form.expires}T23:59:59`).toISOString() : null,
      message: form.message || null,
      allow_download: form.allow_download,
    })
    saved.value = true
  })
}

// ── Preuzimanje svih originala (ZIP) ─────────────────────
const zip = reactive({ busy: false, done: 0, total: 0, error: '' })

async function downloadAll() {
  zip.error = ''; zip.busy = true; zip.done = 0; zip.total = photos.value.length
  try {
    const supabase = await getSupabase()
    const list = photos.value
    const { data, error: e } = await supabase.storage.from(BUCKET).createSignedUrls(list.map((p) => p.full_path), 3600)
    if (e) throw e
    const files = list.map((p, i) => ({ name: p.file_name, url: data?.[i]?.signedUrl })).filter((f) => f.url)
    await downloadZip(files, safeZipName(gallery.value.title), (done, total) => { zip.done = done; zip.total = total })
  } catch (e) {
    zip.error = errorMessage(e)
  } finally {
    zip.busy = false
  }
}

// ── Upload ───────────────────────────────────────────────
function onPick(e) { addFiles([...e.target.files]); e.target.value = '' }
function onDrop(e) { dragOver.value = false; addFiles([...e.dataTransfer.files]) }

async function addFiles(files) {
  if (uploading.value || !files.length) return
  queue.value = files.map((f, i) => {
    let err = ''
    if (!ACCEPTED_TYPES.includes(f.type)) err = 'Format nije podržan (JPG, PNG, WebP)'
    else if (f.size > MAX_FILE_SIZE) err = 'Veće od 50 MB'
    return { id: `${Date.now()}-${i}`, file: f, name: f.name, size: f.size, state: err ? 'error' : 'waiting', error: err }
  })
  uploading.value = true
  const supabase = await getSupabase()
  const startPos = photos.value.reduce((m, p) => Math.max(m, p.position), -1) + 1
  const pending = queue.value.filter((q) => q.state === 'waiting')
  let next = 0

  // 2 paralelna prijenosa — originali su veliki
  async function worker() {
    while (next < pending.length) {
      const idx = next++
      const q = pending[idx]
      q.state = 'working'
      const uid = crypto.randomUUID()
      const base = `${id}`
      const paths = { full: `${base}/full/${uid}.${extensionOf(q.file)}`, preview: `${base}/preview/${uid}.webp`, thumb: `${base}/thumb/${uid}.webp` }
      try {
        const { width, height, preview, thumb } = await processImage(q.file)
        const bucket = supabase.storage.from(BUCKET)
        const opts = (type) => ({ contentType: type, cacheControl: '31536000', upsert: false })
        const r1 = await bucket.upload(paths.full, q.file, opts(q.file.type)); if (r1.error) throw r1.error
        const r2 = await bucket.upload(paths.preview, preview, opts('image/webp')); if (r2.error) throw r2.error
        const r3 = await bucket.upload(paths.thumb, thumb, opts('image/webp')); if (r3.error) throw r3.error
        const { data: row, error: e } = await supabase.from('gallery_photos').insert({
          gallery_id: id, file_name: q.name, full_path: paths.full, preview_path: paths.preview, thumb_path: paths.thumb,
          width, height, size_bytes: q.size, position: startPos + idx,
        }).select('*').single()
        if (e) throw e
        photos.value.push(row)
        thumbs[row.id] = URL.createObjectURL(thumb)
        q.state = 'done'
      } catch (err) {
        // počisti djelomično prenesene datoteke
        await supabase.storage.from(BUCKET).remove(Object.values(paths)).catch(() => {})
        q.state = 'error'
        q.error = errorMessage(err)
      }
    }
  }
  await Promise.all([worker(), worker()])
  uploading.value = false
  photos.value.sort((a, b) => a.position - b.position)
  if (!gallery.value.cover_photo_id && photos.value[0]) await updateGallery({ cover_photo_id: photos.value[0].id }).catch(() => {})
  if (queue.value.every((q) => q.state === 'done')) setTimeout(() => { if (!uploading.value) queue.value = [] }, 2500)
}

async function removePhoto(p) {
  if (!confirm(`Obrisati fotografiju „${p.file_name}”?`)) return
  run(async () => {
    const supabase = await getSupabase()
    const { error: se } = await supabase.storage.from(BUCKET).remove([p.full_path, p.preview_path, p.thumb_path].filter(Boolean))
    if (se) throw se
    const { error: e } = await supabase.from('gallery_photos').delete().eq('id', p.id)
    if (e) throw e
    photos.value = photos.value.filter((x) => x.id !== p.id)
    if (gallery.value.cover_photo_id === p.id) await updateGallery({ cover_photo_id: photos.value[0]?.id ?? null })
  })
}

async function removeGallery() {
  if (!confirm(`Trajno obrisati galeriju „${gallery.value.title}” i svih ${photos.value.length} fotografija? Ovo se ne može poništiti.`)) return
  run(async () => {
    const supabase = await getSupabase()
    const paths = photos.value.flatMap((p) => [p.full_path, p.preview_path, p.thumb_path].filter(Boolean))
    for (let i = 0; i < paths.length; i += 100) {
      const { error: se } = await supabase.storage.from(BUCKET).remove(paths.slice(i, i + 100))
      if (se) throw se
    }
    const { error: e } = await supabase.from('galleries').delete().eq('id', id)
    if (e) throw e
    router.replace('/admin/galerije')
  })
}

onMounted(load)
</script>

<style scoped>
.back { display: inline-block; margin-bottom: 1.2rem; color: var(--text-soft); }
.share-row { display: flex; flex-wrap: wrap; gap: 0.6rem; margin-top: 1rem; }
.share-input { flex: 1 1 320px; min-width: 0; padding: 0.7rem 0.85rem; border: 1px solid var(--line-strong); background: var(--ivory); font-family: ui-monospace, Consolas, monospace; font-size: 0.85rem; }
.share-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 0.6rem 1.2rem; margin-top: 1rem; }
.views { margin-top: 1rem; }

.photos-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 0.6rem 1rem; margin-bottom: 1.2rem; }
.photos-head h2 { margin: 0 !important; }
.drop { display: grid; gap: 0.4rem; justify-items: center; text-align: center; padding: 2.2rem 1rem; border: 2px dashed var(--line-strong); cursor: pointer; transition: border-color var(--t-fast), background var(--t-fast); }
.drop:hover, .drop.is-over { border-color: var(--petrol); background: #f7f5f0; }
.drop.is-busy { cursor: progress; opacity: 0.85; }

.queue { list-style: none; margin-top: 1rem; display: grid; gap: 2px; font-size: 0.82rem; max-height: 240px; overflow-y: auto; }
.queue li { display: grid; grid-template-columns: 1fr auto auto; gap: 1rem; padding: 0.4rem 0.6rem; background: #faf9f6; }
.q-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.q-size { color: var(--text-faint); }
.q-done .q-state { color: #2f6b4f; font-weight: 700; }
.q-error .q-state { color: #9b3a2a; }
.q-working .q-state { color: var(--petrol); }

.photos { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 0.9rem; margin-top: 1.4rem; }
.photo { position: relative; margin: 0; border: 1px solid var(--line); background: #faf9f6; }
.photo.is-cover { outline: 2px solid var(--petrol); outline-offset: -2px; }
.photo img, .photo-ph { width: 100%; aspect-ratio: 1; object-fit: cover; display: block; background: var(--sand-soft); }
.photo figcaption { display: grid; padding: 0.45rem 0.55rem; font-size: 0.72rem; }
.photo-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; }
.photo-meta { color: var(--text-faint); }
.photo-actions { position: absolute; top: 6px; right: 6px; display: flex; gap: 4px; opacity: 0; transition: opacity var(--t-fast); }
.photo:hover .photo-actions, .photo:focus-within .photo-actions { opacity: 1; }
.photo-actions .icon-btn { width: 30px; height: 30px; background: rgba(255, 255, 255, 0.92); font-size: 0.8rem; }
.photo.is-cover .photo-actions .icon-btn:first-child { color: var(--petrol); }
@media (hover: none) { .photo-actions { opacity: 1; } }
</style>
