<template>
  <div class="m-med" :class="{ 'is-preview': preview }">
    <header class="hero">
      <div v-if="c.cover" class="arch"><img :src="publicImageUrl(c.cover)" alt="" /></div>
      <img v-if="c.logo" class="logo" :src="publicImageUrl(c.logo)" :alt="c.title || menu.name" />
      <p v-if="c.subtitle" class="subtitle">{{ c.subtitle }}</p>
      <component :is="preview ? 'p' : 'h1'" class="title">{{ c.title || menu.name }}</component>
      <span class="wave" aria-hidden="true">〰〰〰</span>
    </header>

    <nav v-if="cats.length > 1" class="cat-nav" aria-label="Kategorije">
      <button v-for="cat in cats" :key="cat.id" type="button" class="cat-link" @click="jump(cat.id)">{{ cat.name }}</button>
    </nav>

    <main class="paper">
      <section v-for="cat in cats" :id="`cat-${cat.id}`" :key="cat.id" class="cat">
        <h2 class="cat-title"><span aria-hidden="true">❦</span>{{ cat.name }}<span aria-hidden="true" class="flip">❦</span></h2>
        <p v-if="cat.description" class="cat-desc">{{ cat.description }}</p>
        <ul class="items" role="list">
          <li v-for="it in cat.items" :key="it.id" class="item" :class="{ 'is-off': !it.available }">
            <img v-if="it.image" class="item-img" :src="publicImageUrl(it.image)" :alt="it.name" loading="lazy" />
            <h3 class="item-name">{{ it.name }}<small v-if="it.size"> · {{ it.size }}</small></h3>
            <p v-if="it.description" class="item-desc">{{ it.description }}</p>
            <p class="item-price">{{ it.available ? formatPrice(it.price, c.currency) : 'Trenutno nije dostupno' }}</p>
          </li>
        </ul>
      </section>
      <p v-if="c.note" class="note">{{ c.note }}</p>
    </main>

    <footer class="info">
      <p v-if="info.hours" class="info-hours">{{ info.hours }}</p>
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
useThemeFont('Lora:ital,wght@0,400;0,600;1,400')
const { c, cats, info, instagramUrl, instagramHandle, jump } = useMenuTheme(props)
</script>

<style scoped>
.m-med {
  container: menu / inline-size;
  --bg: #F3EEE4; --paper: #FFFDF8; --navy: #1F3A5F; --terra: #C2643A; --olive: #7A8450; --soft: #6E6A60; --line: rgba(31, 58, 95, 0.18);
  min-height: 100vh; min-height: 100dvh; background: var(--bg); color: var(--navy);
  font-family: 'Lora', Georgia, serif;
}
.is-preview { min-height: 100%; }
.m-med h1, .m-med h2, .m-med h3 { font-family: inherit; font-synthesis: weight; }

.hero { display: grid; justify-items: center; gap: 0.35rem; padding: 2rem 1.25rem 1.4rem; text-align: center; }
.arch { width: min(78%, 300px); aspect-ratio: 3 / 3.6; margin-bottom: 1.1rem; overflow: hidden; border-radius: 999px 999px 6px 6px; border: 6px solid var(--paper); box-shadow: 0 0 0 1px var(--line), 0 24px 40px -26px rgba(31, 58, 95, 0.6); }
.arch img { width: 100%; height: 100%; object-fit: cover; }
.logo { width: 72px; height: 72px; object-fit: contain; }
.subtitle { font-style: italic; color: var(--terra); font-size: 1rem; }
.title { font-weight: 600; font-size: clamp(2.1rem, 10vw, 3rem); line-height: 1.05; letter-spacing: 0.01em; }
.wave { color: var(--olive); letter-spacing: -0.1em; font-size: 1.1rem; margin-top: 0.3rem; }

