<template>
  <div>
    <header class="adm-page-head">
      <div>
        <h1>Galerije</h1>
        <p>Gotova slikanja — fotografije u punoj kvaliteti, dijeljenje putem privatnog linka.</p>
      </div>
      <div class="adm-actions">
        <button type="button" class="btn btn--primary" @click="openNew()">+ Nova galerija</button>
      </div>
    </header>

    <p v-if="error" class="msg msg--error">{{ error }}</p>

    <div v-if="loading" class="adm-card empty"><div class="spinner" style="margin: 0 auto"></div></div>

    <div v-else-if="!galleries.length" class="adm-card empty">
      <h2>Još nema galerija</h2>
      <p>Kreirajte prvu galeriju, dodajte fotografije i pošaljite link klijentu.</p>
    </div>

    <div v-else class="g-grid">
      <router-link v-for="g in galleries" :key="g.id" :to="`/admin/galerije/${g.id}`" class="g-card">
        <div class="g-cover">
          <img v-if="covers[g.id]" :src="covers[g.id]" :alt="g.title" loading="lazy" />
          <span v-else class="g-cover-empty">{{ g.photo_count ? 'Učitavanje…' : 'Još nema fotografija' }}</span>
          <span class="pill g-pill" :class="statusPill(g).cls">{{ statusPill(g).label }}</span>
        </div>
        <div class="g-body">
          <h2 class="g-title">{{ g.title }}</h2>
          <p class="g-meta">
            <span v-if="g.client_name">{{ g.client_name }}</span>
            <span v-if="g.shoot_date">{{ fmtDate(g.shoot_date) }}</span>
          </p>
          <p class="g-meta g-stats">
            <span>{{ plural(g.photo_count, 'fotografija', 'fotografije', 'fotografija') }}</span>
            <span>{{ plural(g.view_count, 'pregled', 'pregleda', 'pregleda') }}</span>
            <span v-if="g.expires_at">do {{ fmtDate(g.expires_at) }}</span>
          </p>
        </div>
      </router-link>
    </div>

    <!-- Modal: nova galerija -->
    <div v-if="creating" class="modal-backdrop" @click.self="creating = null">
      <form class="modal" role="dialog" aria-modal="true" aria-labelledby="g-new" @submit.prevent="create">
        <h2 id="g-new">Nova galerija</h2>
        <div class="f-grid">
          <div class="f full">
            <label for="g-title">Naziv galerije *</label>
            <input id="g-title" ref="firstInput" v-model.trim="creating.title" required maxlength="160" placeholder="npr. Proizvodi — proljetna kolekcija" />
          </div>
          <div class="f">
            <label for="g-client">Klijent</label>
            <input id="g-client" v-model.trim="creating.client_name" />
          </div>
          <div class="f">
            <label for="g-email">E-mail klijenta</label>
            <input id="g-email" v-model.trim="creating.client_email" type="email" />
          </div>
          <div class="f">
            <label for="g-date">Datum slikanja</label>
            <input id="g-date" v-model="creating.shoot_date" type="date" />
          </div>
          <div class="f">
            <label for="g-exp">Link vrijedi do</label>
            <input id="g-exp" v-model="creating.expires" type="date" />
            <span class="f-hint">Prazno = bez isteka.</span>
          </div>
          <div class="f full">
            <label for="g-msg">Poruka klijentu</label>
            <textarea id="g-msg" v-model.trim="creating.message"></textarea>
          </div>
          <label class="f-check full">
            <input v-model="creating.allow_download" type="checkbox" /> Klijent smije preuzeti fotografije u punoj kvaliteti
          </label>
        </div>
        <p v-if="formError" class="msg msg--error" style="margin-top: 1rem" role="alert">{{ formError }}</p>
        <div class="modal-foot">
          <div class="right">
            <button type="button" class="btn btn--ghost" @click="creating = null">Odustani</button>
            <button type="submit" class="btn btn--primary" :disabled="busy">{{ busy ? 'Kreiranje…' : 'Kreiraj i dodaj fotografije' }}</button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getSupabase, errorMessage, randomToken } from '../lib/supabase'
import { fmtDate, ymd, plural } from './constants'

const route = useRoute()
const router = useRouter()
const galleries = ref([])
const covers = reactive({})
const loading = ref(true)
const error = ref('')
const creating = ref(null)
const formError = ref('')
const busy = ref(false)
const firstInput = ref(null)
let settings = { default_expiry_days: 30, default_message: '' }

function statusPill(g) {
  if (!g.is_active) return { label: 'Link ugašen', cls: 'pill--off' }
  if (g.expires_at && new Date(g.expires_at) < new Date()) return { label: 'Istekla', cls: 'pill--warn' }
  return { label: 'Aktivna', cls: 'pill--ok' }
}

