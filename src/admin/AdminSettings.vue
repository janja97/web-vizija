<template>
  <div>
    <header class="adm-page-head">
      <div>
        <h1>Postavke</h1>
        <p>Račun, lozinka i zadane postavke galerija.</p>
      </div>
    </header>

    <!-- Lozinka -->
    <form class="adm-card" @submit.prevent="changePassword">
      <h2>Promjena lozinke</h2>
      <p class="muted small" style="margin-bottom: 1.2rem">Prijavljeni ste kao <strong>{{ auth.session?.user?.email }}</strong>.</p>
      <div class="f-grid">
        <div class="f full">
          <label for="pw-cur">Trenutna lozinka</label>
          <input id="pw-cur" v-model="pw.current" type="password" autocomplete="current-password" required />
        </div>
        <div class="f">
          <label for="pw-new">Nova lozinka</label>
          <input id="pw-new" v-model="pw.next" type="password" autocomplete="new-password" minlength="8" required />
          <span class="f-hint">Najmanje 8 znakova — preporuka: 12+ s brojevima i simbolima.</span>
        </div>
        <div class="f">
          <label for="pw-rep">Ponovite novu lozinku</label>
          <input id="pw-rep" v-model="pw.repeat" type="password" autocomplete="new-password" required />
        </div>
      </div>
      <p v-if="pw.error" class="msg msg--error" style="margin-top: 1rem" role="alert">{{ pw.error }}</p>
      <p v-if="pw.ok" class="msg msg--ok" style="margin-top: 1rem" role="status">Lozinka je promijenjena.</p>
      <div class="modal-foot"><div class="right">
        <button type="submit" class="btn btn--primary" :disabled="pw.busy">{{ pw.busy ? 'Spremanje…' : 'Promijeni lozinku' }}</button>
      </div></div>
    </form>

    <!-- Studio i zadane postavke galerija -->
    <form class="adm-card" @submit.prevent="saveSettings">
      <h2>Studio i galerije</h2>
      <p class="muted small" style="margin-bottom: 1.2rem">Kontakt podaci prikazuju se klijentima na stranici galerije.</p>
      <div v-if="st.loading" class="spinner"></div>
      <div v-else class="f-grid">
        <div class="f">
          <label for="st-name">Naziv studija</label>
          <input id="st-name" v-model.trim="st.data.studio_name" required />
        </div>
        <div class="f">
          <label for="st-email">Kontakt e-mail</label>
          <input id="st-email" v-model.trim="st.data.contact_email" type="email" />
        </div>
        <div class="f">
          <label for="st-phone">Kontakt telefon</label>
          <input id="st-phone" v-model.trim="st.data.contact_phone" />
        </div>
        <div class="f">
          <label for="st-exp">Zadano trajanje linka (dana)</label>
          <input id="st-exp" v-model.number="st.data.default_expiry_days" type="number" min="0" max="365" />
          <span class="f-hint">0 = link bez isteka.</span>
        </div>
        <div class="f full">
          <label for="st-msg">Zadana poruka klijentu</label>
          <textarea id="st-msg" v-model.trim="st.data.default_message"></textarea>
        </div>
      </div>
      <p v-if="st.error" class="msg msg--error" style="margin-top: 1rem" role="alert">{{ st.error }}</p>
      <p v-if="st.ok" class="msg msg--ok" style="margin-top: 1rem" role="status">Postavke su spremljene.</p>
      <div class="modal-foot"><div class="right">
        <button type="submit" class="btn btn--primary" :disabled="st.busy || st.loading">Spremi</button>
      </div></div>
    </form>

    <!-- Prostor -->
    <section class="adm-card">
      <h2>Iskorišteni prostor</h2>
      <p class="muted small">Originali + manje verzije za pregled. Besplatni Supabase plan uključuje 1 GB prostora.</p>
      <div class="usage" role="meter" :aria-valuenow="Math.round(usagePct)" aria-valuemin="0" aria-valuemax="100" aria-label="Iskorišteni prostor">
        <div class="usage-bar" :style="{ width: `${Math.min(100, usagePct)}%` }" :class="{ warn: usagePct > 80 }"></div>
      </div>
      <p class="small" style="margin-top: 0.6rem">≈ {{ fmtSize(usageBytes) || '0 KB' }} od 1 GB ({{ usagePct.toFixed(1) }} %)</p>
      <p v-if="usagePct > 80" class="msg msg--info" style="margin-top: 1rem">
        Prostor je pri kraju. Obrišite stare galerije ili prijeđite na Supabase Pro plan (100 GB).
      </p>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted, reactive, ref } from 'vue'
import { getSupabase, errorMessage } from '../lib/supabase'
import { auth, updatePassword } from '../composables/useAuth'
import { fmtSize } from './constants'

const FREE_LIMIT = 1024 ** 3
const PREVIEW_OVERHEAD = 1.12 // procjena za preview + thumb WebP verzije

const pw = reactive({ current: '', next: '', repeat: '', busy: false, error: '', ok: false })
const st = reactive({ data: {}, loading: true, busy: false, error: '', ok: false })
const originalsBytes = ref(0)
const usageBytes = computed(() => Math.round(originalsBytes.value * PREVIEW_OVERHEAD))
const usagePct = computed(() => (usageBytes.value / FREE_LIMIT) * 100)

async function changePassword() {
  pw.error = ''; pw.ok = false
  if (pw.next.length < 8) { pw.error = 'Nova lozinka mora imati barem 8 znakova.'; return }
  if (pw.next !== pw.repeat) { pw.error = 'Nove lozinke se ne podudaraju.'; return }
  if (pw.next === pw.current) { pw.error = 'Nova lozinka mora biti drugačija od trenutne.'; return }
  pw.busy = true
  try {
    await updatePassword(pw.next, pw.current)
    Object.assign(pw, { current: '', next: '', repeat: '', ok: true })
  } catch (e) {
    pw.error = errorMessage(e)
  } finally {
    pw.busy = false
  }
}

async function saveSettings() {
  st.error = ''; st.ok = false; st.busy = true
  try {
    const supabase = await getSupabase()
    const { studio_name, contact_email, contact_phone, default_expiry_days, default_message } = st.data
    const { error } = await supabase.from('settings').update({
      studio_name, contact_email: contact_email || null, contact_phone: contact_phone || null,
      default_expiry_days: Number(default_expiry_days) || 0, default_message: default_message || null,
      updated_at: new Date().toISOString(),
    }).eq('id', 1)
    if (error) throw error
    st.ok = true
  } catch (e) {
    st.error = errorMessage(e)
  } finally {
    st.busy = false
  }
}

onMounted(async () => {
  try {
    const supabase = await getSupabase()
    const [{ data, error }, { data: sizes }] = await Promise.all([
      supabase.from('settings').select('*').eq('id', 1).single(),
      supabase.from('gallery_photos').select('size_bytes'),
    ])
    if (error) throw error
    st.data = data
    originalsBytes.value = (sizes || []).reduce((s, r) => s + (r.size_bytes || 0), 0)
  } catch (e) {
    st.error = errorMessage(e)
  } finally {
    st.loading = false
  }
})
</script>

<style scoped>
.usage { height: 10px; background: var(--sand-soft); margin-top: 1rem; overflow: hidden; }
.usage-bar { height: 100%; background: var(--petrol); transition: width 0.6s var(--ease); }
.usage-bar.warn { background: #b4762a; }
</style>