.cat-nav { position: sticky; top: 0; z-index: 5; display: flex; justify-content: safe center; gap: 0.2rem; overflow-x: auto; scrollbar-width: none; padding: 0.55rem 0.8rem; background: var(--navy); }
.cat-nav::-webkit-scrollbar { display: none; }
.cat-link { flex-shrink: 0; padding: 0.4rem 0.8rem; border: 0; background: none; color: #F3EEE4; font: inherit; font-size: 0.9rem; font-style: italic; cursor: pointer; }
.cat-link:active { color: #F2B58E; }

.paper { max-width: 620px; margin: 1.2rem auto 0; padding: 0.6rem 1.4rem 1.6rem; background: var(--paper); outline: 1px solid var(--line); outline-offset: -10px; box-shadow: 0 1px 0 var(--line); }
@media (min-width: 660px) { .paper { margin-top: 1.6rem; } }
.cat { padding: 1.8rem 0 0.4rem; text-align: center; scroll-margin-top: 3.2rem; }
.cat-title { display: inline-flex; align-items: center; gap: 0.7rem; font-weight: 600; font-size: 1.15rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--terra); }
.cat-title span { color: var(--olive); font-size: 1rem; letter-spacing: 0; }
.cat-title .flip { transform: scaleX(-1); }
.cat-desc { margin-top: 0.3rem; font-style: italic; color: var(--soft); font-size: 0.86rem; }
.items { list-style: none; padding: 0; margin-top: 0.8rem; }
.item { padding: 0.9rem 0.5rem; display: grid; justify-items: center; gap: 0.15rem; }
.item + .item { border-top: 1px dashed var(--line); }
.item-img { width: 84px; height: 84px; object-fit: cover; border-radius: 50%; margin-bottom: 0.4rem; border: 3px solid var(--bg); }
.item-name { font-weight: 600; font-size: 1.08rem; }
.item-name small { font-weight: 400; font-size: 0.8rem; color: var(--soft); }
.item-desc { font-style: italic; font-size: 0.86rem; color: var(--soft); max-width: 30em; }
.item-price { margin-top: 0.15rem; font-family: 'Manrope', system-ui, sans-serif; font-weight: 700; font-size: 0.95rem; color: var(--terra); letter-spacing: 0.04em; }
.item.is-off { opacity: 0.55; }
.item.is-off .item-price { font-weight: 500; font-style: italic; font-family: inherit; font-size: 0.82rem; color: var(--soft); }
.note { margin-top: 1.4rem; text-align: center; font-size: 0.78rem; font-style: italic; color: var(--soft); }

.info { max-width: 620px; margin: 0 auto; padding: 2rem 1.25rem 2.6rem; text-align: center; display: grid; gap: 0.35rem; font-size: 0.9rem; color: var(--navy); }
.info-hours { font-style: italic; color: var(--terra); font-size: 1rem; }
.info a { color: var(--navy); }
.credit { margin-top: 1.4rem; font-family: 'Manrope', system-ui, sans-serif; font-size: 0.66rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--soft) !important; text-decoration: none; }

/* ── Laptop i veliki ekrani (raspored po širini cjenika, ne prozora) ── */
@container menu (min-width: 900px) {
  .hero { padding: 3rem 2rem 2rem; }
  .arch { width: 320px; }
  .title { font-size: 3.8rem; }
  .cat-link { font-size: 1rem; padding: 0.45rem 1rem; }
  .paper { max-width: 1060px; margin-top: 2rem; padding: 1.4rem 3rem 2.4rem; outline-offset: -14px; }
  .cat { padding-top: 2.4rem; scroll-margin-top: 4rem; }
  .cat-title { font-size: 1.3rem; }
  .items { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 3rem; margin-top: 1rem; }
  .item + .item { border-top: 0; }
  .item { border-bottom: 1px dashed var(--line); }
  .info { max-width: 1060px; }
}
@media (hover: hover) { .cat-link:hover { color: #F2B58E; } }
</style>
