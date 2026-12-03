<template>
  <div class="m-pastel" :class="{ 'is-preview': preview }">
    <header class="hero">
      <div v-if="c.cover" class="hero-blob"><img :src="publicImageUrl(c.cover)" alt="" /></div>
      <img v-else-if="c.logo" class="logo" :src="publicImageUrl(c.logo)" :alt="c.title || menu.name" />
      <component :is="preview ? 'p' : 'h1'" class="title">{{ c.title || menu.name }}</component>
      <p v-if="c.subtitle" class="subtitle">{{ c.subtitle }}</p>
    </header>

    <nav v-if="cats.length > 1" class="cat-nav" aria-label="Kategorije">
      <button v-for="(cat, i) in cats" :key="cat.id" type="button" class="cat-pill" :style="{ '--pill': palette[i % palette.length] }" @click="jump(cat.id)">{{ cat.name }}</button>
    </nav>

    <main class="body">
      <section v-for="(cat, i) in cats" :id="`cat-${cat.id}`" :key="cat.id" class="cat" :style="{ '--tone': palette[i % palette.length] }">
        <h2 class="cat-title">{{ cat.name }}</h2>
        <p v-if="cat.description" class="cat-desc">{{ cat.description }}</p>
        <ul class="cards" role="list">
          <li v-for="it in cat.items" :key="it.id" class="card" :class="{ 'is-off': !it.available, 'has-img': it.image }">
            <img v-if="it.image" class="card-img" :src="publicImageUrl(it.image)" :alt="it.name" loading="lazy" />
            <div class="card-body">
              <h3 class="card-name">{{ it.name }}</h3>
              <p v-if="it.size" class="card-size">{{ it.size }}</p>
              <p v-if="it.description" class="card-desc">{{ it.description }}</p>
              <span class="card-price">{{ it.available ? formatPrice(it.price, c.currency) : 'Danas nema' }}</span>
            </div>
          </li>
        </ul>
      </section>
      <p v-if="c.note" class="note">{{ c.note }}</p>
    </main>

    <footer class="info">
      <div v-if="info.wifi_name" class="wifi">🧁 Wi-Fi <strong>{{ info.wifi_name }}</strong><template v-if="info.wifi_password"> · lozinka <strong>{{ info.wifi_password }}</strong></template></div>
      <p v-if="info.hours">{{ info.hours }}</p>
      <p v-if="info.address">{{ info.address }}</p>
      <p v-if="info.phone"><a :href="`tel:${info.phone.replace(/\s/g, '')}`">{{ info.phone }}</a></p>
      <p v-if="info.instagram"><a :href="instagramUrl" target="_blank" rel="noopener">{{ instagramHandle }}</a></p>
      <a class="credit" href="https://webvizija.com/" target="_blank" rel="noopener">QR cjenik · Web Vizija</a>
    </footer>
  </div>
</template>

<script setup>
import { useMenuTheme } from './useMenuTheme'
import { useThemeFont } from './useThemeFont'
import { publicImageUrl, formatPrice } from '../menuUtils'

const props = defineProps({ menu: { type: Object, required: true }, preview: { type: Boolean, default: false } })
useThemeFont('Fraunces:ital,opsz,wght@0,9..144,500;1,9..144,500')
const { c, cats, info, instagramUrl, instagramHandle, jump } = useMenuTheme(props)

// Svaka kategorija dobiva svoju pastelnu boju
const palette = ['#F6C9CF', '#CFE5DA', '#F8E1B8', '#D9D3F0', '#F7D0BE']
</script>

<style scoped>
.m-pastel {
  container: menu / inline-size;
  --bg: #FFF7F2; --ink: #4A3B3F; --soft: #8C7A7E; --rose: #D9798A;
  min-height: 100vh; min-height: 100dvh; background: var(--bg); color: var(--ink);
  font-family: 'Manrope', system-ui, sans-serif;
}
.is-preview { min-height: 100%; }
.m-pastel h3 { font-family: 'Manrope', system-ui, sans-serif; }

.hero { display: grid; justify-items: center; gap: 0.4rem; padding: 2.4rem 1.25rem 1.6rem; text-align: center; }
.hero-blob { width: 200px; height: 200px; margin-bottom: 0.8rem; overflow: hidden; border-radius: 58% 42% 55% 45% / 48% 55% 45% 52%; box-shadow: 0 18px 40px -20px rgba(217, 121, 138, 0.7); }
.hero-blob img { width: 100%; height: 100%; object-fit: cover; }
.logo { width: 90px; height: 90px; object-fit: contain; }
.title { font-family: 'Fraunces', Georgia, serif; font-style: italic; font-weight: 500; font-size: clamp(2.6rem, 13vw, 3.6rem); line-height: 1; color: var(--rose); }
.subtitle { font-size: 0.8rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--soft); }

