<template>
  <a href="#main" class="skip-link">Preskoči na sadržaj</a>
  <WvHeader />
  <main id="main">
    <router-view />
  </main>
  <WvFooter />
</template>

<script setup>
import WvHeader from './components/WvHeader.vue'
import WvFooter from './components/WvFooter.vue'
import { useSeoMeta } from './composables/useSeoMeta'

useSeoMeta()
</script>
