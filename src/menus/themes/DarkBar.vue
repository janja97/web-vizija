<template>
  <div class="m-dark" :class="{ 'is-preview': preview }">
    <header class="hero" :class="{ 'has-cover': c.cover }">
      <img v-if="c.cover" class="hero-cover" :src="publicImageUrl(c.cover)" alt="" />
      <div class="hero-inner">
        <img v-if="c.logo" class="logo" :src="publicImageUrl(c.logo)" :alt="c.title || menu.name" />
        <component :is="preview ? 'p' : 'h1'" class="title">{{ c.title || menu.name }}</component>
        <p v-if="c.subtitle" class="subtitle"><span></span>{{ c.subtitle }}<span></span></p>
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
          <li v-for="it in cat.items" :key="it.id" class="item" :class="{ 'is-off': !it.available }">
            <img v-if="it.image" class="item-img" :src="publicImageUrl(it.image)" :alt="it.name" loading="lazy" />
            <div class="item-main">
              <span class="item-name">{{ it.name }}</span>
              <span v-if="it.size" class="item-size">{{ it.size }}</span>
              <p v-if="it.description" class="item-desc">{{ it.description }}</p>
            </div>
            <span class="item-price">{{ it.available ? formatPrice(it.price, c.currency) : 'Nema' }}</span>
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
      <p v-if="info.hours">{{ info.hours }}</p>
      <p v-if="info.address">{{ info.address }}</p>
      <p v-if="info.phone"><a :href="`tel:${info.phone.replace(/\s/g, '')}`">{{ info.phone }}</a></p>
      <p v-if="info.instagram"><a :href="instagramUrl" target="_blank" rel="noopener">Instagram {{ instagramHandle }}</a></p>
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
.m-dark {
  container: menu / inline-size;
  --bg: #131514; --card: #1c1f1d; --ink: #F2EEE6; --soft: #a3a39b; --gold: #D4A85A; --line: rgba(242, 238, 230, 0.1);
  min-height: 100vh; min-height: 100dvh; background: var(--bg); color: var(--ink); font-family: 'Manrope', system-ui, sans-serif;
}
.is-preview { min-height: 100%; }
.hero { position: relative; text-align: center; padding: 3.2rem 1.5rem 2.4rem; overflow: hidden; }
.hero.has-cover { padding: 5rem 1.5rem 3rem; }
.hero-cover { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; opacity: 0.45; }
.hero.has-cover::after { content: ''; position: absolute; inset: 0; background: linear-gradient(transparent 40%, var(--bg)); }
.hero-inner { position: relative; z-index: 1; display: grid; justify-items: center; gap: 0.6rem; }
.logo { width: 80px; height: 80px; object-fit: contain; margin-bottom: 0.4rem; }
.title { font-weight: 700; font-size: clamp(1.9rem, 8vw, 2.6rem); letter-spacing: 0.08em; text-transform: uppercase; line-height: 1.1; }
.subtitle { display: flex; align-items: center; gap: 0.8rem; font-size: 0.72rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--gold); }
.subtitle span { width: 28px; height: 1px; background: var(--gold); }

.cat-nav {
  position: sticky; top: 0; z-index: 5; display: flex; gap: 0.4rem; overflow-x: auto; scrollbar-width: none;
  padding: 0.7rem 1rem; background: rgba(19, 21, 20, 0.94); backdrop-filter: blur(8px); border-bottom: 1px solid var(--line);
}
.cat-nav::-webkit-scrollbar { display: none; }
.cat-chip { flex-shrink: 0; padding: 0.45rem 0.95rem; border: 1px solid var(--line); border-radius: 100px; background: var(--card); color: var(--ink); font: inherit; font-size: 0.78rem; letter-spacing: 0.06em; text-transform: uppercase; cursor: pointer; }
.cat-chip:active { border-color: var(--gold); color: var(--gold); }

.body { max-width: 640px; margin: 0 auto; padding: 1rem 1rem 1rem; }
.cat { padding-top: 2rem; scroll-margin-top: 3.5rem; }
.cat-title { font-size: 0.95rem; font-weight: 700; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); padding-bottom: 0.7rem; border-bottom: 1px solid var(--line); }
.cat-desc { color: var(--soft); font-size: 0.82rem; margin-top: 0.6rem; }
.items { list-style: none; padding: 0; margin-top: 0.4rem; }
.item { display: flex; align-items: flex-start; gap: 0.9rem; padding: 0.9rem 0; border-bottom: 1px solid var(--line); }
.item:last-child { border-bottom: 0; }
.item-img { width: 58px; height: 58px; object-fit: cover; border-radius: 8px; flex-shrink: 0; }
.item-main { flex: 1; min-width: 0; }
.item-name { font-weight: 600; font-size: 0.98rem; }
.item-size { margin-left: 0.5rem; font-size: 0.75rem; color: var(--soft); }
.item-desc { margin-top: 0.2rem; font-size: 0.8rem; color: var(--soft); line-height: 1.5; }
.item-price { font-weight: 700; color: var(--gold); white-space: nowrap; font-variant-numeric: tabular-nums; }
.item.is-off { opacity: 0.45; }
.item.is-off .item-price { font-weight: 500; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.1em; }
.note { margin-top: 2rem; text-align: center; font-size: 0.76rem; color: var(--soft); }

.info { max-width: 640px; margin: 0 auto; padding: 2rem 1rem 2.5rem; text-align: center; display: grid; gap: 0.45rem; font-size: 0.86rem; color: var(--soft); }
.info a { color: var(--gold); }
.wifi { display: grid; gap: 0.15rem; padding: 1rem; margin-bottom: 0.8rem; border: 1px solid rgba(212, 168, 90, 0.35); border-radius: 12px; background: var(--card); color: var(--ink); }
.wifi-label { font-size: 0.68rem; letter-spacing: 0.24em; text-transform: uppercase; color: var(--gold); }
.credit { margin-top: 1.4rem; font-size: 0.66rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft) !important; text-decoration: none; }

/* ── Laptop i veliki ekrani (raspored po širini cjenika, ne prozora) ── */
@container menu (min-width: 900px) {
  .hero { padding: 5rem 2rem 3.4rem; }
  .hero.has-cover { padding: 9rem 2rem 5rem; }
  .title { font-size: 3.6rem; }
  .cat-nav { justify-content: safe center; padding: 0.8rem 2rem; }
  .body { max-width: 1120px; padding: 1.5rem 2.5rem 1rem; }
  .cat { padding-top: 3rem; scroll-margin-top: 4rem; }
  .items { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 4rem; }
  .item:last-child { border-bottom: 1px solid var(--line); }
  .item-img { width: 68px; height: 68px; }
  .info { max-width: 1120px; }
  .wifi { max-width: 420px; justify-self: center; width: 100%; }
}
@media (hover: hover) { .cat-chip:hover { border-color: var(--gold); color: var(--gold); } }
</style>
