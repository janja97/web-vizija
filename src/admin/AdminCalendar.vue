<template>
  <div>
    <header class="adm-page-head">
      <div>
        <h1>Kalendar slikanja</h1>
        <p>Raspored fotografiranja s temom, klijentom i bilješkama.</p>
      </div>
      <div class="adm-actions">
        <button type="button" class="btn btn--primary" @click="openNew(today)">+ Novo slikanje</button>
      </div>
    </header>

    <p v-if="error" class="msg msg--error">{{ error }}</p>

    <div class="cal-layout">
      <!-- Mjesečni kalendar -->
      <section class="adm-card cal">
        <div class="cal-head">
          <button type="button" class="icon-btn" aria-label="Prethodni mjesec" @click="shift(-1)">←</button>
          <h2 class="cal-title">{{ months[cursor.getMonth()] }} {{ cursor.getFullYear() }}</h2>
          <button type="button" class="icon-btn" aria-label="Sljedeći mjesec" @click="shift(1)">→</button>
          <button type="button" class="btn btn--ghost btn--sm" @click="goToday">Danas</button>
          <div v-if="loading" class="spinner"></div>
        </div>

        <div class="cal-grid" role="grid" :aria-label="`${months[cursor.getMonth()]} ${cursor.getFullYear()}`">
          <div v-for="w in weekdays" :key="w" class="cal-wd" role="columnheader">{{ w }}</div>
          <div
            v-for="day in days"
            :key="day.key"
            class="cal-day"
            :class="{ 'is-out': !day.inMonth, 'is-today': day.key === todayKey, 'is-past': day.key < todayKey }"
            role="gridcell"
          >
            <button type="button" class="cal-day-num" :aria-label="`Dodaj slikanje ${day.date.toLocaleDateString('hr-HR')}`" @click="openNew(day.date)">{{ day.date.getDate() }}</button>
            <button
              v-for="s in day.sessions"
              :key="s.id"
              type="button"
              class="cal-ev"
              :class="{ 'is-cancelled': s.status === 'cancelled' }"
              :style="{ '--c': typeOf(s.session_type).color }"
              @click="openEdit(s)"
            >
              <span class="cal-ev-time">{{ hm(new Date(s.starts_at)) }}</span> {{ s.title }}
            </button>
          </div>
        </div>
        <div class="legend">
          <span v-for="t in sessionTypes" :key="t.key"><i :style="{ background: t.color }"></i>{{ t.label }}</span>
        </div>
      </section>

      <!-- Nadolazeća -->
      <aside class="adm-card upcoming">
        <h2>Nadolazeća slikanja</h2>
        <p v-if="!upcoming.length" class="muted small">Nema zakazanih slikanja.</p>
        <ul class="up-list" role="list">
          <li v-for="s in upcoming" :key="s.id">
            <button type="button" class="up-item" @click="openEdit(s)">
              <span class="up-bar" :style="{ background: typeOf(s.session_type).color }"></span>
              <span class="up-body">
                <span class="up-when">{{ fmtDateTime(s.starts_at) }}</span>
                <span class="up-title">{{ s.title }}</span>
                <span class="up-meta">{{ typeOf(s.session_type).label }}<template v-if="s.theme"> · {{ s.theme }}</template><template v-if="s.client_name"> · {{ s.client_name }}</template></span>
              </span>
              <span class="pill" :class="statusOf(s.status).pill">{{ statusOf(s.status).label }}</span>
            </button>
          </li>
        </ul>
      </aside>
    </div>

    <!-- Modal: novo / uredi -->
    <div v-if="editing" class="modal-backdrop" @click.self="close" @keydown.esc="close">
      <form class="modal" role="dialog" aria-modal="true" aria-labelledby="ses-title" @submit.prevent="save">
        <h2 id="ses-title">{{ editing.id ? 'Uredi slikanje' : 'Novo slikanje' }}</h2>
        <div class="f-grid">
          <div class="f full">
            <label for="s-title">Naziv *</label>
            <input id="s-title" ref="firstInput" v-model.trim="editing.title" required maxlength="160" placeholder="npr. Božićno fotografiranje — obitelj Marić" />
          </div>
          <div class="f">
            <label for="s-type">Vrsta slikanja *</label>
            <select id="s-type" v-model="editing.session_type">
              <option v-for="t in sessionTypes" :key="t.key" :value="t.key">{{ t.label }}</option>
            </select>
          </div>
          <div class="f">
            <label for="s-theme">Tema / opis</label>
            <input id="s-theme" v-model.trim="editing.theme" placeholder="npr. zimska scena, crveno-zlatna" />
          </div>
          <div class="f">
            <label for="s-date">Datum *</label>
            <input id="s-date" v-model="editing.date" type="date" required />
          </div>
          <div class="f-grid inner">
            <div class="f">
              <label for="s-from">Od *</label>
              <input id="s-from" v-model="editing.from" type="time" required />
            </div>
            <div class="f">
              <label for="s-to">Do</label>
              <input id="s-to" v-model="editing.to" type="time" />
            </div>
          </div>
          <div class="f">
            <label for="s-client">Klijent</label>
            <input id="s-client" v-model.trim="editing.client_name" />
          </div>
          <div class="f">
            <label for="s-phone">Telefon</label>
            <input id="s-phone" v-model.trim="editing.client_phone" type="tel" />
          </div>
          <div class="f">
            <label for="s-email">E-mail klijenta</label>
            <input id="s-email" v-model.trim="editing.client_email" type="email" />
          </div>
          <div class="f">
            <label for="s-loc">Lokacija</label>
            <input id="s-loc" v-model.trim="editing.location" placeholder="Studio Mostar" />
          </div>
          <div class="f">
            <label for="s-price">Cijena (€)</label>
            <input id="s-price" v-model="editing.price" type="number" min="0" step="0.01" />
          </div>
          <div class="f">
            <label for="s-status">Status</label>
            <select id="s-status" v-model="editing.status">
              <option v-for="st in statuses" :key="st.key" :value="st.key">{{ st.label }}</option>
            </select>
          </div>
          <div class="f full">
            <label for="s-notes">Bilješke</label>
            <textarea id="s-notes" v-model.trim="editing.notes" placeholder="Rekviziti, broj osoba, posebne želje…"></textarea>
          </div>
        </div>

        <p v-if="formError" class="msg msg--error" style="margin-top: 1rem" role="alert">{{ formError }}</p>

        <div class="modal-foot">
          <div class="adm-actions">
            <button v-if="editing.id" type="button" class="btn btn--danger" :disabled="busy" @click="remove">Obriši</button>
            <button v-if="editing.id" type="button" class="btn btn--ghost" :disabled="busy" @click="createGallery">Kreiraj galeriju</button>
          </div>
          <div class="right">
            <button type="button" class="btn btn--ghost" @click="close">Odustani</button>
            <button type="submit" class="btn btn--primary" :disabled="busy">{{ busy ? 'Spremanje…' : 'Spremi' }}</button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getSupabase, errorMessage } from '../lib/supabase'
