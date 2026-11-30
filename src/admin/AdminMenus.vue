<template>
  <div>
    <header class="adm-page-head">
      <div>
        <h1>QR cjenici</h1>
        <p>Digitalni cjenici za kafiće i restorane na webvizija.com/meni/…</p>
      </div>
      <div class="adm-actions">
        <button type="button" class="btn btn--primary" @click="openNew">+ Novi cjenik</button>
      </div>
    </header>

    <p v-if="error" class="msg msg--error">{{ error }}</p>

    <div v-if="loading" class="adm-card empty"><div class="spinner" style="margin: 0 auto"></div></div>

    <div v-else-if="!menus.length" class="adm-card empty">
      <h2>Još nema cjenika</h2>
      <p>Kreirajte prvi QR cjenik, dodajte kategorije i artikle te preuzmite QR kod za print.</p>
    </div>

    <div v-else class="m-grid">
      <router-link v-for="m in menus" :key="m.id" :to="`/admin/cjenici/${m.id}`" class="m-card">
        <div class="m-swatch" :style="{ background: themeOf(m.theme).swatch[0] }">
          <span :style="{ color: themeOf(m.theme).swatch[1] }" class="m-swatch-title">{{ m.content?.title || m.name }}</span>
          <span class="pill m-pill" :class="m.is_published ? 'pill--ok' : 'pill--off'">{{ m.is_published ? 'Objavljen' : 'Skriven' }}</span>
        </div>
        <div class="m-body">
          <h2 class="m-title">{{ m.name }}</h2>
          <p class="m-url">webvizija.com/meni/{{ m.slug }}</p>
          <p class="m-meta">{{ themeOf(m.theme).name }} · {{ plural(m.view_count, 'otvaranje', 'otvaranja', 'otvaranja') }}</p>
        </div>
      </router-link>
    </div>

    <!-- Novi cjenik -->
    <div v-if="creating" class="modal-backdrop" @click.self="creating = null">
      <form class="modal" role="dialog" aria-modal="true" aria-labelledby="mn-new" @submit.prevent="create">
        <h2 id="mn-new">Novi QR cjenik</h2>
        <div class="f-grid">
          <div class="f full">
            <label for="mn-name">Naziv kafića / restorana *</label>
            <input id="mn-name" ref="firstInput" v-model.trim="creating.name" required maxlength="120" placeholder="npr. Branch Café" @input="autoSlug" />
          </div>
          <div class="f full">
            <label for="mn-slug">Adresa cjenika *</label>
            <div class="slug-field">
              <span>webvizija.com/meni/</span>
              <input id="mn-slug" v-model="creating.slug" required maxlength="60" pattern="[a-z0-9]+(-[a-z0-9]+)*" @input="slugTouched = true; creating.slug = slugify(creating.slug)" />
            </div>
            <span class="f-hint">Mala slova, brojevi i crtice. Ovo je adresa u QR kodu — kasnije je bolje ne mijenjati.</span>
          </div>
          <div class="f full">
            <span class="lbl">Dizajn</span>
            <div class="themes">
              <label v-for="t in themes" :key="t.key" class="theme-opt" :class="{ on: creating.theme === t.key }">
                <input v-model="creating.theme" type="radio" :value="t.key" class="sr-only" />
                <span class="theme-swatch"><i v-for="col in t.swatch" :key="col" :style="{ background: col }"></i></span>
                <strong>{{ t.name }}</strong>
                <small>{{ t.description }}</small>
              </label>
            </div>
          </div>
        </div>
        <p v-if="formError" class="msg msg--error" style="margin-top: 1rem" role="alert">{{ formError }}</p>
        <div class="modal-foot">
          <div class="right">
            <button type="button" class="btn btn--ghost" @click="creating = null">Odustani</button>
            <button type="submit" class="btn btn--primary" :disabled="busy">{{ busy ? 'Kreiranje…' : 'Kreiraj cjenik' }}</button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { getSupabase, errorMessage } from '../lib/supabase'
import { themes, themeOf } from '../menus/themes'
import { emptyContent, slugify } from '../menus/menuUtils'
import { plural } from './constants'

