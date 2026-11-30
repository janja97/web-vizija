<template>
  <div class="section-head" :class="[`section-head--${align}`, { 'section-head--split': $slots.aside }]">
    <div class="section-head-main" v-reveal>
      <p v-if="eyebrow" class="eyebrow">{{ eyebrow }}</p>
      <h2 class="h2 section-head-title" v-html="title"></h2>
      <p v-if="lead" class="lead section-head-lead">{{ lead }}</p>
    </div>
    <div v-if="$slots.aside" class="section-head-aside" v-reveal="120"><slot name="aside" /></div>
  </div>
</template>

<script setup>
defineProps({
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true }, // dopušten <em> za kurziv
  lead: { type: String, default: '' },
  align: { type: String, default: 'left' }, // left | center
})
</script>

<style scoped>
.section-head { margin-bottom: clamp(2.5rem, 5vw, 4.5rem); }
.section-head-title { margin-top: 1.1rem; max-width: 16em; }
.section-head-lead { margin-top: 1.4rem; }
.section-head--center { text-align: center; }
.section-head--center .section-head-title, .section-head--center .section-head-lead { margin-left: auto; margin-right: auto; }
.section-head--split { display: flex; justify-content: space-between; align-items: flex-end; gap: 2rem; flex-wrap: wrap; }
.section-head--split .section-head-main { flex: 1 1 520px; }
</style>
