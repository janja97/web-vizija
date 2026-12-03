<template>
  <div class="m-brunch" :class="{ 'is-preview': preview }">
    <header class="hero">
      <div v-if="c.cover" class="hero-img">
        <img :src="publicImageUrl(c.cover)" alt="" />
        <span class="sticker" aria-hidden="true">brunch<br>svaki dan</span>
      </div>
      <img v-if="c.logo" class="logo" :src="publicImageUrl(c.logo)" :alt="c.title || menu.name" />
      <component :is="preview ? 'p' : 'h1'" class="title">{{ c.title || menu.name }}</component>
      <p v-if="c.subtitle" class="subtitle">{{ c.subtitle }}</p>
    </header>

    <nav v-if="cats.length > 1" class="cat-nav" aria-label="Kategorije">
      <button v-for="cat in cats" :key="cat.id" type="button" class="cat-chip" @click="jump(cat.id)">{{ cat.name }}</button>
    </nav>

    <main class="body">
      <section v-for="cat in cats" :id="`cat-${cat.id}`" :key="cat.id" class="cat">
        <h2 class="cat-title"><span>{{ cat.name }}</span></h2>
        <p v-if="cat.description" class="cat-desc">{{ cat.description }}</p>
        <ul class="items" role="list">
          <li v-for="it in cat.items" :key="it.id" class="card" :class="{ 'is-off': !it.available, 'has-img': it.image }">
            <img v-if="it.image" class="card-img" :src="publicImageUrl(it.image)" :alt="it.name" loading="lazy" />
            <div class="card-main">
              <div class="card-top">
                <h3 class="card-name">{{ it.name }}</h3>
                <span class="card-price">{{ it.available ? formatPrice(it.price, c.currency) : 'Danas nema' }}</span>
              </div>
              <p v-if="it.description || it.size" class="card-desc">{{ [it.size, it.description].filter(Boolean).join(' · ') }}</p>
              <div v-if="it.tags.length" class="tags">
                <span v-for="t in it.tags" :key="t" class="tag" :class="`tag--${tagTone(t)}`">{{ t }}</span>
              </div>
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
        <span v-if="info.wifi_password">lozinka <strong>{{ info.wifi_password }}</strong></span>
      </div>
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
useThemeFont('Fraunces:opsz,wght@9..144,600;9..144,800')
const { c, cats, info, instagramUrl, instagramHandle, jump } = useMenuTheme(props)

function tagTone(t) {
  const s = t.toLowerCase()
  if (/vegan|vege|bez glutena|zdravo/.test(s)) return 'green'
  if (/hit|najprodavanije|preporuka|favorit/.test(s)) return 'red'
  return 'yellow'
}
</script>

<style scoped>
.m-brunch {
  container: menu / inline-size;
  --bg: #FFF4E6; --ink: #2B2118; --soft: #7A6A5C; --tomato: #E2542C; --sun: #F7B538; --sage: #8FA67F; --card: #FFFFFF;
  min-height: 100vh; min-height: 100dvh; background: var(--bg); color: var(--ink);
  font-family: 'Manrope', system-ui, sans-serif;
}
.is-preview { min-height: 100%; }
.m-brunch h1, .m-brunch h2, .m-brunch h3, .title { font-family: 'Fraunces', Georgia, serif; font-synthesis: weight; }

.hero { display: grid; justify-items: center; text-align: center; padding: 1rem 1rem 1.4rem; }
.hero-img { position: relative; width: 100%; aspect-ratio: 4 / 3; border-radius: 28px; overflow: hidden; }
.hero-img img { width: 100%; height: 100%; object-fit: cover; }
.sticker {
  position: absolute; right: 12px; bottom: 12px; width: 92px; height: 92px; border-radius: 50%;
  display: grid; place-items: center; background: var(--sun); color: var(--ink);
  font-family: 'Fraunces', serif; font-weight: 800; font-size: 0.82rem; line-height: 1.05; text-transform: lowercase;
  transform: rotate(-12deg); box-shadow: 0 6px 16px -6px rgba(0, 0, 0, 0.4);
}
.logo { width: 76px; height: 76px; object-fit: contain; margin-top: 1rem; }
.title { margin-top: 1.1rem; font-weight: 800; font-size: clamp(2.6rem, 13vw, 3.6rem); line-height: 0.95; letter-spacing: -0.03em; color: var(--tomato); }
.subtitle { margin-top: 0.6rem; padding: 0.35rem 0.9rem; border-radius: 100px; background: var(--ink); color: var(--bg); font-size: 0.78rem; font-weight: 700; letter-spacing: 0.06em; }