import { sessionTypes, typeOf, statuses, statusOf, weekdays, months, ymd, hm, fmtDateTime } from './constants'

const router = useRouter()
const today = new Date()
const todayKey = ymd(today)
const cursor = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const sessions = ref([])
const upcoming = ref([])
const loading = ref(false)
const error = ref('')
const editing = ref(null)
const formError = ref('')
const busy = ref(false)
const firstInput = ref(null)

// 6 tjedana od ponedjeljka prije prvog dana u mjesecu
const gridStart = computed(() => {
  const first = cursor.value
  const offset = (first.getDay() + 6) % 7
  return new Date(first.getFullYear(), first.getMonth(), 1 - offset)
})

const days = computed(() => {
  const byDay = {}
  for (const s of sessions.value) (byDay[ymd(new Date(s.starts_at))] ||= []).push(s)
  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(gridStart.value.getFullYear(), gridStart.value.getMonth(), gridStart.value.getDate() + i)
    const key = ymd(date)
    return { key, date, inMonth: date.getMonth() === cursor.value.getMonth(), sessions: byDay[key] || [] }
  })
})

async function loadMonth() {
  loading.value = true; error.value = ''
  try {
    const supabase = await getSupabase()
    const from = gridStart.value
    const to = new Date(from.getFullYear(), from.getMonth(), from.getDate() + 42)
    const { data, error: e } = await supabase.from('sessions').select('*')
      .gte('starts_at', from.toISOString()).lt('starts_at', to.toISOString()).order('starts_at')
    if (e) throw e
    sessions.value = data
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
}

async function loadUpcoming() {
  try {
    const supabase = await getSupabase()
    const { data, error: e } = await supabase.from('sessions').select('*')
      .gte('starts_at', new Date(today.getFullYear(), today.getMonth(), today.getDate()).toISOString())
      .neq('status', 'cancelled').order('starts_at').limit(8)
    if (e) throw e
    upcoming.value = data
  } catch (e) {
    error.value = errorMessage(e)
  }
}

const reload = () => Promise.all([loadMonth(), loadUpcoming()])

function shift(step) { cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() + step, 1) }
function goToday() { cursor.value = new Date(today.getFullYear(), today.getMonth(), 1) }

async function openModal(data) {
  formError.value = ''
  editing.value = data
  await nextTick()
  firstInput.value?.focus()
}

function openNew(date) {
  openModal({
    title: '', session_type: 'product', theme: '', date: ymd(date), from: '10:00', to: '11:00',
    client_name: '', client_email: '', client_phone: '', location: 'Studio Mostar', price: '', notes: '', status: 'planned',
  })
}

