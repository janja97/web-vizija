<template>
  <div class="m-konoba" :class="{ 'is-preview': preview }">
    <header class="hero">
      <div v-if="c.cover" class="frame"><img :src="publicImageUrl(c.cover)" alt="" /></div>
      <img v-if="c.logo" class="logo" :src="publicImageUrl(c.logo)" :alt="c.title || menu.name" />
      <p v-if="c.subtitle" class="subtitle">✳ {{ c.subtitle }} ✳</p>
      <component :is="preview ? 'p' : 'h1'" class="title">{{ c.title || menu.name }}</component>
      <svg class="squiggle" viewBox="0 0 120 10" aria-hidden="true"><path d="M2 5 Q 12 0 22 5 T 42 5 T 62 5 T 82 5 T 102 5 T 118 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" /></svg>
    </header>

    <nav v-if="cats.length > 1" class="cat-nav" aria-label="Kategorije">
      <button v-for="cat in cats" :key="cat.id" type="button" class="cat-link" @click="jump(cat.id)">{{ cat.name }}</button>
    </nav>

    <main class="board">
      <section v-for="cat in cats" :id="`cat-${cat.id}`" :key="cat.id" class="cat">
        <h2 class="cat-title">{{ cat.name }}</h2>
        <p v-if="cat.description" class="cat-desc">{{ cat.description }}</p>
        <ul class="items" role="list">
          <li v-for="it in cat.items" :key="it.id" class="item" :class="{ 'is-off': !it.available, 'is-chef': it.tags.length }">
            <img v-if="it.image" class="item-img" :src="publicImageUrl(it.image)" :alt="it.name" loading="lazy" />
            <div class="item-main">
              <span v-if="it.tags.length" class="chef-note">{{ it.tags[0] }} ↓</span>
              <div class="item-row">
                <h3 class="item-name">{{ it.name }}<small v-if="it.size"> ({{ it.size }})</small></h3>
                <span class="dots" aria-hidden="true"></span>
                <span class="item-price">{{ it.available ? formatPrice(it.price, c.currency) : 'danas nema' }}</span>
              </div>
              <p v-if="it.description" class="item-desc">{{ it.description }}</p>
            </div>
          </li>
        </ul>
      </section>
      <p v-if="c.note" class="note">{{ c.note }}</p>
    </main>

    <footer class="wood">
      <p v-if="info.hours" class="hours">{{ info.hours }}</p>
      <p v-if="info.address">{{ info.address }}</p>
      <p v-if="info.phone"><a :href="`tel:${info.phone.replace(/\s/g, '')}`">{{ info.phone }}</a></p>
      <p v-if="info.wifi_name">Wi-Fi: <strong>{{ info.wifi_name }}</strong><template v-if="info.wifi_password"> · {{ info.wifi_password }}</template></p>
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
useThemeFont('Caveat:wght@600;700')
useThemeFont('Lora:ital,wght@0,400;0,600;1,400')
const { c, cats, info, instagramUrl, instagramHandle, jump } = useMenuTheme(props)
</script>

<style scoped>
.m-konoba {
  container: menu / inline-size;
  --board: #1F2421; --chalk: #EDE8DD; --chalk-soft: rgba(237, 232, 221, 0.62); --ochre: #E3B04B; --terra: #D9774F; --wood: #5A3D27; --wood-dark: #3E2A1B;
  min-height: 100vh; min-height: 100dvh; color: var(--chalk); font-family: 'Lora', Georgia, serif;
  /* školska ploča: blage mrlje krede */
  background:
    radial-gradient(ellipse at 20% 10%, rgba(255, 255, 255, 0.05), transparent 45%),
    radial-gradient(ellipse at 85% 60%, rgba(255, 255, 255, 0.04), transparent 40%),
    radial-gradient(ellipse at 40% 95%, rgba(255, 255, 255, 0.035), transparent 45%),
    var(--board);
}
.is-preview { min-height: 100%; }
.m-konoba h1, .m-konoba h2, .m-konoba h3, .title { font-synthesis: weight; }

