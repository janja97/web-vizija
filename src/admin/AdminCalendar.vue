<template>
  <div>
    <header class="adm-page-head">
      <div>
        <h1>Kalendar slikanja</h1>
        <p>Raspored fotografiranja s temom, klijentom i bilješkama.</p>
      </div>
      <div class="adm-actions">
        <button type="button" class="btn btn--primary" @click="openNew(selected)">+ Novo slikanje</button>
      </div>
    </header>

    <p v-if="error" class="msg msg--error">{{ error }}</p>

    <!-- Upozorenje: preklapanja u prikazanom mjesecu -->
    <div v-if="monthConflictDays.length" class="msg msg--warn" role="status">
      ⚠ Preklapanje termina:
      <template v-for="(d, i) in monthConflictDays" :key="d.key">
        <button type="button" class="linkish" @click="selectDay(d.date)">{{ d.date.toLocaleDateString('hr-HR', { day: 'numeric', month: 'long' }) }}</button><span v-if="i < monthConflictDays.length - 1">, </span>
      </template>
    </div>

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
            :class="{ 'is-out': !day.inMonth, 'is-today': day.key === todayKey, 'is-selected': day.key === selectedKey, 'has-conflict': day.conflicts.size }"
            role="gridcell"
            :aria-selected="day.key === selectedKey"
            @click="selectDay(day.date)"
          >
            <div class="cal-day-top">
              <span class="cal-day-num">{{ day.date.getDate() }}</span>
              <span v-if="day.conflicts.size" class="cal-warn" title="Preklapanje termina">⚠</span>
            </div>
            <button
              v-for="s in day.sessions"
              :key="s.id"
              type="button"
              class="cal-ev"
              :class="{ 'is-cancelled': s.status === 'cancelled', 'is-conflict': day.conflicts.has(s.id) }"
              :style="{ '--c': typeOf(s.session_type).color }"
              @click.stop="openEdit(s)"
            >
              <span class="cal-ev-time">{{ hm(new Date(s.starts_at)) }}</span> {{ s.title }}
            </button>
          </div>
        </div>
        <div class="legend">
          <span v-for="t in sessionTypes" :key="t.key"><i :style="{ background: t.color }"></i>{{ t.label }}</span>
        </div>
      </section>

      <div class="side">
        <!-- Dnevni raspored po satima -->
        <section class="adm-card day" aria-labelledby="day-title">
          <div class="day-head">
            <button type="button" class="icon-btn" aria-label="Prethodni dan" @click="moveDay(-1)">←</button>
            <div class="day-title-wrap">
              <h2 id="day-title" class="day-title">{{ selectedKey === todayKey ? 'Danas' : weekdayLong(selected) }}</h2>
              <span class="day-date">{{ selected.toLocaleDateString('hr-HR', { weekday: selectedKey === todayKey ? 'long' : undefined, day: 'numeric', month: 'long', year: 'numeric' }) }}</span>
            </div>
            <button type="button" class="icon-btn" aria-label="Sljedeći dan" @click="moveDay(1)">→</button>
          </div>

          <p class="day-summary">
            {{ plural(dayActive.length, 'slikanje', 'slikanja', 'slikanja') }}<template v-if="dayActive.length"> · {{ hm(new Date(dayActive[0].starts_at)) }}–{{ hm(endOf(dayActive[dayActive.length - 1])) }}</template>
            <button v-if="selectedKey !== todayKey" type="button" class="linkish" @click="goToday">→ danas</button>
          </p>

          <div v-if="dayConflicts.length" class="msg msg--warn day-conflicts" role="alert">
            <strong>⚠ Termini se preklapaju</strong>
            <span v-for="(c, i) in dayConflicts" :key="i">
              „{{ c[0].title }}” ({{ range(c[0]) }}) i „{{ c[1].title }}” ({{ range(c[1]) }})
            </span>
          </div>

          <div class="tl" :style="{ height: `${(hourTo - hourFrom) * HOUR_PX}px` }">
            <button
              v-for="h in hours"
              :key="h"
              type="button"
              class="tl-hour"
              :style="{ top: `${(h - hourFrom) * HOUR_PX}px`, height: `${HOUR_PX}px` }"
              :aria-label="`Dodaj slikanje u ${String(h).padStart(2, '0')}:00`"
              @click="openNew(selected, h)"
            >
              <span class="tl-label">{{ String(h).padStart(2, '0') }}:00</span>
            </button>

            <div v-if="selectedKey === todayKey && nowOffset !== null" class="tl-now" :style="{ top: `${nowOffset}px` }" aria-hidden="true"></div>

            <button
              v-for="b in blocks"
              :key="b.s.id"
              type="button"
              class="tl-ev"
              :class="{ 'is-conflict': b.conflict, 'is-cancelled': b.s.status === 'cancelled' }"
              :style="{ top: `${b.top}px`, height: `${b.height}px`, left: `calc(3.4rem + (100% - 3.6rem) * ${b.col / b.cols})`, width: `calc((100% - 3.6rem) / ${b.cols} - 3px)`, '--c': typeOf(b.s.session_type).color }"
              @click="openEdit(b.s)"
            >
              <span class="tl-ev-time">{{ range(b.s) }}<template v-if="b.conflict"> ⚠</template></span>
              <span class="tl-ev-title">{{ b.s.title }}</span>
              <span v-if="b.height > 48" class="tl-ev-meta">{{ typeOf(b.s.session_type).label }}<template v-if="b.s.theme"> · {{ b.s.theme }}</template><template v-if="b.s.client_name"> · {{ b.s.client_name }}</template></span>
            </button>
          </div>
          <p class="small muted tl-hint">Kliknite prazan sat za novo slikanje.</p>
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
                  <span class="pill" :class="statusOf(s.status).pill">{{ statusOf(s.status).label }}</span>
                </span>
              </button>
            </li>
          </ul>
        </aside>
      </div>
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

          <div v-if="modalConflicts.length" class="msg msg--warn full" role="alert">
            <strong>⚠ U ovom terminu već imate:</strong>
            <span v-for="c in modalConflicts" :key="c.id">„{{ c.title }}” ({{ range(c) }})</span>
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
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import { getSupabase, errorMessage } from '../lib/supabase'
import { sessionTypes, typeOf, statuses, statusOf, weekdays, months, ymd, hm, fmtDateTime, plural } from './constants'

