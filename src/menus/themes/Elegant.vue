<template>
  <div class="m-elegant" :class="{ 'is-preview': preview }">
    <header class="hero" :class="{ 'has-cover': c.cover }">
      <img v-if="c.cover" class="hero-cover" :src="publicImageUrl(c.cover)" alt="" />
      <div class="hero-inner">
        <img v-if="c.logo" class="logo" :src="publicImageUrl(c.logo)" :alt="c.title || menu.name" />
        <p v-if="c.subtitle" class="subtitle">{{ c.subtitle }}</p>
        <component :is="preview ? 'p' : 'h1'" class="title">{{ c.title || menu.name }}</component>
        <span class="ornament" aria-hidden="true">✦</span>
      </div>
    </header>

    <nav v-if="cats.length > 1" class="cat-nav" aria-label="Kategorije">
      <button v-for="cat in cats" :key="cat.id" type="button" class="cat-chip" @click="jump(cat.id)">{{ cat.name }}</button>
    </nav>

    <main class="body">
      <section v-for="cat in cats" :id="`cat-${cat.id}`" :key="cat.id" class="cat">
        <h2 class="cat-title">{{ cat.name }}</h2>
        <p v-if="cat.description" class="cat-desc">{{ cat.description }}</p>
        <ul class="items" role="list">
          <li v-for="it in cat.items" :key="it.id" class="item" :class="{ 'is-off': !it.available, 'has-img': it.image }">
            <img v-if="it.image" class="item-img" :src="publicImageUrl(it.image)" :alt="it.name" loading="lazy" />
            <div class="item-main">
              <div class="item-row">
                <span class="item-name">{{ it.name }}<small v-if="it.size" class="item-size">{{ it.size }}</small></span>
                <span class="dots" aria-hidden="true"></span>
                <span class="item-price">{{ it.available ? formatPrice(it.price, c.currency) : 'Trenutno nema' }}</span>
              </div>
              <p v-if="it.description" class="item-desc">{{ it.description }}</p>
            </div>
          </li>
        </ul>
      </section>

      <p v-if="c.note" class="note">{{ c.note }}</p>
    </main>

    <footer class="info">
      <div v-if="info.wifi_name" class="wifi">
        <span class="wifi-label">Wi-Fi</span>
        <strong>{{ info.wifi_name }}</strong>
        <span v-if="info.wifi_password">Lozinka: <strong>{{ info.wifi_password }}</strong></span>
      </div>
      <p v-if="info.hours" class="info-line">{{ info.hours }}</p>
      <p v-if="info.address" class="info-line">{{ info.address }}</p>
      <p v-if="info.phone" class="info-line"><a :href="`tel:${info.phone.replace(/\s/g, '')}`">{{ info.phone }}</a></p>
      <p v-if="info.instagram" class="info-line"><a :href="instagramUrl" target="_blank" rel="noopener">Instagram {{ instagramHandle }}</a></p>
      <a class="credit" href="https://webvizija.com/" target="_blank" rel="noopener">QR cjenik · Web Vizija</a>
    </footer>
  </div>
</template>

<script setup>
import { useMenuTheme } from './useMenuTheme'
import { publicImageUrl, formatPrice } from '../menuUtils'

const props = defineProps({ menu: { type: Object, required: true }, preview: { type: Boolean, default: false } })
const { c, cats, info, instagramUrl, instagramHandle, jump } = useMenuTheme(props)
</script>

