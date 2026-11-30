<template>
  <router-link to="/" class="wv-logo" :class="{ 'wv-logo--light': light }" aria-label="Web Vizija — početna">
    <svg class="logo-mark" viewBox="0 0 40 40" width="38" height="38" aria-hidden="true">
      <rect width="40" height="40" rx="2" :fill="light ? '#F4F1EB' : '#123D37'" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#A9C7BD" stroke-width="1.1" />
      <path d="M13.6 14.2 L20 27 L26.4 14.2" fill="none" :stroke="light ? '#123D37' : '#F4F1EB'" stroke-width="1.9" stroke-linejoin="miter" />
    </svg>
    <span class="logo-text">
      <span class="logo-name">Web Vizija</span>
      <span class="logo-tag">Creative Digital Studio</span>
    </span>
  </router-link>
</template>

<script setup>
defineProps({ light: { type: Boolean, default: false } })
</script>

<style scoped>
.wv-logo { display: inline-flex; align-items: center; gap: 0.75rem; text-decoration: none; color: var(--charcoal); }
.wv-logo--light { color: var(--ivory); }
.logo-mark { flex-shrink: 0; }
.logo-text { display: flex; flex-direction: column; line-height: 1; }
.logo-name { font-family: var(--font-serif); font-size: 1.4rem; font-weight: 400; letter-spacing: 0; }
.logo-tag { margin-top: 0.3rem; font-size: 0.58rem; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; opacity: 0.7; }
</style>