const HOUR_PX = 56
const DEFAULT_DURATION_MIN = 60 // slikanje bez "Do" računa se kao 1 sat

const router = useRouter()
const now = ref(new Date())
const today = new Date()
const todayKey = ymd(today)
const cursor = ref(new Date(today.getFullYear(), today.getMonth(), 1))
const selected = ref(new Date(today.getFullYear(), today.getMonth(), today.getDate()))
const selectedKey = computed(() => ymd(selected.value))
const sessions = ref([])
const upcoming = ref([])
const loading = ref(false)
const error = ref('')
const editing = ref(null)
const modalDaySessions = ref([])
const formError = ref('')
const busy = ref(false)
const firstInput = ref(null)
let clock = null

// ── Vrijeme i preklapanja ─────────────────────────────────
const startOf = (s) => new Date(s.starts_at)
const endOf = (s) => (s.ends_at ? new Date(s.ends_at) : new Date(startOf(s).getTime() + DEFAULT_DURATION_MIN * 60000))
const range = (s) => `${hm(startOf(s))}–${hm(endOf(s))}`
const active = (s) => s.status !== 'cancelled'
const overlaps = (a, b) => startOf(a) < endOf(b) && startOf(b) < endOf(a)
const weekdayLong = (d) => d.toLocaleDateString('hr-HR', { weekday: 'long' }).replace(/^./, (c) => c.toUpperCase())

/** Parovi slikanja koja se preklapaju (otkazana se ne računaju) */
function conflictPairs(list) {
  const act = list.filter(active).sort((a, b) => startOf(a) - startOf(b))
  const pairs = []
  for (let i = 0; i < act.length; i++) {
    for (let j = i + 1; j < act.length && startOf(act[j]) < endOf(act[i]); j++) {
      if (overlaps(act[i], act[j])) pairs.push([act[i], act[j]])
    }
  }
  return pairs
}

// ── Mjesečni prikaz ───────────────────────────────────────
const gridStart = computed(() => {
  const first = cursor.value
  const offset = (first.getDay() + 6) % 7
  return new Date(first.getFullYear(), first.getMonth(), 1 - offset)
})

const sessionsByDay = computed(() => {
  const byDay = {}
  for (const s of sessions.value) (byDay[ymd(startOf(s))] ||= []).push(s)
  return byDay
})

const days = computed(() => Array.from({ length: 42 }, (_, i) => {
  const date = new Date(gridStart.value.getFullYear(), gridStart.value.getMonth(), gridStart.value.getDate() + i)
  const key = ymd(date)
  const list = sessionsByDay.value[key] || []
  const conflicts = new Set(conflictPairs(list).flat().map((s) => s.id))
  return { key, date, inMonth: date.getMonth() === cursor.value.getMonth(), sessions: list, conflicts }
}))

const monthConflictDays = computed(() => days.value.filter((d) => d.inMonth && d.conflicts.size))

