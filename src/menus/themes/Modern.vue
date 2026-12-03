<template>
  <div class="m-modern" :class="{ 'is-preview': preview }">
    <header class="hero" :class="{ 'has-cover': c.cover }">
      <img v-if="c.cover" class="hero-cover" :src="publicImageUrl(c.cover)" alt="" />
      <div class="hero-inner">
        <img v-if="c.logo" class="logo" :src="publicImageUrl(c.logo)" :alt="c.title || menu.name" />
        <component :is="preview ? 'p' : 'h1'" class="title">{{ c.title || menu.name }}</component>
        <p v-if="c.subtitle" class="subtitle">{{ c.subtitle }}</p>
      </div>
    </header>

    <nav v-if="cats.length > 1" class="cat-nav" aria-label="Kategorije">
      <button v-for="(cat, i) in cats" :key="cat.id" type="button" class="cat-tab" @click="jump(cat.id)">
        <span>{{ String(i + 1).padStart(2, '0') }}</span>{{ cat.name }}
      </button>
    </nav>

    <main class="body">
      <section v-for="(cat, i) in cats" :id="`cat-${cat.id}`" :key="cat.id" class="cat">
        <div class="cat-head">
          <span class="cat-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <div>
            <h2 class="cat-title">{{ cat.name }}</h2>
            <p v-if="cat.description" class="cat-desc">{{ cat.description }}</p>
          </div>
        </div>
        <ul class="items" role="list">
          <li v-for="it in cat.items" :key="it.id" class="item" :class="{ 'is-off': !it.available, 'has-img': it.image }">
            <img v-if="it.image" class="item-img" :src="publicImageUrl(it.image)" :alt="it.name" loading="lazy" />
            <div class="item-main">
              <div class="item-name">{{ it.name }}<span v-if="it.size" class="item-size">{{ it.size }}</span></div>
              <p v-if="it.description" class="item-desc">{{ it.description }}</p>
            </div>
            <div class="item-price">{{ it.available ? formatPrice(it.price, c.currency) : 'Rasprodano' }}</div>
          </li>
        </ul>
      </section>
      <p v-if="c.note" class="note">{{ c.note }}</p>
    </main>

    <footer class="info">
      <div v-if="info.wifi_name" class="wifi">
        <span>Wi-Fi</span><strong>{{ info.wifi_name }}</strong>
        <template v-if="info.wifi_password"><span>Lozinka</span><strong>{{ info.wifi_password }}</strong></template>
      </div>
      <div class="info-grid">
        <p v-if="info.hours"><span>Radno vrijeme</span>{{ info.hours }}</p>
        <p v-if="info.address"><span>Adresa</span>{{ info.address }}</p>
        <p v-if="info.phone"><span>Telefon</span><a :href="`tel:${info.phone.replace(/\s/g, '')}`">{{ info.phone }}</a></p>
        <p v-if="info.instagram"><span>Instagram</span><a :href="instagramUrl" target="_blank" rel="noopener">{{ instagramHandle }}</a></p>
      </div>
      <a class="credit" href="https://webvizija.com/" target="_blank" rel="noopener">QR cjenik · Web Vizija</a>
    </footer>
  </div>
</template>

<script setup>
import { useMenuTheme } from './useMenuTheme'
import { useThemeFont } from './useThemeFont'
import { publicImageUrl, formatPrice } from '../menuUtils'

const props = defineProps({ menu: { type: Object, required: true }, preview: { type: Boolean, default: false } })
useThemeFont('Space+Grotesk:wght@400;500;700')
const { c, cats, info, instagramUrl, instagramHandle, jump } = useMenuTheme(props)
</script>

<style scoped>
.m-modern {
  container: menu / inline-size;
  --bg: #EDE8E1; --card: #F7F4EF; --ink: #1E1C1A; --soft: #6E6861; --accent: #C0532B; --line: rgba(30, 28, 26, 0.14);
  min-height: 100vh; min-height: 100dvh; background: var(--bg); color: var(--ink);
  font-family: 'Space Grotesk', 'Manrope', system-ui, sans-serif;
}
.is-preview { min-height: 100%; }
.m-modern h1, .m-modern h2, .m-modern h3 { font-family: inherit; font-weight: 700; font-synthesis: weight; }

.hero { position: relative; padding: 2.6rem 1.25rem 1.8rem; }
.hero.has-cover { min-height: 340px; display: flex; align-items: flex-end; padding: 1.5rem 1.25rem; color: #fff; }
.hero-cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero.has-cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 30%, rgba(0, 0, 0, 0.72)); }
.hero-inner { position: relative; z-index: 1; display: grid; gap: 0.35rem; }
.logo { width: 64px; height: 64px; object-fit: contain; margin-bottom: 0.5rem; }
.title { font-size: clamp(2.4rem, 12vw, 3.6rem); font-weight: 700; line-height: 0.95; letter-spacing: -0.03em; }
.subtitle { font-size: 0.95rem; font-weight: 500; opacity: 0.85; }
.hero:not(.has-cover) .title { color: var(--ink); }
.hero:not(.has-cover) .subtitle { color: var(--accent); }

