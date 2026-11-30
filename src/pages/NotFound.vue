<template>
  <section class="not-found">
    <div class="container container--narrow">
      <p class="eyebrow">Greška 404</p>
      <h1 class="display nf-title">Ova stranica <em>ne postoji.</em></h1>
      <p class="lead nf-lead">Link je možda zastario ili je stranica premještena. Možda tražite nešto od ovoga:</p>
      <nav class="nf-links" aria-label="Predložene stranice">
        <router-link v-for="item in mainNav" :key="item.to" :to="item.to" class="link-arrow">{{ item.label }} <span class="arr">→</span></router-link>
      </nav>
    </div>
  </section>
</template>

<script setup>
import { mainNav } from '../data/site'
</script>

<style scoped>
.not-found { min-height: 80vh; padding: calc(var(--header-h) + var(--section)) 0 var(--section); }
.nf-title { margin-top: 1.4rem; }
.nf-lead { margin-top: 1.6rem; }
.nf-links { display: flex; flex-wrap: wrap; gap: 1rem 2rem; margin-top: 2.4rem; }
</style>
