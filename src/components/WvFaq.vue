<template>
  <section class="section wv-faq" :class="bg">
    <div class="container faq-grid">
      <WvSectionHead eyebrow="Česta pitanja" :title="title" />
      <div class="faq-list">
        <details v-for="item in items" :key="item.q" class="faq-item">
          <summary><span>{{ item.q }}</span><span class="faq-icon" aria-hidden="true"></span></summary>
          <p>{{ item.a }}</p>
        </details>
      </div>
    </div>
  </section>
</template>

<script setup>
import WvSectionHead from './WvSectionHead.vue'

defineProps({
  items: { type: Array, required: true },
  title: { type: String, default: 'Odgovori na <em>najčešća</em> pitanja' },
  bg: { type: String, default: '' },
})
</script>

<style scoped>
.faq-grid { display: grid; grid-template-columns: 0.8fr 1.2fr; gap: clamp(2rem, 6vw, 6rem); align-items: start; }
.faq-list { border-top: 1px solid var(--line-strong); }
.faq-item { border-bottom: 1px solid var(--line); }
.faq-item summary {
  display: flex; justify-content: space-between; align-items: center; gap: 1.5rem;
  padding: 1.5rem 0; cursor: pointer; list-style: none;
  font-family: var(--font-serif); font-size: clamp(1.2rem, 1.7vw, 1.45rem); line-height: 1.3;
}
.faq-item summary::-webkit-details-marker { display: none; }
.faq-icon { position: relative; flex-shrink: 0; width: 14px; height: 14px; }
.faq-icon::before, .faq-icon::after { content: ''; position: absolute; left: 0; right: 0; top: 50%; height: 1px; background: var(--charcoal); transition: transform var(--t-fast); }
.faq-icon::after { transform: rotate(90deg); }
.faq-item[open] .faq-icon::after { transform: rotate(0deg); }
.faq-item p { padding: 0 3rem 1.6rem 0; color: var(--text-soft); max-width: 44rem; }

@media (max-width: 900px) {
  .faq-grid { grid-template-columns: 1fr; }
  .faq-grid :deep(.section-head) { margin-bottom: 0; }
  .faq-item p { padding-right: 0; }
}
</style>