.cat-nav { position: sticky; top: 0; z-index: 5; display: flex; overflow-x: auto; scrollbar-width: none; background: var(--ink); }
.cat-nav::-webkit-scrollbar { display: none; }
.cat-tab { flex-shrink: 0; display: flex; align-items: baseline; gap: 0.4rem; padding: 0.9rem 1rem; border: 0; background: none; color: #fff; font: inherit; font-size: 0.85rem; font-weight: 500; cursor: pointer; border-right: 1px solid rgba(255, 255, 255, 0.12); }
.cat-tab span { font-size: 0.68rem; color: var(--accent); font-weight: 700; }
.cat-tab:active { background: var(--accent); }
.cat-tab:active span { color: #fff; }

.body { max-width: 680px; margin: 0 auto; padding: 0.5rem 1.25rem 1rem; }
.cat { padding-top: 2.2rem; scroll-margin-top: 3.4rem; }
.cat-head { display: flex; align-items: flex-start; gap: 0.9rem; padding-bottom: 0.9rem; border-bottom: 2px solid var(--ink); }
.cat-num { font-size: 2.6rem; font-weight: 700; line-height: 0.85; color: var(--accent); letter-spacing: -0.04em; }
.cat-title { font-size: 1.6rem; font-weight: 700; letter-spacing: -0.02em; line-height: 1.1; }
.cat-desc { font-size: 0.82rem; color: var(--soft); margin-top: 0.25rem; }
.items { list-style: none; padding: 0; }
.item { display: grid; grid-template-columns: minmax(0, 1fr) auto; gap: 0.3rem 1rem; align-items: start; padding: 0.95rem 0; border-bottom: 1px solid var(--line); }
.item.has-img { grid-template-columns: 72px minmax(0, 1fr) auto; }
.item-img { width: 72px; height: 72px; object-fit: cover; border-radius: 4px; }
.item-name { font-weight: 700; font-size: 1.02rem; }
.item-size { margin-left: 0.5rem; font-weight: 400; font-size: 0.78rem; color: var(--soft); }
.item-desc { margin-top: 0.2rem; font-size: 0.82rem; color: var(--soft); line-height: 1.45; }
.item-price { font-weight: 700; font-size: 1.02rem; white-space: nowrap; font-variant-numeric: tabular-nums; }
.item.is-off { opacity: 0.5; }
.item.is-off .item-price { font-size: 0.7rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.08em; color: var(--accent); }
.note { margin-top: 1.8rem; font-size: 0.76rem; color: var(--soft); }

.info { margin-top: 1.5rem; padding: 2rem 1.25rem 2.5rem; background: var(--ink); color: #fff; }
.wifi { display: grid; grid-template-columns: auto 1fr; gap: 0.2rem 1rem; max-width: 680px; margin: 0 auto 1.6rem; padding: 1rem 1.1rem; background: var(--accent); border-radius: 4px; }
.wifi span { font-size: 0.75rem; opacity: 0.85; }
.info-grid { max-width: 680px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; font-size: 0.86rem; }
.info-grid p { display: grid; gap: 0.15rem; }
.info-grid span { font-size: 0.68rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255, 255, 255, 0.55); }
.info-grid a { color: #fff; }
.credit { display: block; max-width: 680px; margin: 2rem auto 0; font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: rgba(255, 255, 255, 0.45); text-decoration: none; }

/* ── Laptop i veliki ekrani (raspored po širini cjenika, ne prozora) ── */
@container menu (min-width: 900px) {
  .hero { padding: 4rem 3rem 2.6rem; max-width: 1240px; margin: 0 auto; }
  .hero.has-cover { min-height: 480px; max-width: none; padding: 3rem; }
  .hero.has-cover .hero-inner { width: 100%; max-width: 1180px; margin: 0 auto; }
  .title { font-size: 5.4rem; }
  .subtitle { font-size: 1.15rem; }
  .cat-nav { justify-content: safe center; }
  .cat-tab { padding: 1rem 1.3rem; font-size: 0.92rem; }
  .body { max-width: 1240px; padding: 1rem 3rem 1rem; }
  .cat { padding-top: 3.2rem; scroll-margin-top: 4rem; }
  .cat-num { font-size: 3.4rem; }
  .cat-title { font-size: 2.1rem; }
  .items { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 3.5rem; }
  .item.has-img { grid-template-columns: 88px minmax(0, 1fr) auto; }
  .item-img { width: 88px; height: 88px; }
  .info { padding: 3rem 3rem 3rem; }
  .wifi, .info-grid, .credit { max-width: 1180px; }
  .wifi { max-width: 520px; margin-left: auto; margin-right: auto; }
  .info-grid { grid-template-columns: repeat(4, minmax(0, 1fr)); }
}
@media (hover: hover) { .cat-tab:hover { background: var(--accent); } .cat-tab:hover span { color: #fff; } }
</style>