function openEdit(s) {
  const start = new Date(s.starts_at)
  openModal({
    ...s,
    date: ymd(start),
    from: hm(start),
    to: s.ends_at ? hm(new Date(s.ends_at)) : '',
    price: s.price ?? '',
    theme: s.theme ?? '', client_name: s.client_name ?? '', client_email: s.client_email ?? '',
    client_phone: s.client_phone ?? '', location: s.location ?? '', notes: s.notes ?? '',
  })
}

function close() { if (!busy.value) editing.value = null }

function toRow(e) {
  // Lokalno vrijeme (Mostar) → ISO
  const starts = new Date(`${e.date}T${e.from}`)
  const ends = e.to ? new Date(`${e.date}T${e.to}`) : null
  if (ends && ends < starts) throw new Error('Vrijeme završetka mora biti nakon početka.')
  const empty = (v) => (v === '' || v === undefined ? null : v)
  return {
    title: e.title, session_type: e.session_type, theme: empty(e.theme),
    starts_at: starts.toISOString(), ends_at: ends ? ends.toISOString() : null,
    client_name: empty(e.client_name), client_email: empty(e.client_email), client_phone: empty(e.client_phone),
    location: empty(e.location), price: e.price === '' ? null : Number(e.price), notes: empty(e.notes), status: e.status,
  }
}

async function save() {
  formError.value = ''
  busy.value = true
  try {
    const row = toRow(editing.value)
    const supabase = await getSupabase()
    const q = editing.value.id
      ? supabase.from('sessions').update(row).eq('id', editing.value.id)
      : supabase.from('sessions').insert(row)
    const { error: e } = await q
    if (e) throw e
    editing.value = null
    await reload()
  } catch (e) {
    formError.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}

async function remove() {
  if (!confirm('Obrisati ovo slikanje iz kalendara?')) return
  busy.value = true
  try {
    const supabase = await getSupabase()
    const { error: e } = await supabase.from('sessions').delete().eq('id', editing.value.id)
    if (e) throw e
    editing.value = null
    await reload()
  } catch (e) {
    formError.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}

// Gotovo slikanje → nova galerija s popunjenim podacima
function createGallery() {
  const s = editing.value
  editing.value = null
  router.push({ path: '/admin/galerije', query: { izSlikanja: s.id } })
}

watch(cursor, loadMonth)
onMounted(reload)
</script>

<style scoped>
.cal-layout { display: grid; grid-template-columns: minmax(0, 1fr) 320px; gap: 1.5rem; align-items: start; }
.cal-head { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 1.2rem; }
.cal-title { margin: 0 0.6rem 0 0.2rem !important; min-width: 9.5em; font-size: 1.5rem; }
.cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.cal-wd { padding: 0.5rem; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-faint); border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.cal-day { min-height: 104px; padding: 0.35rem; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 3px; min-width: 0; }
.cal-day.is-out { background: #faf9f6; }
.cal-day.is-out .cal-day-num { color: var(--text-faint); }
.cal-day-num { align-self: flex-start; width: 28px; height: 28px; border: 0; border-radius: 50%; background: none; font-size: 0.82rem; cursor: pointer; }
.cal-day-num:hover { background: var(--sand-soft); }
.cal-day.is-today .cal-day-num { background: var(--petrol); color: var(--ivory); }
.cal-ev {
  display: block; width: 100%; text-align: left; border: 0; cursor: pointer;
  padding: 3px 6px; font-size: 0.72rem; line-height: 1.3; color: #fff; background: var(--c);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border-radius: 2px;
}
.cal-ev.is-cancelled { opacity: 0.45; text-decoration: line-through; }
.cal-ev-time { font-weight: 700; }
.legend { display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; margin-top: 1rem; font-size: 0.75rem; color: var(--text-soft); }
.legend i { display: inline-block; width: 10px; height: 10px; margin-right: 0.35rem; border-radius: 2px; vertical-align: -1px; }

.up-list { list-style: none; display: grid; gap: 0.5rem; }
.up-item { width: 100%; display: grid; grid-template-columns: 4px 1fr auto; gap: 0.75rem; align-items: start; padding: 0.7rem; background: none; border: 1px solid var(--line); text-align: left; cursor: pointer; }
.up-item:hover { border-color: var(--line-strong); background: #fcfbf9; }
.up-bar { align-self: stretch; border-radius: 2px; }
.up-body { display: grid; gap: 0.15rem; min-width: 0; }
.up-when { font-size: 0.75rem; color: var(--text-soft); }
.up-title { font-weight: 600; font-size: 0.9rem; }
.up-meta { font-size: 0.78rem; color: var(--text-soft); }

.f-grid.inner { grid-template-columns: 1fr 1fr; gap: 0 0.8rem; }

@media (max-width: 1100px) { .cal-layout { grid-template-columns: 1fr; } }
@media (max-width: 640px) {
  .cal-day { min-height: 64px; padding: 0.2rem; }
  .cal-ev { font-size: 0; padding: 0; height: 6px; }
  .cal-ev-time { display: none; }
  .cal-title { min-width: 0; font-size: 1.2rem; }
}
</style>
