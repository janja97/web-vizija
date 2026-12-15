<template>
  <router-link to="/" class="wv-logo" :class="{ 'wv-logo--light': light }" aria-label="Web Vizija — početna">
    <!-- Znak "Kristal": V izbrušen u plohe; jedna boja u tri tona + terracotta ploha -->
    <svg class="logo-mark" viewBox="7 9 50 47" width="40" height="38" aria-hidden="true">
      <path d="M7 11 H21 L32 33 Z" fill="#C2643A" />
      <path d="M7 11 L32 33 L32 54 Z" :fill="fg" fill-opacity="0.7" />
      <path d="M57 11 H43 L32 33 Z" :fill="fg" fill-opacity="0.45" />
      <path d="M57 11 L32 33 L32 54 Z" :fill="fg" fill-opacity="0.88" />
    </svg>
    <span class="logo-text">
      <span class="logo-name">Web Vizija</span>
      <span class="logo-tag">Creative Digital Studio</span>
    </span>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ light: { type: Boolean, default: false } })
const fg = computed(() => (props.light ? '#F4F1EB' : '#123D37'))
</script>

<style scoped>
.wv-logo { display: inline-flex; align-items: center; gap: 0.75rem; text-decoration: none; color: var(--charcoal); }
.wv-logo--light { color: var(--ivory); }
.logo-mark { flex-shrink: 0; }
.logo-text { display: flex; flex-direction: column; line-height: 1; }
.logo-name { font-family: var(--font-serif); font-size: 1.4rem; font-weight: 400; letter-spacing: 0; }
.logo-tag { margin-top: 0.3rem; font-size: 0.58rem; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; opacity: 0.7; }
</style>
