<template>
  <div class="adm login-page">
    <div class="login-box">
      <WvLogo />
      <h1 class="h3 login-title">Nova lozinka</h1>

      <div v-if="state === 'checking'" class="center"><div class="spinner"></div></div>

      <p v-else-if="state === 'invalid'" class="msg msg--error">
        Link je istekao ili je već iskorišten. Zatražite novi na stranici za
        <router-link to="/admin/prijava">prijavu</router-link>.
      </p>

      <p v-else-if="state === 'done'" class="msg msg--ok">
        Lozinka je promijenjena. <router-link to="/admin/kalendar">Nastavi u administraciju →</router-link>
      </p>

      <form v-else class="login-form" @submit.prevent="save">
        <div class="f">
          <label for="np-1">Nova lozinka</label>
          <input id="np-1" v-model="pass1" type="password" autocomplete="new-password" minlength="8" required />
          <span class="f-hint">Najmanje 8 znakova.</span>
        </div>
        <div class="f">
          <label for="np-2">Ponovite lozinku</label>
          <input id="np-2" v-model="pass2" type="password" autocomplete="new-password" required />
        </div>
        <p v-if="error" class="msg msg--error" role="alert">{{ error }}</p>
        <button type="submit" class="btn btn--primary" :disabled="busy">{{ busy ? 'Spremanje…' : 'Spremi lozinku' }}</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import WvLogo from '../components/WvLogo.vue'
import { errorMessage } from '../lib/supabase'
import { auth, initAuth, updatePassword } from '../composables/useAuth'
import './admin.css'

const state = ref('checking') // checking | form | invalid | done
const pass1 = ref('')
const pass2 = ref('')
const busy = ref(false)
const error = ref('')

onMounted(async () => {
  try {
    // Supabase iz ?code= u linku automatski uspostavlja privremenu sesiju za oporavak
    await initAuth()
    await new Promise((r) => setTimeout(r, 300))
    state.value = auth.session ? 'form' : 'invalid'
  } catch {
    state.value = 'invalid'
  }
})

async function save() {
  error.value = ''
  if (pass1.value.length < 8) { error.value = 'Lozinka mora imati barem 8 znakova.'; return }
  if (pass1.value !== pass2.value) { error.value = 'Lozinke se ne podudaraju.'; return }
  busy.value = true
  try {
    await updatePassword(pass1.value)
    state.value = 'done'
  } catch (e) {
    error.value = errorMessage(e)
  } finally {
    busy.value = false
  }
}
</script>

<style scoped>
.login-page { min-height: 100vh; display: grid; place-items: center; padding: 2rem 1rem; background: var(--ivory); }
.login-box { width: min(420px, 100%); background: #fff; border: 1px solid var(--line); padding: 2.2rem; }
.login-title { margin: 1.8rem 0 1.4rem; }
.login-form { display: grid; gap: 1rem; }
.login-form .btn { width: 100%; }
.center { display: grid; place-items: center; padding: 1rem; }
.msg a { color: inherit; font-weight: 600; }
</style>
