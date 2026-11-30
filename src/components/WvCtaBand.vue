<template>
  <section class="section cta-band">
    <div class="container cta-inner" v-reveal>
      <p class="eyebrow">Započnimo</p>
      <h2 class="display cta-title" v-html="title" />
      <p class="lead cta-lead">{{ lead }}</p>
      <div class="cta-actions">
        <router-link :to="to" class="btn btn--primary">{{ button }} <span class="arr">→</span></router-link>
        <a :href="`mailto:${site.email}`" class="link-arrow cta-mail">{{ site.email }}</a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { site } from '../data/site'

defineProps({
  title: { type: String, default: 'Imate ideju? <em>Pretvorimo je</em> u nešto što se vidi.' },
  lead: { type: String, default: 'Javite nam se s nekoliko rečenica o svom projektu — prvi razgovor i okvirna ponuda su besplatni i bez obveze.' },
  button: { type: String, default: 'Započnimo suradnju' },
  to: { type: [String, Object], default: '/kontakt' },
})
</script>

<style scoped>
.cta-band { background: var(--sand-soft); }
.cta-inner { text-align: center; }
.cta-title { margin: 1.5rem auto 0; max-width: 12em; }
.cta-lead { margin: 1.8rem auto 0; }
.cta-mail { text-transform: none; letter-spacing: 0.02em; font-size: 0.92rem; }
.cta-actions { display: flex; flex-wrap: wrap; justify-content: center; align-items: center; gap: 1.2rem 2rem; margin-top: 2.6rem; }
</style>
