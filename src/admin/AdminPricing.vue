<template>
  <div>
    <header class="adm-page-head">
      <div>
        <h1>Cijene</h1>
        <p>Interni cjenik za sastavljanje ponuda i javni paketi koji se prikazuju na stranici.</p>
      </div>
      <div class="tabs-adm" role="tablist" aria-label="Prikaz">
        <button type="button" role="tab" :aria-selected="tab === 'internal'" :class="{ on: tab === 'internal' }" @click="tab = 'internal'">Interni cjenik</button>
        <button type="button" role="tab" :aria-selected="tab === 'public'" :class="{ on: tab === 'public' }" @click="tab = 'public'">Javni paketi</button>
      </div>
    </header>

    <!-- ── INTERNI (iz Supabase, vidi samo admin) ── -->
    <template v-if="tab === 'internal'">
      <div v-if="loading" class="spinner"></div>
      <div v-else-if="error" class="adm-card">
        <p class="msg msg--error" role="alert">{{ error }}</p>
      </div>
      <div v-else-if="!internal" class="adm-card">
        <h2>Interni cjenik još nije učitan</h2>
        <ol class="steps">
          <li>U terminalu pokrenite <code>npm run cjenik</code> (čita <code>interno/CJENIK-INTERNI.md</code>).</li>
          <li>Otvorite <code>interno/cjenik-interni.sql</code>, kopirajte cijeli sadržaj u Supabase → SQL Editor → Run.</li>
          <li>Osvježite ovu stranicu.</li>
        </ol>
      </div>
      <template v-else>
        <p class="muted small updated">Ažurirano: {{ internal.updated }} · Samo za internu upotrebu — ne slati klijentima.</p>
        <nav class="toc" aria-label="Sekcije">
          <a v-for="(s, i) in internal.sections" :key="i" :href="`#sek-${i}`">{{ s.title }}</a>
        </nav>
        <section v-for="(s, i) in internal.sections" :id="`sek-${i}`" :key="i" class="adm-card sec">
          <h2>{{ s.title }}</h2>
          <template v-for="(b, j) in s.blocks" :key="j">
            <h3 v-if="b.type === 'sub'" class="sub"><RichText :text="b.text" /></h3>
            <p v-else-if="b.type === 'p'" class="para"><RichText :text="b.text" /></p>
            <p v-else-if="b.type === 'quote'" class="quote"><RichText :text="b.text" /></p>
            <component :is="b.type === 'list' && b.ordered ? 'ol' : 'ul'" v-else-if="b.type === 'list'" class="list">
              <li v-for="(it, k) in b.items" :key="k"><RichText :text="it" /></li>
            </component>
            <div v-else-if="b.type === 'table'" class="tbl-wrap">
              <table class="tbl">
                <thead><tr><th v-for="(h, k) in b.head" :key="k">{{ h }}</th></tr></thead>
                <tbody>
                  <tr v-for="(r, k) in b.rows" :key="k" :class="{ star: r[0].includes('★') }">
                    <td v-for="(c, m) in r" :key="m"><span :class="chip(c)"><RichText :text="c" /></span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </template>
        </section>
      </template>
    </template>

    <!-- ── JAVNI (src/data/paketi.json) ── -->
    <template v-else>
      <p class="muted small updated">Izvor: <code>src/data/paketi.json</code> — ovo je točno ono što posjetitelji vide na stranici. KM po tečaju 1,95583.</p>
      <section v-for="(g, key) in pricing" :key="key" class="adm-card sec">
        <h2>{{ g.title }}</h2>
        <div class="tbl-wrap">
          <table class="tbl">
            <thead><tr><th>Paket</th><th>Cijena</th><th>KM</th><th>Što dobivaju</th></tr></thead>
            <tbody>
              <tr v-for="p in g.plans" :key="p.id" :class="{ star: p.recommended }">
                <td><strong>{{ p.name }}</strong><span v-if="p.recommended" class="chip chip--ok">Najčešće biran</span></td>
                <td class="nowrap">{{ priceLabel(p) }}</td>
                <td class="nowrap">{{ p.price != null ? `${toBam(p.price)} KM` : '—' }}<template v-if="p.monthly"> + {{ toBam(p.monthly) }} KM/mj.</template></td>
                <td class="small">{{ p.features.join(' · ') }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ul v-if="g.extras?.length" class="list small">
          <li v-for="x in g.extras" :key="x.name">{{ x.name }} — <strong>{{ x.price }}</strong></li>
        </ul>
      </section>
    </template>
  </div>
</template>

<script setup>
import { h, onMounted, ref } from 'vue'
import { getSupabase, errorMessage } from '../lib/supabase'
import { pricing } from '../data/pricing'
import { formatNumber, toBam } from '../utils/image'

const tab = ref('internal')
const loading = ref(true)
const error = ref('')
const internal = ref(null)

// **podebljano** → <strong>, bez v-html
const RichText = (props) => String(props.text).split(/(\*\*[^*]+\*\*)/g).filter(Boolean)
  .map((part) => (part.startsWith('**') ? h('strong', part.slice(2, -2)) : part))
RichText.props = ['text']

function chip(c) {
  const s = c.trim().toLowerCase()
  if (s === 'javno') return 'chip chip--ok'
  if (s === 'interno' || s === 'po ponudi') return 'chip chip--warn'
  if (s.startsWith('„od') || s.startsWith('"od') || s.startsWith('„po')) return 'chip chip--mid'
  return ''
}

function priceLabel(p) {
  if (p.price == null) return 'Po ponudi'
  let s = `${p.from ? 'od ' : ''}${formatNumber(p.price)} €`
  if (p.period === 'month') s += '/mj.'
  if (p.monthly) s += ` + ${formatNumber(p.monthly)} €/mj.`
  return s
}

onMounted(async () => {
  try {
    const supabase = await getSupabase()
    const { data, error: e } = await supabase.from('internal_pricing').select('content').eq('id', 'main').maybeSingle()
    if (e) {
      // Tablica još ne postoji → prikaži upute umjesto greške
      if (e.code === '42P01' || /does not exist|schema cache/i.test(e.message)) internal.value = null
      else throw e
    } else internal.value = data?.content || null
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    loading.value = false
  }
})
</script>

<style scoped>
.tabs-adm { display: inline-flex; border: 1px solid var(--line); background: var(--white); }
.tabs-adm button { padding: 0.6rem 1rem; border: 0; background: none; font: inherit; font-size: 0.85rem; font-weight: 600; cursor: pointer; color: var(--text-soft); }
.tabs-adm button.on { background: var(--petrol); color: var(--ivory); }

.updated { margin-bottom: 1rem; }
.toc { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-bottom: 1.5rem; }
.toc a { padding: 0.35rem 0.75rem; border: 1px solid var(--line); background: var(--white); font-size: 0.8rem; text-decoration: none; color: var(--text); }
.toc a:hover { border-color: var(--petrol); }

.sec { scroll-margin-top: 1rem; }
.sub { font-size: 1.05rem; margin: 1.6rem 0 0.6rem; font-family: inherit; font-weight: 700; }
.para { margin: 0.8rem 0; font-size: 0.9rem; line-height: 1.6; }
.quote { padding: 0.8rem 1rem; border-left: 3px solid var(--adm-danger); background: #fbf3f1; font-size: 0.88rem; }
.list { margin: 0.6rem 0 0.6rem 1.2rem; display: grid; gap: 0.35rem; font-size: 0.9rem; }
.steps { margin-left: 1.2rem; display: grid; gap: 0.6rem; }

.tbl-wrap { overflow-x: auto; margin: 0.6rem 0; -webkit-overflow-scrolling: touch; }
.tbl { width: 100%; border-collapse: collapse; font-size: 0.86rem; }
.tbl th { text-align: left; font-size: 0.7rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--text-soft); padding: 0.55rem 0.7rem; border-bottom: 2px solid var(--line); white-space: nowrap; }
.tbl td { padding: 0.6rem 0.7rem; border-bottom: 1px solid var(--line); vertical-align: top; }
.tbl tr.star td { background: rgba(169, 199, 189, 0.18); }
.nowrap { white-space: nowrap; }
.small { font-size: 0.82rem; }

.chip { display: inline-block; padding: 0.1rem 0.45rem; font-size: 0.72rem; font-weight: 700; white-space: nowrap; }
td .chip:not(:first-child) { margin-left: 0.5rem; }
.chip--ok { background: #e2efe8; color: var(--adm-ok); }
.chip--warn { background: #f6e4df; color: var(--adm-danger); }
.chip--mid { background: #fbf0d9; color: #7a5410; }

code { font-size: 0.85em; background: #efebe3; padding: 0.05rem 0.3rem; }
</style>