.cat-nav { position: sticky; top: 0; z-index: 5; display: flex; gap: 0.45rem; overflow-x: auto; scrollbar-width: none; padding: 0.7rem 1rem; background: rgba(255, 247, 242, 0.94); backdrop-filter: blur(8px); }
.cat-nav::-webkit-scrollbar { display: none; }
.cat-pill { flex-shrink: 0; padding: 0.5rem 1rem; border: 0; border-radius: 100px; background: var(--pill); color: var(--ink); font: inherit; font-size: 0.82rem; font-weight: 600; cursor: pointer; }

.body { max-width: 720px; margin: 0 auto; padding: 0.5rem 1rem 1rem; }
.cat { padding-top: 1.8rem; scroll-margin-top: 3.6rem; }
.cat-title { display: inline-block; font-family: 'Fraunces', Georgia, serif; font-style: italic; font-weight: 500; font-size: 1.8rem; padding: 0 0.4rem; background: linear-gradient(transparent 58%, var(--tone) 58%); }
.cat-desc { margin-top: 0.35rem; font-size: 0.84rem; color: var(--soft); }
.cards { list-style: none; padding: 0; margin-top: 1rem; display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; align-items: start; }
.card { display: flex; flex-direction: column; background: #fff; border-radius: 18px; overflow: hidden; box-shadow: 0 8px 22px -16px rgba(74, 59, 63, 0.45); }
.card-img { width: 100%; aspect-ratio: 1; object-fit: cover; }
.card-body { display: flex; flex-direction: column; gap: 0.2rem; padding: 0.8rem 0.85rem 0.9rem; flex: 1; }
.card-body > :nth-last-child(2) { margin-bottom: 0.45rem; } /* razmak iznad cijene */.card-name { font-size: 0.95rem; font-weight: 700; line-height: 1.25; }
.card-size { font-size: 0.72rem; color: var(--soft); }
.card-desc { font-size: 0.76rem; color: var(--soft); line-height: 1.4; }
.card-price { margin-top: auto; align-self: flex-start; padding: 0.3rem 0.7rem; border-radius: 100px; background: var(--tone); font-weight: 700; font-size: 0.85rem; white-space: nowrap; }
.card.is-off { opacity: 0.55; }
.card.is-off .card-name { text-decoration: line-through; }
.card.is-off .card-price { background: #eee; font-size: 0.72rem; }
.note { margin-top: 1.8rem; text-align: center; font-size: 0.76rem; color: var(--soft); }

.info { max-width: 720px; margin: 0 auto; padding: 1.5rem 1rem 2.5rem; text-align: center; display: grid; gap: 0.4rem; font-size: 0.86rem; color: var(--soft); }
.info a { color: var(--rose); }
.wifi { margin-bottom: 0.8rem; padding: 0.9rem 1rem; border-radius: 18px; background: #fff; color: var(--ink); }
.credit { margin-top: 1.2rem; font-size: 0.68rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft) !important; text-decoration: none; }

/* ── Laptop i veliki ekrani (raspored po širini cjenika, ne prozora) ── */
@container menu (min-width: 700px) {
  .cards { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
}
@container menu (min-width: 900px) {
  .hero { padding: 3.6rem 2rem 2.4rem; }
  .hero-blob { width: 260px; height: 260px; }
  .title { font-size: 4.6rem; }
  .cat-nav { justify-content: safe center; padding: 0.8rem 2rem; }
  .body { max-width: 1200px; padding: 1rem 2.5rem 1rem; }
  .cat { padding-top: 2.8rem; scroll-margin-top: 4rem; }
  .cat-title { font-size: 2.3rem; }
  .cards { grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 1.2rem; margin-top: 1.4rem; }
  .card-name { font-size: 1.02rem; }
  .card-desc { font-size: 0.82rem; }
  .info { max-width: 1200px; }
  .wifi { max-width: 460px; justify-self: center; width: 100%; }
}
@container menu (min-width: 1300px) {
  .cards { grid-template-columns: repeat(5, minmax(0, 1fr)); }
}
@media (hover: hover) { .card { transition: transform 0.2s, box-shadow 0.2s; } .card:hover { transform: translateY(-3px); box-shadow: 0 14px 30px -18px rgba(74, 59, 63, 0.55); } }
</style>
