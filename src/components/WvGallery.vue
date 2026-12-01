<template>
  <div class="gallery">
    <ul class="gallery-grid" :class="`gallery-grid--${columns}`" role="list">
      <li v-for="(item, i) in items" :key="item.image.id || item.image.src" class="gallery-item" v-reveal="(i % 3) * 80">
        <button type="button" class="gallery-btn media hover-zoom" :aria-label="`Povećaj fotografiju: ${item.image.alt}`" @click="active = i">
          <WvImage :image="item.image" :sizes="sizes" />
          <span v-if="item.image.stock" class="badge-stock">Inspiracija</span>
        </button>
      </li>
    </ul>
    <WvLightbox v-model:index="active" :items="items" />
  </div>
</template>

<script setup>
import { ref } from 'vue'
import WvImage from './WvImage.vue'
import WvLightbox from './WvLightbox.vue'

defineProps({
  items: { type: Array, required: true }, // [{ image, caption? }]
  columns: { type: Number, default: 3 },
  sizes: { type: String, default: '(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 33vw' },
})

const active = ref(null)
</script>

<style scoped>
/* Editorijalni masonry raspored — slike zadržavaju svoje proporcije */
.gallery-grid { list-style: none; column-gap: clamp(0.75rem, 1.6vw, 1.25rem); }
.gallery-grid--3 { columns: 3; }
.gallery-grid--4 { columns: 4; }
.gallery-grid--2 { columns: 2; }
.gallery-item { break-inside: avoid; margin-bottom: clamp(0.75rem, 1.6vw, 1.25rem); }
.gallery-btn { display: block; width: 100%; padding: 0; border: 0; cursor: zoom-in; }
.gallery-btn :deep(img) { height: auto; }

@media (max-width: 1000px) { .gallery-grid--3, .gallery-grid--4 { columns: 2; } }
@media (max-width: 560px) {
  /* 2 stupca i na mobitelu — upola kraće skrolanje, klik otvara punu veličinu */
  .gallery-grid--3, .gallery-grid--4, .gallery-grid--2 { columns: 2; column-gap: 0.5rem; }
  .gallery-item { margin-bottom: 0.5rem; }
  .gallery-item :deep(.badge-stock) { left: 0.4rem; bottom: 0.4rem; font-size: 0.56rem; padding: 0.15rem 0.4rem; }
}
</style>
