<template>
  <footer class="wv-footer on-dark">
    <div class="container">
      <div class="footer-top">
        <div class="footer-brand">
          <WvLogo light />
          <p class="footer-tagline">{{ site.tagline }}</p>
          <p class="footer-desc">
            Kreativni digitalni studio iz Mostara. Fotografija, web stranice, web shopovi i njihovo
            održavanje — za brendove koji žele izgledati jednako dobro kao što rade.
          </p>
          <a :href="site.instagram" target="_blank" rel="noopener" class="footer-social">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
              <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.8" fill="currentColor" stroke="none" />
            </svg>
            Instagram {{ site.instagramHandle }}
          </a>
        </div>

        <nav v-for="g in serviceGroups" :key="g.key" class="footer-col" :aria-label="g.title">
          <h2 class="footer-h"><router-link :to="g.to">{{ g.title }}</router-link></h2>
          <router-link v-for="it in g.items" :key="it.label" :to="it.to">{{ it.label }}</router-link>
        </nav>

        <div class="footer-col">
          <h2 class="footer-h">Kontakt</h2>
          <a :href="`mailto:${site.email}`">{{ site.email }}</a>
          <a :href="site.phoneHref">{{ site.phone }}</a>
          <span>{{ site.city }}, {{ site.country }}</span>
          <span>{{ site.hours }}</span>
          <router-link to="/kontakt" class="link-arrow footer-cta">Zatraži ponudu <span class="arr">→</span></router-link>
        </div>
      </div>

      <nav class="footer-studio" aria-label="Studio">
        <router-link v-for="item in studioNav" :key="item.to" :to="item.to">{{ item.label }}</router-link>
      </nav>

      <nav class="footer-markets" aria-label="Lokacije">
        <span>Radimo za klijente u:</span>
        <router-link v-for="m in marketList" :key="m.key" :to="`/${m.slug}`">{{ m.introHeading }}</router-link>
      </nav>

      <div class="footer-bottom">
        <p>© {{ year }} Web Vizija. Sva prava pridržana.</p>
        <p class="footer-note">Dio fotografija na stranici su privremene ilustracije (Pexels) dok pripremamo vlastiti foto portfolio.</p>
        <router-link to="/politika-privatnosti">Politika privatnosti</router-link>
      </div>
    </div>
  </footer>
</template>

<script setup>
import WvLogo from './WvLogo.vue'
import { site, mainNav } from '../data/site'
import { serviceGroups } from '../data/services'
import { marketList } from '../data/markets'

const year = new Date().getFullYear()
const studioNav = mainNav.filter((n) => n.to !== '/')
</script>

<style scoped>
.wv-footer { background: var(--petrol-deep); padding: clamp(4rem, 8vw, 6.5rem) 0 2rem; font-size: 0.9rem; }
.footer-top { display: grid; grid-template-columns: 1.6fr 1fr 1fr 1fr 1.2fr; gap: 2.5rem; }
.footer-tagline { margin-top: 1.75rem; font-family: var(--font-serif); font-size: 1.6rem; font-style: italic; line-height: 1.2; }
.footer-desc { margin-top: 0.9rem; color: var(--on-dark-soft); max-width: 26rem; line-height: 1.7; }
.footer-social { display: inline-flex; align-items: center; gap: 0.6rem; margin-top: 1.5rem; color: var(--ivory); text-decoration: none; opacity: 0.85; }
.footer-social:hover { opacity: 1; }

.footer-h {
  font-family: var(--font-sans); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.2em; text-transform: uppercase;
  color: var(--muted-green); margin-bottom: 1.1rem;
}
.footer-col { display: flex; flex-direction: column; gap: 0.55rem; align-items: flex-start; }
.footer-col a, .footer-col span { color: var(--on-dark-soft); text-decoration: none; transition: color var(--t-fast); }
.footer-col a:hover { color: var(--ivory); }
.footer-h a { color: inherit !important; }
.footer-studio {
  display: flex; flex-wrap: wrap; gap: 0.5rem 2rem; margin-top: 4rem; padding-top: 2rem; border-top: 1px solid var(--line-dark);
}
.footer-studio a { color: var(--ivory); text-decoration: none; font-family: var(--font-serif); font-size: 1.3rem; }
.footer-studio a:hover { color: var(--muted-green); }
.footer-col .footer-cta { margin-top: 0.75rem; color: var(--ivory); }

.footer-markets {
  display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin-top: 2rem; padding-top: 2rem; border-top: 1px solid var(--line-dark);
  font-size: 0.8rem; color: var(--on-dark-soft);
}
.footer-markets a { color: var(--on-dark-soft); text-decoration: none; }
.footer-markets a:hover { color: var(--ivory); text-decoration: underline; }

.footer-bottom {
  display: flex; flex-wrap: wrap; justify-content: space-between; gap: 0.75rem 2rem;
  margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--line-dark);
  font-size: 0.78rem; color: var(--on-dark-soft);
}
.footer-bottom a { color: var(--on-dark-soft); }
.footer-note { flex: 1 1 320px; }

@media (max-width: 1000px) {
  .footer-top { grid-template-columns: 1fr 1fr 1fr; }
  .footer-brand { grid-column: 1 / -1; }
}
@media (max-width: 760px) {
  /* mjesto za traku s gumbima na dnu ekrana */
  .wv-footer { padding-bottom: calc(5.5rem + env(safe-area-inset-bottom)); }
  .footer-col a { padding: 0.2rem 0; } /* veća površina za dodir */
}
@media (max-width: 560px) {
  .footer-top { grid-template-columns: 1fr; gap: 2.5rem; }
}
</style>