// ── Dnevni prikaz po satima ───────────────────────────────
const daySessions = computed(() => (sessionsByDay.value[selectedKey.value] || []).slice().sort((a, b) => startOf(a) - startOf(b)))
const dayActive = computed(() => daySessions.value.filter(active))
const dayConflicts = computed(() => conflictPairs(daySessions.value))

// Raspon sati: 07–21 ili šire ako slikanje počinje ranije / završava kasnije
const hourFrom = computed(() => Math.min(7, ...daySessions.value.map((s) => startOf(s).getHours())))
const hourTo = computed(() => Math.max(21, ...daySessions.value.map((s) => {
  const e = endOf(s)
  return ymd(e) !== selectedKey.value ? 24 : e.getHours() + (e.getMinutes() ? 1 : 0)
})))
const hours = computed(() => Array.from({ length: hourTo.value - hourFrom.value }, (_, i) => hourFrom.value + i))

const minutesInDay = (d) => d.getHours() * 60 + d.getMinutes()

/** Pozicije blokova; preklapajuća slikanja stoje jedno uz drugo */
const blocks = computed(() => {
  const list = daySessions.value
  const conflictIds = new Set(dayConflicts.value.flat().map((s) => s.id))
  const out = []
  let cluster = []
  let clusterEnd = 0
  const flush = () => {
    const colEnds = []
    for (const item of cluster) {
      let col = colEnds.findIndex((end) => end <= item.start)
      if (col === -1) { col = colEnds.length; colEnds.push(0) }
      colEnds[col] = item.end
      item.col = col
    }
    for (const item of cluster) out.push({ ...item, cols: colEnds.length })
    cluster = []
  }
  for (const s of list) {
    const start = minutesInDay(startOf(s))
    const e = endOf(s)
    const end = ymd(e) !== selectedKey.value ? 24 * 60 : Math.max(start + 15, minutesInDay(e))
    if (cluster.length && start >= clusterEnd) flush()
    cluster.push({ s, start, end, conflict: conflictIds.has(s.id) })
    clusterEnd = Math.max(clusterEnd, end)
  }
  if (cluster.length) flush()
  return out.map((b) => ({
    ...b,
    top: ((b.start - hourFrom.value * 60) / 60) * HOUR_PX,
    height: Math.max(26, ((b.end - b.start) / 60) * HOUR_PX - 2),
  }))
})

const nowOffset = computed(() => {
  const m = minutesInDay(now.value)
  if (m < hourFrom.value * 60 || m > hourTo.value * 60) return null
  return ((m - hourFrom.value * 60) / 60) * HOUR_PX
})

// ── Učitavanje ────────────────────────────────────────────
async function fetchRange(from, to) {
  const supabase = await getSupabase()
  const { data, error: e } = await supabase.from('sessions').select('*')
    .gte('starts_at', from.toISOString()).lt('starts_at', to.toISOString()).order('starts_at')
  if (e) throw e
  return data
}

