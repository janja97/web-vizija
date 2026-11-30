<template>
  <section class="page-hero" :class="{ 'page-hero--image': image }">
    <div class="container page-hero-grid">
      <div class="page-hero-text">
        <nav v-if="crumbs.length" class="crumbs" aria-label="Putanja">
          <router-link to="/">Početna</router-link>
          <template v-for="(c, i) in crumbs" :key="c.path">
            <span aria-hidden="true">/</span>
            <router-link v-if="i < crumbs.length - 1" :to="c.path">{{ c.name }}</router-link>
            <span v-else aria-current="page">{{ c.name }}</span>
          </template>
        </nav>
        <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
        <h1 class="h1 page-hero-title" v-html="title" />
        <p v-if="lead" class="lead page-hero-lead">{{ lead }}</p>
        <div v-if="$slots.actions" class="page-hero-actions"><slot name="actions" /></div>
      </div>
      <div v-if="image" class="page-hero-media media">
        <WvImage :image="image" eager sizes="(max-width: 900px) 100vw, 45vw" />
        <span v-if="image.stock" class="badge-stock">Ilustracija</span>
      </div>
    </div>
  </section>
</template>

<script setup>
import WvImage from './WvImage.vue'

defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' },
  image: { type: Object, default: null },
  crumbs: { type: Array, default: () => [] }, // [{ name, path }] bez početne
})
</script>

<style scoped>
.page-hero { padding: calc(var(--header-h) + clamp(3rem, 7vw, 6rem)) 0 clamp(3.5rem, 7vw, 6rem); }
.page-hero-grid { display: grid; gap: clamp(2.5rem, 5vw, 5rem); align-items: end; }
.page-hero--image .page-hero-grid { grid-template-columns: 1.05fr 0.95fr; }
.page-hero-title { margin-top: 1.4rem; max-width: 13em; }
.page-hero-lead { margin-top: 1.6rem; }
.page-hero-actions { display: flex; flex-wrap: wrap; gap: 0.9rem; margin-top: 2.4rem; }
.page-hero-media { aspect-ratio: 4 / 5; max-height: 640px; }

.crumbs { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-bottom: 2rem; font-size: 0.78rem; color: var(--text-faint); }
.crumbs a { color: var(--text-soft); text-decoration: none; }
.crumbs a:hover { color: var(--petrol); text-decoration: underline; }

@media (max-width: 900px) {
  .page-hero--image .page-hero-grid { grid-template-columns: 1fr; }
  .page-hero-media { aspect-ratio: 4 / 3; }
}
</style>