.hero { display: grid; justify-items: center; text-align: center; padding: 1.4rem 1.1rem 1.2rem; }
.frame { width: 100%; aspect-ratio: 16 / 10; padding: 9px; background: linear-gradient(135deg, #7A5638, var(--wood) 45%, var(--wood-dark)); border-radius: 6px; box-shadow: 0 14px 30px -14px rgba(0, 0, 0, 0.8), inset 0 0 0 2px rgba(0, 0, 0, 0.25); }
.frame img { width: 100%; height: 100%; object-fit: cover; border-radius: 2px; filter: saturate(0.9) contrast(1.05); }
.logo { width: 76px; height: 76px; object-fit: contain; margin-top: 1rem; }
.subtitle { margin-top: 1.1rem; font-size: 0.78rem; letter-spacing: 0.28em; text-transform: uppercase; color: var(--ochre); }
.title { margin-top: 0.2rem; font-family: 'Caveat', cursive; font-weight: 700; font-size: clamp(3rem, 15vw, 4.2rem); line-height: 0.95; }
.squiggle { width: 120px; height: 12px; margin-top: 0.2rem; color: var(--terra); }

.cat-nav { position: sticky; top: 0; z-index: 5; display: flex; gap: 0.2rem; overflow-x: auto; scrollbar-width: none; padding: 0.55rem 0.8rem; background: rgba(31, 36, 33, 0.96); border-bottom: 1px dashed rgba(237, 232, 221, 0.25); }
.cat-nav::-webkit-scrollbar { display: none; }
.cat-link { flex-shrink: 0; padding: 0.3rem 0.7rem; border: 0; background: none; color: var(--chalk); font-family: 'Caveat', cursive; font-size: 1.3rem; font-weight: 600; cursor: pointer; }
.cat-link:active { color: var(--ochre); }

.board { max-width: 640px; margin: 0 auto; padding: 0.5rem 1.2rem 1rem; }
.cat { padding-top: 1.8rem; scroll-margin-top: 3.4rem; }
.cat-title { font-family: 'Caveat', cursive; font-weight: 700; font-size: 2.3rem; line-height: 1; color: var(--ochre); padding-bottom: 0.3rem; border-bottom: 2px dashed rgba(227, 176, 75, 0.4); }
.cat-desc { margin-top: 0.4rem; font-style: italic; font-size: 0.86rem; color: var(--chalk-soft); }
.items { list-style: none; padding: 0; margin-top: 0.6rem; }
.item { display: flex; gap: 0.8rem; align-items: flex-start; padding: 0.75rem 0; }
.item-img { width: 62px; height: 62px; border-radius: 50%; object-fit: cover; flex-shrink: 0; border: 2px solid rgba(237, 232, 221, 0.7); }
.item-main { flex: 1; min-width: 0; }
.chef-note { display: inline-block; margin-bottom: 0.1rem; font-family: 'Caveat', cursive; font-size: 1.15rem; font-weight: 700; color: var(--terra); transform: rotate(-2deg); }
.item-row { display: flex; align-items: baseline; gap: 0.5rem; }
.item-name { font-weight: 600; font-size: 1.02rem; }
.item-name small { font-weight: 400; font-size: 0.78rem; color: var(--chalk-soft); }
.dots { flex: 1; min-width: 1rem; border-bottom: 2px dotted rgba(237, 232, 221, 0.35); transform: translateY(-4px); }
.item-price { font-family: 'Caveat', cursive; font-weight: 700; font-size: 1.45rem; line-height: 1; white-space: nowrap; }
.item-desc { margin-top: 0.15rem; font-style: italic; font-size: 0.84rem; line-height: 1.45; color: var(--chalk-soft); }
.item.is-chef .item-name { color: #fff; }
.item.is-off { opacity: 0.5; }
.item.is-off .item-name { text-decoration: line-through; }
.item.is-off .item-price { font-size: 1.1rem; color: var(--terra); }
.note { margin-top: 1.8rem; text-align: center; font-style: italic; font-size: 0.78rem; color: var(--chalk-soft); }

.wood { margin-top: 1.4rem; padding: 1.8rem 1.2rem 2.4rem; text-align: center; display: grid; gap: 0.35rem; font-size: 0.9rem; background: linear-gradient(180deg, var(--wood), var(--wood-dark)); color: #F3E6D4; }
.hours { font-family: 'Caveat', cursive; font-size: 1.5rem; font-weight: 700; color: var(--ochre); }
.wood a { color: #F3E6D4; }
.credit { margin-top: 1.2rem; font-family: 'Manrope', system-ui, sans-serif; font-size: 0.64rem; letter-spacing: 0.16em; text-transform: uppercase; color: rgba(243, 230, 212, 0.6) !important; text-decoration: none; }

/* ── Laptop i veliki ekrani (raspored po širini cjenika, ne prozora) ── */
@container menu (min-width: 900px) {
  .hero { max-width: 1160px; margin: 0 auto; padding: 2rem 2.5rem 1.6rem; }
  .frame { aspect-ratio: 21 / 8; padding: 12px; }
  .title { font-size: 5.6rem; }
  .squiggle { width: 180px; height: 16px; }
  .cat-nav { justify-content: safe center; padding: 0.6rem 2rem; }
  .cat-link { font-size: 1.5rem; }
  .board { max-width: 1160px; padding: 0.8rem 2.5rem 1rem; }
  .cat { padding-top: 2.8rem; scroll-margin-top: 4rem; }
  .cat-title { font-size: 2.9rem; }
  .items { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 4rem; margin-top: 0.8rem; }
  .item-img { width: 72px; height: 72px; }
  .wood { padding: 2.4rem 2rem 3rem; }
}
@media (hover: hover) { .cat-link:hover { color: var(--ochre); } }
</style>