async function loadMonth() {
  loading.value = true; error.value = ''
  try {
    const from = gridStart.value
    sessions.value = await fetchRange(from, new Date(from.getFullYear(), from.getMonth(), from.getDate() + 42))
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

// ── Navigacija ────────────────────────────────────────────
function shift(step) { cursor.value = new Date(cursor.value.getFullYear(), cursor.value.getMonth() + step, 1) }
function selectDay(date) {
  selected.value = new Date(date.getFullYear(), date.getMonth(), date.getDate())
  if (date.getMonth() !== cursor.value.getMonth() || date.getFullYear() !== cursor.value.getFullYear()) {
    cursor.value = new Date(date.getFullYear(), date.getMonth(), 1)
  }
}
function moveDay(step) { const d = selected.value; selectDay(new Date(d.getFullYear(), d.getMonth(), d.getDate() + step)) }
function goToday() { selectDay(today) }

// ── Modal ─────────────────────────────────────────────────
async function openModal(data) {
  formError.value = ''
  editing.value = data
  await nextTick()
  firstInput.value?.focus()
}

function openNew(date, hour = 10) {
  const pad = (n) => String(n).padStart(2, '0')
  openModal({
    title: '', session_type: 'product', theme: '', date: ymd(date), from: `${pad(hour)}:00`, to: `${pad(Math.min(hour + 1, 23))}:00`,
    client_name: '', client_email: '', client_phone: '', location: 'Studio Mostar', price: '', notes: '', status: 'planned',
  })
}

function openEdit(s) {
  const start = startOf(s)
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

// Slikanja na datum iz obrasca (i izvan prikazanog mjeseca) — za upozorenje o preklapanju
watch(() => editing.value?.date, async (date) => {
  modalDaySessions.value = []
  if (!date) return
  const local = sessionsByDay.value[date]
  if (local) { modalDaySessions.value = local; return }
  try {
    const d = new Date(`${date}T00:00`)
    modalDaySessions.value = await fetchRange(d, new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1))
  } catch { /* upozorenje nije kritično */ }
})

const modalConflicts = computed(() => {
  const e = editing.value
  if (!e?.date || !e.from || e.status === 'cancelled') return []
  const start = new Date(`${e.date}T${e.from}`)
  const end = e.to ? new Date(`${e.date}T${e.to}`) : new Date(start.getTime() + DEFAULT_DURATION_MIN * 60000)
  if (Number.isNaN(start.getTime()) || end <= start) return []
  const probe = { starts_at: start.toISOString(), ends_at: end.toISOString() }
  return modalDaySessions.value.filter((s) => s.id !== e.id && active(s) && overlaps(probe, s))
})

function toRow(e) {
  // Lokalno vrijeme (Mostar) → ISO
  const starts = new Date(`${e.date}T${e.from}`)
  const ends = e.to ? new Date(`${e.date}T${e.to}`) : null
  if (ends && ends <= starts) throw new Error('Vrijeme završetka mora biti nakon početka.')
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
  if (modalConflicts.value.length) {
    const list = modalConflicts.value.map((c) => `• ${c.title} (${range(c)})`).join('\n')
    if (!confirm(`Ovaj termin se preklapa s:\n${list}\n\nSvejedno spremiti?`)) return
  }
  busy.value = true
  try {
    const row = toRow(editing.value)
    const supabase = await getSupabase()
    const q = editing.value.id
      ? supabase.from('sessions').update(row).eq('id', editing.value.id)
      : supabase.from('sessions').insert(row)
    const { error: e } = await q
    if (e) throw e
    const savedDate = new Date(`${editing.value.date}T00:00`)
    editing.value = null
    selectDay(savedDate)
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
onMounted(() => {
  reload()
  clock = setInterval(() => { now.value = new Date() }, 60000)
})
onUnmounted(() => clearInterval(clock))
</script>

<style scoped>
.cal-layout { display: grid; grid-template-columns: minmax(0, 1fr) minmax(300px, 380px); gap: 1.5rem; align-items: start; }
.side { display: grid; gap: 1.5rem; min-width: 0; }
.side .adm-card + .adm-card { margin-top: 0; }

.msg--warn { background: #fbf1dc; border-color: #b4762a; color: #5e3f0c; margin-bottom: 1.25rem; display: flex; flex-wrap: wrap; gap: 0.25rem 0.5rem; align-items: baseline; }
.linkish { background: none; border: 0; padding: 0; color: inherit; text-decoration: underline; cursor: pointer; font: inherit; }

/* Mjesec */
.cal-head { display: flex; align-items: center; gap: 0.6rem; margin-bottom: 1.2rem; flex-wrap: wrap; }
.cal-title { margin: 0 0.6rem 0 0.2rem !important; min-width: 8.5em; font-size: 1.5rem; }
.cal-grid { display: grid; grid-template-columns: repeat(7, minmax(0, 1fr)); border-top: 1px solid var(--line); border-left: 1px solid var(--line); }
.cal-wd { padding: 0.5rem; font-size: 0.7rem; font-weight: 600; letter-spacing: 0.1em; text-transform: uppercase; color: var(--text-faint); border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.cal-day { min-height: 100px; padding: 0.35rem; border-right: 1px solid var(--line); border-bottom: 1px solid var(--line); display: flex; flex-direction: column; gap: 3px; min-width: 0; cursor: pointer; transition: background var(--t-fast); }
.cal-day:hover { background: #fbfaf7; }
.cal-day.is-out { background: #faf9f6; }
.cal-day.is-out .cal-day-num { color: var(--text-faint); }
.cal-day.is-selected { background: #eef4f1; box-shadow: inset 0 0 0 2px var(--petrol); }
.cal-day-top { display: flex; justify-content: space-between; align-items: center; }
.cal-day-num { display: inline-grid; place-items: center; width: 26px; height: 26px; border-radius: 50%; font-size: 0.82rem; }
.cal-day.is-today .cal-day-num { background: var(--petrol); color: var(--ivory); }
.cal-warn { color: #b4762a; font-size: 0.85rem; }
.cal-ev {
  display: block; width: 100%; text-align: left; border: 0; cursor: pointer;
  padding: 3px 6px; font-size: 0.72rem; line-height: 1.3; color: #fff; background: var(--c);
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap; border-radius: 2px;
}
.cal-ev.is-cancelled { opacity: 0.45; text-decoration: line-through; }
.cal-ev.is-conflict { box-shadow: inset 0 0 0 2px #f2b544; }
.cal-ev-time { font-weight: 700; }
.legend { display: flex; flex-wrap: wrap; gap: 0.4rem 1rem; margin-top: 1rem; font-size: 0.75rem; color: var(--text-soft); }
.legend i { display: inline-block; width: 10px; height: 10px; margin-right: 0.35rem; border-radius: 2px; vertical-align: -1px; }

/* Dan */
.day-head { display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 0.6rem; }
.day-title-wrap { text-align: center; min-width: 0; }
.day-title { margin: 0 !important; font-size: 1.45rem !important; }
.day-date { display: block; font-size: 0.8rem; color: var(--text-soft); }
.day-summary { margin: 0.9rem 0; font-size: 0.85rem; color: var(--text-soft); display: flex; flex-wrap: wrap; justify-content: center; gap: 0.3rem 0.8rem; }
.day-conflicts { flex-direction: column; gap: 0.25rem; font-size: 0.82rem; margin-bottom: 1rem; }

.tl { position: relative; border-top: 1px solid var(--line); }
.tl-hour {
  position: absolute; left: 0; right: 0; display: block; padding: 0; border: 0; border-bottom: 1px solid var(--line);
  background: transparent; cursor: copy; text-align: left;
}
.tl-hour:hover { background: #f7f5f0; }
.tl-label { position: absolute; top: 4px; left: 0; width: 3rem; font-size: 0.7rem; color: var(--text-faint); font-variant-numeric: tabular-nums; }
.tl-now { position: absolute; left: 3.2rem; right: 0; height: 2px; background: #c0432f; z-index: 3; pointer-events: none; }
.tl-now::before { content: ''; position: absolute; left: -5px; top: -4px; width: 10px; height: 10px; border-radius: 50%; background: #c0432f; }
.tl-ev {
  position: absolute; z-index: 2; display: flex; flex-direction: column; gap: 1px; overflow: hidden;
  padding: 4px 7px; border: 0; border-left: 4px solid var(--c); text-align: left; cursor: pointer;
  background: color-mix(in srgb, var(--c) 14%, white); color: var(--charcoal); font-size: 0.75rem; line-height: 1.25;
  border-radius: 2px; transition: box-shadow var(--t-fast);
}
.tl-ev:hover { box-shadow: 0 4px 14px -6px rgba(0, 0, 0, 0.35); }
.tl-ev.is-conflict { outline: 2px solid #e0a33a; outline-offset: -2px; }
.tl-ev.is-cancelled { opacity: 0.5; text-decoration: line-through; }
.tl-ev-time { font-weight: 700; font-variant-numeric: tabular-nums; }
.tl-ev-title { font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-ev-meta { color: var(--text-soft); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.tl-hint { margin-top: 0.6rem; text-align: center; }

/* Nadolazeća */
.up-list { list-style: none; display: grid; gap: 0.5rem; }
.up-item { width: 100%; display: grid; grid-template-columns: 4px minmax(0, 1fr); gap: 0.75rem; align-items: start; padding: 0.7rem; background: none; border: 1px solid var(--line); text-align: left; cursor: pointer; }
.up-item:hover { border-color: var(--line-strong); background: #fcfbf9; }
.up-bar { align-self: stretch; border-radius: 2px; }
.up-body { display: grid; gap: 0.15rem; min-width: 0; justify-items: start; }
.up-when { font-size: 0.75rem; color: var(--text-soft); }
.up-title { font-weight: 600; font-size: 0.9rem; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; max-width: 100%; }
.up-meta { font-size: 0.78rem; color: var(--text-soft); overflow-wrap: anywhere; }
.up-body .pill { margin-top: 0.3rem; }

.f-grid.inner { grid-template-columns: 1fr 1fr; gap: 0 0.8rem; }
.modal .msg--warn { margin: 0; flex-direction: column; gap: 0.2rem; font-size: 0.85rem; }

@media (max-width: 1200px) { .cal-layout { grid-template-columns: 1fr; } .side { grid-template-columns: 1fr 1fr; align-items: start; } }
@media (max-width: 760px) { .side { grid-template-columns: 1fr; } }
@media (max-width: 640px) {
  .cal-day { min-height: 58px; padding: 0.2rem; }
  .cal-ev { font-size: 0; padding: 0; height: 6px; }
  .cal-ev-time { display: none; }
  .cal-title { min-width: 0; font-size: 1.2rem; }
}
</style>
