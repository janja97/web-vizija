<template>
  <template v-if="!route.meta.bare">
    <a href="#main" class="skip-link">Preskoči na sadržaj</a>
    <WvHeader />
    <main id="main">
      <router-view />
    </main>
    <WvFooter />
    <WvMobileBar />
  </template>
  <!-- Admin i galerija za klijente: bez javnog zaglavlja i podnožja -->
  <router-view v-else />
</template>

<script setup>
import { useRoute } from 'vue-router'
import WvHeader from './components/WvHeader.vue'
import WvFooter from './components/WvFooter.vue'
import WvMobileBar from './components/WvMobileBar.vue'
import { useSeoMeta } from './composables/useSeoMeta'

const route = useRoute()
useSeoMeta()
</script>
