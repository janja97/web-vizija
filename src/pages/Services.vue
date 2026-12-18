<template>
  <WvPageHero
    eyebrow="Usluge"
    title="Sve što vašem brendu treba <em>na jednom mjestu.</em>"
    lead="Tri područja koja se nadopunjuju: digitalna rješenja, fotografija i sadržaj. Možete uzeti jedno ili sve — uvijek s istim ljudima."
    :crumbs="[{ name: 'Usluge', path: '/usluge' }]"
  >
    <template #actions>
      <router-link to="/kontakt" class="btn btn--primary">Zatraži ponudu <span class="arr">→</span></router-link>
      <router-link to="/cjenik" class="btn btn--ghost">Cjenik</router-link>
    </template>
  </WvPageHero>

  <section
    v-for="(g, i) in serviceGroups" :key="g.key" :id="g.key"
    class="section" :class="i === 0 ? 'bg-petrol on-dark' : i === 1 ? 'bg-white' : ''"
  >
    <div class="container grp">
      <div class="grp-head" v-reveal>
        <p class="eyebrow">{{ g.eyebrow }}</p>
        <h2 class="h2 grp-title">{{ g.title }}</h2>
        <p class="lead grp-lead">{{ g.lead }}</p>
        <router-link :to="g.to" class="link-arrow grp-link">Detaljno o usluzi <span class="arr">→</span></router-link>
      </div>
      <ul class="grp-items" role="list">
        <li v-for="(it, j) in g.items" :key="it.label" v-reveal="j * 80">
          <router-link :to="it.to" class="item">
            <span class="item-num">{{ String(j + 1).padStart(2, '0') }}</span>
            <span class="item-body">
              <strong class="item-title">{{ it.label }}</strong>
              <span class="item-text">{{ it.text }}</span>
            </span>
            <span class="item-arr" aria-hidden="true">→</span>
          </router-link>
        </li>
      </ul>
    </div>
  </section>

  <WvCtaBand title="Niste sigurni što <em>vam treba?</em>" lead="Opišite nam svoj posao u nekoliko rečenica — predložit ćemo rješenje i okvirnu cijenu, besplatno i bez obveze." />
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { serviceGroups } from '../data/services'
</script>

<style scoped>
.grp { display: grid; grid-template-columns: 5fr 7fr; gap: clamp(2.5rem, 6vw, 6rem); align-items: start; }
.grp-head { position: sticky; top: calc(var(--header-h) + 2rem); }
.grp-title { margin-top: 1.1rem; }
.grp-lead { margin-top: 1.2rem; }
.grp-link { margin-top: 2rem; }

.grp-items { list-style: none; padding: 0; margin: 0; border-top: 1px solid var(--line); }
.on-dark .grp-items, .on-dark .grp-items li { border-color: var(--line-dark); }
.grp-items li { border-bottom: 1px solid var(--line); }
.item {
  display: grid; grid-template-columns: 3rem 1fr auto; gap: 1rem; align-items: baseline;
  padding: clamp(1.3rem, 2.5vw, 1.9rem) 0; color: inherit; text-decoration: none;
  transition: padding var(--t-fast);
}
.item:hover { padding-left: 0.6rem; }
.item-num { font-family: var(--font-serif); font-size: 1.1rem; color: var(--terracotta); }
.on-dark .item-num { color: var(--muted-green); }
.item-body { display: flex; flex-direction: column; gap: 0.35rem; }
.item-title { font-family: var(--font-serif); font-weight: 400; font-size: clamp(1.4rem, 2.2vw, 1.85rem); line-height: 1.2; }
.item-text { color: var(--text-soft); }
.on-dark .item-text { color: var(--on-dark-soft); }
.item-arr { opacity: 0.4; transition: opacity var(--t-fast), transform var(--t-fast); }
.item:hover .item-arr { opacity: 1; transform: translateX(4px); }

@media (max-width: 900px) {
  .grp { grid-template-columns: 1fr; }
  .grp-head { position: static; }
}
</style>