.cat-nav { position: sticky; top: 0; z-index: 5; display: flex; gap: 0.4rem; overflow-x: auto; scrollbar-width: none; padding: 0.7rem 1rem; background: rgba(255, 244, 230, 0.95); backdrop-filter: blur(8px); }
.cat-nav::-webkit-scrollbar { display: none; }
.cat-chip { flex-shrink: 0; padding: 0.45rem 0.95rem; border: 2px solid var(--ink); border-radius: 100px; background: var(--card); color: var(--ink); font: inherit; font-size: 0.8rem; font-weight: 700; cursor: pointer; }
.cat-chip:active { background: var(--tomato); border-color: var(--tomato); color: #fff; }

.body { max-width: 640px; margin: 0 auto; padding: 0.4rem 1rem 1rem; }
.cat { padding-top: 1.8rem; scroll-margin-top: 3.6rem; }
.cat-title { font-weight: 800; font-size: 1.9rem; letter-spacing: -0.02em; }
.cat-title span { background: linear-gradient(transparent 62%, rgba(247, 181, 56, 0.55) 62%); padding: 0 0.15rem; }
.cat-desc { margin-top: 0.3rem; font-size: 0.84rem; color: var(--soft); }
.items { list-style: none; padding: 0; margin-top: 0.9rem; display: grid; gap: 0.65rem; }
.card { display: flex; gap: 0.85rem; padding: 0.8rem; background: var(--card); border-radius: 20px; box-shadow: 0 6px 18px -14px rgba(43, 33, 24, 0.5); }
.card-img { width: 74px; height: 74px; border-radius: 16px; object-fit: cover; flex-shrink: 0; }
.card-main { flex: 1; min-width: 0; display: grid; gap: 0.25rem; align-content: start; }
.card-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 0.6rem; }
.card-name { font-weight: 700; font-size: 1rem; line-height: 1.2; }
.card-price { flex-shrink: 0; padding: 0.2rem 0.6rem; border-radius: 100px; background: var(--tomato); color: #fff; font-weight: 800; font-size: 0.8rem; white-space: nowrap; }
.card-desc { font-size: 0.8rem; color: var(--soft); line-height: 1.45; }
.tags { display: flex; flex-wrap: wrap; gap: 0.3rem; margin-top: 0.15rem; }
.tag { padding: 0.12rem 0.5rem; border-radius: 100px; font-size: 0.66rem; font-weight: 800; letter-spacing: 0.04em; text-transform: uppercase; }
.tag--green { background: #E3ECDD; color: #3F5A33; }
.tag--red { background: #FBE0D6; color: #A83A18; }
.tag--yellow { background: #FDEFC9; color: #7A5410; }
.card.is-off { opacity: 0.55; }
.card.is-off .card-name { text-decoration: line-through; }
.card.is-off .card-price { background: #ddd; color: var(--soft); }
.note { margin-top: 1.8rem; text-align: center; font-size: 0.76rem; color: var(--soft); }

.info { max-width: 640px; margin: 0 auto; padding: 1.6rem 1rem 2.5rem; text-align: center; display: grid; gap: 0.4rem; font-size: 0.86rem; color: var(--soft); }
.info a { color: var(--tomato); font-weight: 700; }
.wifi { display: grid; gap: 0.15rem; margin-bottom: 0.8rem; padding: 1rem; border-radius: 20px; background: var(--sage); color: #fff; }
.wifi-label { font-size: 0.68rem; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; opacity: 0.85; }
.credit { margin-top: 1.2rem; font-size: 0.66rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft) !important; font-weight: 600 !important; text-decoration: none; }

/* ── Laptop i veliki ekrani (raspored po širini cjenika, ne prozora) ── */
@container menu (min-width: 900px) {
  .hero { max-width: 1240px; margin: 0 auto; padding: 1.6rem 2.5rem 2rem; }
  .hero-img { aspect-ratio: 21 / 8; border-radius: 36px; }
  .sticker { width: 120px; height: 120px; font-size: 1.05rem; right: 28px; bottom: 24px; }
  .title { font-size: 5rem; margin-top: 1.6rem; }
  .subtitle { font-size: 0.9rem; }
  .cat-nav { justify-content: safe center; padding: 0.8rem 2rem; }
  .body { max-width: 1240px; padding: 0.6rem 2.5rem 1rem; }
  .cat { padding-top: 2.8rem; scroll-margin-top: 4rem; }
  .cat-title { font-size: 2.4rem; }
  .items { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.9rem; margin-top: 1.2rem; }
  .card { padding: 0.95rem; }
  .card-img { width: 92px; height: 92px; }
  .info { max-width: 1240px; }
  .wifi { max-width: 460px; justify-self: center; width: 100%; }
}
@container menu (min-width: 1300px) {
  .items { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@media (hover: hover) { .cat-chip:hover { background: var(--tomato); border-color: var(--tomato); color: #fff; } }
</style>
