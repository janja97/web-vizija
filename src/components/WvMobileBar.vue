<template>
  <!-- Mobitel: kontakt uvijek na jedan dodir palcem -->
  <div class="mobile-bar" :class="{ 'is-visible': visible }" :aria-hidden="!visible" :inert="!visible || undefined">
    <a :href="site.phoneHref" class="mb-call" @click="track('call')">
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z" />
      </svg>
      Nazovi
    </a>
    <router-link to="/kontakt" class="mb-quote" @click="track('quote')">Zatraži ponudu <span aria-hidden="true">→</span></router-link>
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../data/site'

const route = useRoute()
const scrolled = ref(false)
const menuOpen = ref(false)
let observer = null

// Skriva se na vrhu stranice (hero već ima gumbe), na kontaktu i dok je otvoren izbornik
const visible = computed(() => scrolled.value && !menuOpen.value && route.path !== '/kontakt')

function onScroll() { scrolled.value = window.scrollY > window.innerHeight * 0.6 }
function track(action) { window.gtag?.('event', 'mobile_bar_click', { action }) }

onMounted(() => {
  requestAnimationFrame(onScroll) // nakon hidratacije, bez prisilnog ponovnog proračuna layouta
  window.addEventListener('scroll', onScroll, { passive: true })
  // prati otvaranje mobilnog izbornika preko atributa aria-expanded na gumbu izbornika
  const toggle = document.querySelector('.nav-toggle')
  if (toggle) {
    observer = new MutationObserver(() => { menuOpen.value = toggle.getAttribute('aria-expanded') === 'true' })
    observer.observe(toggle, { attributes: true, attributeFilter: ['aria-expanded'] })
  }
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  observer?.disconnect()
})
</script>

<style scoped>
.mobile-bar { display: none; }

@media (max-width: 760px) {
  .mobile-bar {
    position: fixed; left: 0; right: 0; bottom: 0; z-index: 90;
    display: grid; grid-template-columns: auto 1fr; gap: 0.5rem;
    padding: 0.6rem 0.75rem calc(0.6rem + env(safe-area-inset-bottom));
    background: rgba(244, 241, 235, 0.97); border-top: 1px solid var(--line);
    box-shadow: 0 -10px 30px -18px rgba(18, 61, 55, 0.45);
    transform: translateY(110%); transition: transform 0.35s var(--ease);
  }
  .mobile-bar.is-visible { transform: none; }
  .mb-call, .mb-quote {
    display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 50px;
    padding: 0 1.1rem; font-size: 0.78rem; font-weight: 600; letter-spacing: 0.12em; text-transform: uppercase;
    text-decoration: none; border-radius: var(--radius);
  }
  .mb-call { border: 1px solid var(--line-strong); color: var(--charcoal); background: var(--white); }
  .mb-quote { background: var(--petrol); color: var(--ivory); }
}
</style>
