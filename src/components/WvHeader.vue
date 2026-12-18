<template>
  <header class="wv-header" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="container header-inner">
      <WvLogo />

      <nav class="nav-desktop" aria-label="Glavna navigacija">
        <router-link
          v-for="item in mainNav.filter((n) => n.to !== '/' && n.to !== '/kontakt')"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ 'is-active': isActive(item.to) }"
        >{{ item.label }}</router-link>
      </nav>

      <router-link to="/kontakt" class="btn btn--primary header-cta">Zatraži ponudu</router-link>

      <button
        class="nav-toggle"
        type="button"
        :aria-expanded="open"
        aria-controls="mobile-nav"
        :aria-label="open ? 'Zatvori izbornik' : 'Otvori izbornik'"
        @click="open = !open"
      >
        <span></span><span></span>
      </button>
    </div>
  </header>

  <!-- Mobilni izbornik je IZVAN <header>: backdrop-filter na zaglavlju bi inače
       ograničio position: fixed na visinu zaglavlja (izbornik bi bio visok 0 px). -->
  <div id="mobile-nav" class="nav-mobile" :class="{ 'is-open': open }" :aria-hidden="!open" :inert="!open || undefined">
      <nav class="container nav-mobile-inner" aria-label="Mobilna navigacija">
        <router-link
          v-for="(item, i) in mainNav"
          :key="item.to"
          :to="item.to"
          class="nav-mobile-link"
          :style="{ transitionDelay: open ? `${80 + i * 40}ms` : '0ms' }"
        >
          <span class="num">{{ String(i + 1).padStart(2, '0') }}</span>{{ item.label }}
        </router-link>
        <div class="nav-mobile-foot">
          <router-link to="/kontakt" class="btn btn--primary">Zatraži ponudu <span class="arr">→</span></router-link>
          <a :href="`mailto:${site.email}`" class="small muted">{{ site.email }}</a>
          <a :href="site.phoneHref" class="small muted">{{ site.phone }}</a>
        </div>
      </nav>
  </div>
</template>

<script setup>
import { ref, watch, onMounted, onUnmounted } from 'vue'
import { useRoute } from 'vue-router'
import WvLogo from './WvLogo.vue'
import { mainNav, site } from '../data/site'

const route = useRoute()
const open = ref(false)
const scrolled = ref(false)

// Održavanje i QR cjenici nisu u izborniku — pripadaju odjeljku "Web"
const underServices = ['/web', '/upravljanje', '/qr-cjenici']
const isActive = (to) => route.path === to || route.path.startsWith(`${to}/`)
  || (to === '/usluge' && underServices.some((p) => route.path === p || route.path.startsWith(`${p}/`)))

function onScroll() { scrolled.value = window.scrollY > 12 }
function onKey(e) { if (e.key === 'Escape') open.value = false }

watch(() => route.fullPath, () => { open.value = false })
watch(open, (v) => { document.documentElement.style.overflow = v ? 'hidden' : '' })

onMounted(() => {
  requestAnimationFrame(onScroll) // nakon hidratacije, bez prisilnog ponovnog proračuna layouta
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.documentElement.style.overflow = ''
})
</script>

<style scoped>
.wv-header {
  position: fixed; inset: 0 0 auto 0; z-index: 100;
  background: rgba(244, 241, 235, 0.88);
  backdrop-filter: saturate(140%) blur(14px);
  -webkit-backdrop-filter: saturate(140%) blur(14px);
  border-bottom: 1px solid transparent;
  transition: border-color var(--t-fast), background var(--t-fast);
}
.wv-header.is-scrolled { border-bottom-color: var(--line); background: rgba(244, 241, 235, 0.96); }
.wv-header.is-open { background: var(--ivory); }

.header-inner { height: var(--header-h); display: flex; align-items: center; gap: 2rem; }
.header-inner > :first-child { margin-right: auto; }

.nav-desktop { display: flex; align-items: center; gap: clamp(1rem, 1.8vw, 1.8rem); }
.nav-link {
  position: relative; font-size: 0.84rem; font-weight: 500; text-decoration: none; color: var(--text-soft);
  padding: 0.4rem 0; transition: color var(--t-fast); white-space: nowrap;
}
.nav-link::after {
  content: ''; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; background: var(--petrol);
  transform: scaleX(0); transform-origin: left; transition: transform var(--t-fast);
}
.nav-link:hover, .nav-link.is-active { color: var(--charcoal); }
.nav-link:hover::after, .nav-link.is-active::after { transform: scaleX(1); }

.header-cta { min-height: 44px; padding: 0 1.3rem; }

.nav-toggle {
  display: none; width: 44px; height: 44px; border: 0; background: none; cursor: pointer;
  position: relative; margin-right: -10px;
}
.nav-toggle span {
  position: absolute; left: 11px; right: 11px; height: 1.5px; background: var(--charcoal);
  transition: transform var(--t-fast), top var(--t-fast);
}
.nav-toggle span:first-child { top: 17px; }
.nav-toggle span:last-child { top: 26px; }
.is-open .nav-toggle span:first-child { top: 21px; transform: rotate(45deg); }
.is-open .nav-toggle span:last-child { top: 21px; transform: rotate(-45deg); }

.nav-mobile {
  position: fixed; top: var(--header-h); left: 0; right: 0; bottom: 0; z-index: 99;
  background: var(--ivory); overflow-y: auto;
  opacity: 0; visibility: hidden; transition: opacity 0.35s var(--ease), visibility 0.35s;
}
.nav-mobile.is-open { opacity: 1; visibility: visible; }
.nav-mobile-inner { display: flex; flex-direction: column; padding-top: 1.5rem; padding-bottom: 2.5rem; min-height: 100%; }
.nav-mobile-link {
  display: flex; align-items: baseline; gap: 1rem;
  font-family: var(--font-serif); font-size: clamp(1.9rem, 7vw, 2.6rem); line-height: 1.15;
  text-decoration: none; color: var(--charcoal); padding: 0.55rem 0; border-bottom: 1px solid var(--line);
  opacity: 0; transform: translateY(12px); transition: opacity 0.5s var(--ease), transform 0.5s var(--ease);
}
.nav-mobile.is-open .nav-mobile-link { opacity: 1; transform: none; }
.nav-mobile-link.router-link-exact-active { color: var(--petrol); font-style: italic; }
.num { font-family: var(--font-sans); font-size: 0.7rem; letter-spacing: 0.15em; color: var(--text-faint); }
.nav-mobile-foot { margin-top: auto; padding-top: 2rem; display: flex; flex-direction: column; gap: 0.75rem; align-items: flex-start; }
.nav-mobile-foot a.small { text-decoration: none; }

@media (max-width: 1180px) {
  .nav-desktop { display: none; }
  .nav-toggle { display: block; }
}
@media (max-width: 560px) {
  .header-cta { display: none; }
}
</style>
