<template>
  <div class="adm login-page">
    <div class="login-box">
      <WvLogo />
      <h1 class="h3 login-title">{{ mode === 'login' ? 'Prijava u administraciju' : 'Zaboravljena lozinka' }}</h1>

      <p v-if="!supabaseConfigured" class="msg msg--error">
        Supabase nije podešen. Dodajte <code>VITE_SUPABASE_URL</code> i <code>VITE_SUPABASE_ANON_KEY</code> u <code>.env</code> (lokalno) ili u Netlify postavke.
      </p>

      <form v-if="mode === 'login'" class="login-form" @submit.prevent="login">
        <div class="f">
          <label for="lg-email">E-mail</label>
          <input id="lg-email" v-model.trim="email" type="email" autocomplete="username" required />
        </div>
        <div class="f">
          <label for="lg-pass">Lozinka</label>
          <input id="lg-pass" v-model="password" type="password" autocomplete="current-password" required />
        </div>
        <p v-if="error" class="msg msg--error" role="alert">{{ error }}</p>
        <button type="submit" class="btn btn--primary" :disabled="busy">{{ busy ? 'Prijava…' : 'Prijavi se' }}</button>
        <button type="button" class="link-btn" @click="switchMode('reset')">Zaboravljena lozinka?</button>
      </form>

      <form v-else class="login-form" @submit.prevent="reset">
        <p class="muted small">Upišite e-mail adresu računa. Poslat ćemo vam link za postavljanje nove lozinke.</p>
        <div class="f">
          <label for="rs-email">E-mail</label>
          <input id="rs-email" v-model.trim="email" type="email" autocomplete="username" required />
        </div>
        <p v-if="error" class="msg msg--error" role="alert">{{ error }}</p>
        <p v-if="info" class="msg msg--ok" role="status">{{ info }}</p>
        <button type="submit" class="btn btn--primary" :disabled="busy">{{ busy ? 'Slanje…' : 'Pošalji link' }}</button>
        <button type="button" class="link-btn" @click="switchMode('login')">← Natrag na prijavu</button>
      </form>
    </div>
    <router-link to="/" class="back small">← webvizija.com</router-link>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import WvLogo from '../components/WvLogo.vue'
import { supabaseConfigured, errorMessage } from '../lib/supabase'
import { signIn, sendPasswordReset } from '../composables/useAuth'
import './admin.css'

const route = useRoute()
const router = useRouter()
const mode = ref('login')
const email = ref('')
const password = ref('')
const busy = ref(false)
const error = ref('')
const info = ref('')

function switchMode(m) { mode.value = m; error.value = ''; info.value = '' }

async function login() {
  busy.value = true; error.value = ''
  try {
    await signIn(email.value, password.value)
    const next = typeof route.query.next === 'string' && route.query.next.startsWith('/admin') ? route.query.next : '/admin/kalendar'
    router.replace(next)
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}

async function reset() {
  busy.value = true; error.value = ''; info.value = ''
  try {
    await sendPasswordReset(email.value)
    // Ista poruka bez obzira postoji li račun — ne otkrivamo koji e-mailovi su registrirani
    info.value = 'Ako račun s tom adresom postoji, link za novu lozinku stiže za nekoliko minuta.'
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.login-page { min-height: 100vh; display: grid; place-items: center; align-content: center; gap: 1.5rem; padding: 2rem 1rem; background: var(--ivory); }
.login-box { width: min(420px, 100%); background: #fff; border: 1px solid var(--line); padding: 2.2rem; }
.login-title { margin: 1.8rem 0 1.4rem; }
.login-form { display: grid; gap: 1rem; }
.login-form .btn { width: 100%; }
.link-btn { background: none; border: 0; color: var(--petrol); font-size: 0.85rem; cursor: pointer; text-decoration: underline; justify-self: center; }
.back { color: var(--text-soft); }
code { font-size: 0.8em; }
</style>