<style scoped>
.m-elegant {
  container: menu / inline-size;
  --bg: #F4F1EB; --ink: #242725; --soft: #6b6f6b; --accent: #123D37; --line: rgba(36, 39, 37, 0.16);
  min-height: 100vh; min-height: 100dvh; background: var(--bg); color: var(--ink); font-family: 'Manrope', system-ui, sans-serif;
}
.is-preview { min-height: 100%; }
.hero { position: relative; text-align: center; padding: 3rem 1.5rem 2.2rem; overflow: hidden; }
.hero.has-cover { padding: 4.5rem 1.5rem 3rem; color: #fff; }
.hero-cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.hero.has-cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(rgba(0, 0, 0, 0.25), rgba(0, 0, 0, 0.55)); }
.hero-inner { position: relative; z-index: 1; display: grid; justify-items: center; gap: 0.4rem; }
.logo { width: 84px; height: 84px; object-fit: contain; margin-bottom: 0.6rem; border-radius: 50%; background: #fff; padding: 6px; }
.subtitle { font-size: 0.72rem; letter-spacing: 0.28em; text-transform: uppercase; opacity: 0.8; }
.title { font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: clamp(2.2rem, 9vw, 3.2rem); line-height: 1.05; }
.ornament { color: var(--accent); font-size: 0.9rem; margin-top: 0.4rem; }
.hero.has-cover .ornament { color: #fff; }

.cat-nav {
  position: sticky; top: 0; z-index: 5; display: flex; gap: 0.4rem; overflow-x: auto; scrollbar-width: none;
  padding: 0.7rem 1rem; background: rgba(244, 241, 235, 0.95); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line);
}
.cat-nav::-webkit-scrollbar { display: none; }
.cat-chip { flex-shrink: 0; padding: 0.45rem 0.9rem; border: 1px solid var(--line); border-radius: 100px; background: transparent; color: var(--ink); font: inherit; font-size: 0.82rem; cursor: pointer; }
.cat-chip:active { background: var(--accent); color: #fff; }

.body { max-width: 640px; margin: 0 auto; padding: 1.5rem 1.25rem 1rem; }
.cat { padding: 1.8rem 0 0.6rem; scroll-margin-top: 3.5rem; }
.cat-title { font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: 1.75rem; text-align: center; color: var(--accent); }
.cat-desc { text-align: center; color: var(--soft); font-size: 0.85rem; font-style: italic; margin-top: 0.3rem; }
.items { list-style: none; margin-top: 1.2rem; padding: 0; }
.item { display: flex; gap: 0.9rem; padding: 0.75rem 0; border-bottom: 1px dashed var(--line); }
.item:last-child { border-bottom: 0; }
.item-img { width: 64px; height: 64px; object-fit: cover; border-radius: 6px; flex-shrink: 0; }
.item-main { flex: 1; min-width: 0; }
.item-row { display: flex; align-items: baseline; gap: 0.5rem; }
.item-name { font-weight: 600; font-size: 0.98rem; }
.item-size { margin-left: 0.4rem; font-weight: 400; font-size: 0.78rem; color: var(--soft); }
.dots { flex: 1; border-bottom: 1px dotted rgba(36, 39, 37, 0.35); transform: translateY(-4px); min-width: 1rem; }
.item-price { font-family: 'DM Serif Display', Georgia, serif; font-size: 1.05rem; white-space: nowrap; color: var(--accent); }
.item-desc { margin-top: 0.2rem; font-size: 0.82rem; color: var(--soft); line-height: 1.5; }
.item.is-off .item-name { text-decoration: line-through; opacity: 0.6; }
.item.is-off .item-price { font-family: inherit; font-size: 0.75rem; color: var(--soft); }
.note { margin-top: 1.8rem; text-align: center; font-size: 0.78rem; color: var(--soft); }

.info { max-width: 640px; margin: 0 auto; padding: 2rem 1.25rem 2.5rem; text-align: center; display: grid; gap: 0.45rem; font-size: 0.88rem; }
.wifi { display: grid; gap: 0.15rem; padding: 1rem; margin-bottom: 0.8rem; border: 1px solid var(--line); border-radius: 10px; background: #fff; }
.wifi-label { font-size: 0.68rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--soft); }
.info-line a { color: var(--accent); }
.credit { margin-top: 1.4rem; font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft); text-decoration: none; }

/* ── Laptop i veliki ekrani (raspored po širini cjenika, ne prozora) ── */
@container menu (min-width: 900px) {
  .hero { padding: 4.5rem 2rem 3rem; }
  .hero.has-cover { padding: 8rem 2rem 6rem; }
  .title { font-size: 4.2rem; }
  .logo { width: 104px; height: 104px; }
  .cat-nav { justify-content: safe center; padding: 0.8rem 2rem; }
  .body { max-width: 1120px; padding: 2rem 2.5rem 1rem; }
  .cat { padding-top: 3rem; scroll-margin-top: 4rem; }
  .cat-title { font-size: 2.3rem; }
  .items { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 4rem; margin-top: 1.6rem; }
  .item:last-child { border-bottom: 1px dashed var(--line); }
  .item-img { width: 76px; height: 76px; }
  .info { max-width: 1120px; grid-template-columns: repeat(2, minmax(0, 1fr)); align-items: center; column-gap: 3rem; }
  .info > * { grid-column: 1 / -1; }
  .wifi { grid-column: auto; max-width: 420px; justify-self: center; width: 100%; }
}
@media (hover: hover) { .cat-chip:hover { border-color: var(--accent); color: var(--accent); } }
</style>
