<template>
  <img
    :src="imageUrl(image, fallbackWidth)"
    :srcset="imageSrcset(image)"
    :sizes="imageSrcset(image) ? sizes : undefined"
    :alt="alt ?? image.alt"
    :width="width"
    :height="height"
    :loading="eager ? 'eager' : 'lazy'"
    :fetchpriority="eager && !lowPriority ? 'high' : undefined"
    decoding="async"
    :style="position ? { objectPosition: position } : undefined"
  />
</template>

<script setup>
// Responzivna slika iz registra (src/data/images.js).
import { computed } from 'vue'
import { imageUrl, imageSrcset } from '../utils/image'

const props = defineProps({
  image: { type: Object, required: true },
  sizes: { type: String, default: '100vw' },
  eager: { type: Boolean, default: false },
  // fetchpriority="high" ima smisla samo za jednu (LCP) sliku po stranici; low-priority ga isključuje
  lowPriority: { type: Boolean, default: false },
  alt: { type: String, default: undefined },
  position: { type: String, default: undefined },
  fallbackWidth: { type: Number, default: 1200 },
})

// Intrinzične dimenzije sprječavaju pomicanje sadržaja (CLS)
const width = 1200
const height = computed(() => Math.round(width / (props.image.ratio || 1.5)))
</script>
