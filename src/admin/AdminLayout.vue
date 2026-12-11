<template>
  <div class="adm adm-shell">
    <aside class="adm-side">
      <WvLogo light />
      <nav class="adm-nav" aria-label="Administracija">
        <router-link v-for="item in nav" :key="item.to" :to="item.to" class="adm-nav-link">
          <span class="ico" aria-hidden="true" v-html="item.icon"></span>{{ item.label }}
        </router-link>
      </nav>
      <div class="adm-side-foot">
        <span class="adm-user" :title="auth.session?.user?.email">{{ auth.session?.user?.email }}</span>
        <button type="button" class="adm-logout" @click="logout">Odjava</button>
        <router-link to="/" class="adm-site">← Javna stranica</router-link>
      </div>
    </aside>
    <main class="adm-main">
      <router-view />
    </main>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import WvLogo from '../components/WvLogo.vue'
import { auth, signOut } from '../composables/useAuth'
import './admin.css'

const router = useRouter()
const svg = (d) => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`
const nav = [
  { to: '/admin/kalendar', label: 'Kalendar', icon: svg('<rect x="3" y="4" width="18" height="17" rx="1"/><path d="M3 9h18M8 2v4M16 2v4"/>') },
  { to: '/admin/galerije', label: 'Galerije', icon: svg('<rect x="3" y="3" width="18" height="18" rx="1"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>') },
  { to: '/admin/cjenici', label: 'Cjenici', icon: svg('<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>') },
  { to: '/admin/cijene', label: 'Cijene', icon: svg('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z"/><circle cx="7.5" cy="7.5" r="1.5"/>') },
  { to: '/admin/logo', label: 'Logo', icon: svg('<path d="M4 5l8 15 8-15"/><path d="M9 5h6"/>') },
  { to: '/admin/postavke', label: 'Postavke', icon: svg('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>') },
]

async function logout() {
  await signOut()
  router.replace('/admin/prijava')
}
</script>

<style scoped>
.adm-shell { display: grid; grid-template-columns: 250px minmax(0, 1fr); min-height: 100vh; background: var(--ivory); }
.adm-side { position: sticky; top: 0; height: 100vh; display: flex; flex-direction: column; gap: 2.5rem; padding: 1.8rem 1.4rem; background: var(--petrol-deep); color: var(--ivory); }
.adm-side :deep(.logo-tag) { letter-spacing: 0.12em; font-size: 0.52rem; }
.adm-nav { display: grid; gap: 0.25rem; }
.adm-nav-link { display: flex; align-items: center; gap: 0.75rem; padding: 0.7rem 0.8rem; color: var(--on-dark-soft); text-decoration: none; font-size: 0.9rem; border-radius: var(--radius); transition: background var(--t-fast), color var(--t-fast); }
.adm-nav-link:hover { color: var(--ivory); background: rgba(244, 241, 235, 0.06); }
.adm-nav-link.router-link-active { color: var(--ivory); background: rgba(244, 241, 235, 0.12); }
.ico { display: inline-grid; }
.adm-side-foot { margin-top: auto; display: grid; gap: 0.6rem; font-size: 0.8rem; }
.adm-user { color: var(--on-dark-soft); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.adm-logout { justify-self: start; background: none; border: 1px solid var(--line-dark); color: var(--ivory); padding: 0.45rem 0.9rem; cursor: pointer; font-size: 0.78rem; }
.adm-logout:hover { border-color: var(--ivory); }
.adm-site { color: var(--muted-green); text-decoration: none; }
.adm-main { padding: clamp(1.25rem, 4vw, 3rem); min-width: 0; }

@media (max-width: 860px) {
  .adm-shell { grid-template-columns: 1fr; grid-template-rows: auto 1fr; align-content: start; }
  .adm-side { position: sticky; top: 0; z-index: 50; height: auto; align-content: center; flex-direction: row; flex-wrap: wrap; align-items: center; gap: 0.75rem 1rem; padding: 0.8rem 1rem; }
  .adm-side :deep(.logo-tag) { display: none; }
  .adm-nav { order: 3; width: 100%; grid-auto-flow: column; grid-auto-columns: 1fr; }
  .adm-nav-link { justify-content: center; padding: 0.55rem; font-size: 0.82rem; }
  .adm-side-foot { margin: 0 0 0 auto; grid-auto-flow: column; align-items: center; }
  .adm-user, .adm-site { display: none; }
}

@media (max-width: 560px) {
  .adm-side { padding: 0.55rem 0.75rem 0.45rem; gap: 0.5rem; }
  .adm-side :deep(.logo-mark) { width: 30px; height: 30px; }
  .adm-side :deep(.logo-name) { font-size: 1.15rem; }
  .adm-nav-link { flex-direction: column; gap: 0.15rem; padding: 0.35rem 0.2rem; font-size: 0.7rem; }
  .adm-logout { padding: 0.35rem 0.7rem; }
  .adm-main { padding: 1rem 0.75rem 5.5rem; } /* dolje mjesto za plutajući gumb */
}
</style>