const router = useRouter()
const menus = ref([])
const loading = ref(true)
const error = ref('')
const creating = ref(null)
const formError = ref('')
const busy = ref(false)
const firstInput = ref(null)
const slugTouched = ref(false)

async function load() {
  loading.value = true; error.value = ''
  try {
    const supabase = await getSupabase()
    const { data, error: e } = await supabase.from('menus')
      .select('id, slug, name, theme, is_published, view_count, content->title, updated_at')
      .order('updated_at', { ascending: false })
    if (e) throw e
    menus.value = data.map((m) => ({ ...m, content: { title: m.title } }))
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
}

async function openNew() {
  formError.value = ''
  slugTouched.value = false
  creating.value = { name: '', slug: '', theme: themes[0].key }
  await nextTick()
  firstInput.value?.focus()
}

function autoSlug() {
  if (!slugTouched.value) creating.value.slug = slugify(creating.value.name)
}

async function create() {
  formError.value = ''
  const c = creating.value
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.slug) || c.slug.length < 2) { formError.value = 'Adresa smije sadržavati samo mala slova, brojeve i crtice (najmanje 2 znaka).'; return }
  busy.value = true
  try {
    const supabase = await getSupabase()
    const { data, error: e } = await supabase.from('menus')
      .insert({ name: c.name, slug: c.slug, theme: c.theme, content: emptyContent(c.name), is_published: false })
      .select('id').single()
    if (e) throw e
    router.push(`/admin/cjenici/${data.id}`)
  } catch (e) {
    formError.value = e?.code === '23505' ? 'Ta adresa je već zauzeta — odaberite drugu.' : errorMessage(e)
  } finally {
    busy.value = false
  }
}

onMounted(load)
</script>

<style scoped>
.m-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(250px, 1fr)); gap: 1.25rem; }
.m-card { display: flex; flex-direction: column; background: #fff; border: 1px solid var(--line); text-decoration: none; color: inherit; overflow: hidden; transition: border-color var(--t-fast), box-shadow var(--t-fast), transform var(--t-fast); }
.m-card:hover { border-color: var(--line-strong); box-shadow: 0 18px 40px -28px rgba(18, 61, 55, 0.5); transform: translateY(-2px); }
.m-swatch { position: relative; aspect-ratio: 16 / 9; display: grid; place-items: center; padding: 1rem; text-align: center; }
.m-swatch-title { font-family: var(--font-serif); font-size: 1.5rem; line-height: 1.1; }
.m-pill { position: absolute; top: 0.7rem; left: 0.7rem; }
.m-body { padding: 1rem 1.1rem 1.15rem; display: grid; gap: 0.25rem; }
.m-title { font-size: 1.3rem !important; margin: 0 !important; }
.m-url { font-family: ui-monospace, Consolas, monospace; font-size: 0.76rem; color: var(--petrol); overflow-wrap: anywhere; }
.m-meta { font-size: 0.78rem; color: var(--text-faint); }

.slug-field { display: flex; align-items: stretch; border: 1px solid var(--line-strong); border-radius: var(--radius); background: #fff; }
.slug-field span { display: flex; align-items: center; padding: 0 0.2rem 0 0.8rem; font-size: 0.85rem; color: var(--text-soft); white-space: nowrap; }
.slug-field input { border: 0 !important; padding-left: 0.1rem !important; min-width: 0; box-shadow: none !important; }
.slug-field:focus-within { border-color: var(--petrol); box-shadow: 0 0 0 3px rgba(18, 61, 55, 0.12); }

.themes { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 0.6rem; }
.theme-opt { display: grid; gap: 0.3rem; padding: 0.8rem; border: 1px solid var(--line-strong); cursor: pointer; font-size: 0.85rem; }
.theme-opt small { color: var(--text-soft); font-size: 0.75rem; line-height: 1.4; }
.theme-opt.on { border-color: var(--petrol); box-shadow: inset 0 0 0 1px var(--petrol); background: #f3f7f5; }
.theme-swatch { display: flex; gap: 3px; }
.theme-swatch i { width: 22px; height: 22px; border-radius: 50%; border: 1px solid rgba(0, 0, 0, 0.08); }
</style>