async function load() {
  loading.value = true; error.value = ''
  try {
    const supabase = await getSupabase()
    const [{ data, error: e }, { data: s }] = await Promise.all([
      supabase.from('galleries').select('id, title, client_name, shoot_date, is_active, expires_at, view_count, created_at, cover_photo_id, gallery_photos(count)')
        .order('created_at', { ascending: false }),
      supabase.from('settings').select('default_expiry_days, default_message').eq('id', 1).maybeSingle(),
    ])
    if (e) throw e
    if (s) settings = s
    galleries.value = data.map((g) => ({ ...g, photo_count: g.gallery_photos?.[0]?.count ?? 0 }))
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
  loadCovers()
}

// Naslovna fotografija svake galerije: označena zvjezdicom ili prva po redu
async function loadCovers() {
  const withPhotos = galleries.value.filter((g) => g.photo_count)
  if (!withPhotos.length) return
  try {
    const supabase = await getSupabase()
    const { data: photos, error: e } = await supabase.from('gallery_photos')
      .select('id, gallery_id, thumb_path, full_path')
      .in('gallery_id', withPhotos.map((g) => g.id))
      .order('position').order('created_at')
    if (e) throw e
    const pick = {}
    for (const g of withPhotos) {
      const own = photos.filter((p) => p.gallery_id === g.id)
      const p = own.find((x) => x.id === g.cover_photo_id) || own[0]
      if (p) pick[g.id] = p.thumb_path || p.full_path
    }
    const ids = Object.keys(pick)
    const { data: signed } = await supabase.storage.from('galleries').createSignedUrls(ids.map((id) => pick[id]), 3600)
    ids.forEach((id, i) => { if (signed?.[i]?.signedUrl) covers[id] = signed[i].signedUrl })
  } catch { /* naslovne slike nisu kritične */ }
}

async function openNew(fromSession = null) {
  formError.value = ''
  const exp = settings.default_expiry_days
    ? ymd(new Date(Date.now() + settings.default_expiry_days * 86400000)) : ''
  creating.value = {
    title: fromSession?.title ?? '',
    client_name: fromSession?.client_name ?? '',
    client_email: fromSession?.client_email ?? '',
    shoot_date: fromSession ? ymd(new Date(fromSession.starts_at)) : ymd(new Date()),
    session_id: fromSession?.id ?? null,
    expires: exp,
    message: settings.default_message ?? '',
    allow_download: true,
  }
  await nextTick()
  firstInput.value?.focus()
}

async function create() {
  formError.value = ''
  busy.value = true
  try {
    const c = creating.value
    const supabase = await getSupabase()
    const { data, error: e } = await supabase.from('galleries').insert({
      title: c.title,
      client_name: c.client_name || null,
      client_email: c.client_email || null,
      shoot_date: c.shoot_date || null,
      session_id: c.session_id,
      message: c.message || null,
      // kraj odabranog dana po lokalnom vremenu
      expires_at: c.expires ? new Date(`${c.expires}T23:59:59`).toISOString() : null,
      allow_download: c.allow_download,
      token: randomToken(),
    }).select('id').single()
    if (e) throw e
    router.push(`/admin/galerije/${data.id}`)
  } catch (e) {
    formError.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}

onMounted(async () => {
  await load()
  // Dolazak iz kalendara: /admin/galerije?izSlikanja=<id>
  const sid = route.query.izSlikanja
  if (typeof sid === 'string') {
    const supabase = await getSupabase()
    const { data } = await supabase.from('sessions').select('*').eq('id', sid).maybeSingle()
    router.replace({ query: {} })
    if (data) openNew(data)
  }
})
</script>

<style scoped>
.g-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.25rem; }
.g-card {
  display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line);
  text-decoration: none; color: inherit; overflow: hidden;
  transition: border-color var(--t-fast), box-shadow var(--t-fast), transform var(--t-fast);
}
.g-card:hover { border-color: var(--line-strong); box-shadow: 0 18px 40px -28px rgba(18, 61, 55, 0.5); transform: translateY(-2px); }
.g-cover { position: relative; aspect-ratio: 4 / 3; background: var(--sand-soft); overflow: hidden; }
.g-cover img { width: 100%; height: 100%; object-fit: cover; display: block; transition: transform 0.8s var(--ease); }
.g-card:hover .g-cover img { transform: scale(1.04); }
.g-cover-empty { position: absolute; inset: 0; display: grid; place-items: center; font-size: 0.82rem; color: var(--text-faint); }
.g-pill { position: absolute; top: 0.7rem; left: 0.7rem; box-shadow: 0 2px 8px rgba(0, 0, 0, 0.12); }
.g-body { padding: 1rem 1.1rem 1.15rem; display: grid; gap: 0.3rem; }
.g-title { font-size: 1.3rem !important; margin: 0 !important; line-height: 1.2; }
.g-meta { display: flex; flex-wrap: wrap; gap: 0.2rem 0.9rem; font-size: 0.82rem; color: var(--text-soft); }
.g-meta:empty { display: none; }
.g-stats { font-size: 0.76rem; color: var(--text-faint); }
</style>
