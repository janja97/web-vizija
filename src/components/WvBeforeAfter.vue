<template>
  <div class="ba" :style="{ '--pos': `${pos}%`, aspectRatio: after.ratio || 1.6 }">
    <WvImage :image="after" :alt="after.alt" sizes="(max-width: 1000px) 100vw, 1000px" position="top center" class="ba-img" />
    <div class="ba-before" aria-hidden="true">
      <WvImage :image="before" :alt="before.alt" sizes="(max-width: 1000px) 100vw, 1000px" position="top center" class="ba-img" />
    </div>
    <span class="ba-tag ba-tag--before">Prije</span>
    <span class="ba-tag ba-tag--after">Poslije</span>
    <div class="ba-handle" aria-hidden="true"><span>⇆</span></div>
    <input
      v-model.number="pos"
      class="ba-range"
      type="range"
      min="0"
      max="100"
      step="1"
      aria-label="Usporedba stare i nove web stranice: pomaknite lijevo za novu, desno za staru"
    />
  </div>
</template>

<script setup>
// Klizač „prije i poslije”: stara stranica lijevo od crte, nova desno.
import { ref } from 'vue'
import WvImage from './WvImage.vue'

defineProps({
  before: { type: Object, required: true },
  after: { type: Object, required: true },
})
const pos = ref(50)
</script>

<style scoped>
.ba { position: relative; overflow: hidden; background: var(--white); border: 1px solid var(--line); user-select: none; }
.ba :deep(.ba-img) { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.ba-before { position: absolute; inset: 0; clip-path: inset(0 calc(100% - var(--pos)) 0 0); }
.ba-handle {
  position: absolute; top: 0; bottom: 0; left: var(--pos); width: 2px; margin-left: -1px;
  background: var(--white); box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.15); pointer-events: none;
}
.ba-handle span {
  position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%);
  display: grid; place-items: center; width: 44px; height: 44px; border-radius: 50%;
  background: var(--petrol); color: var(--ivory); font-size: 1.1rem; box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}
.ba-tag {
  position: absolute; top: 1rem; padding: 0.35rem 0.7rem; font-size: 0.7rem; font-weight: 600;
  letter-spacing: 0.14em; text-transform: uppercase; background: rgba(36, 39, 37, 0.78); color: var(--ivory); pointer-events: none;
}
.ba-tag--before { left: 1rem; }
.ba-tag--after { right: 1rem; background: var(--petrol); }
.ba-range { position: absolute; inset: 0; width: 100%; height: 100%; margin: 0; opacity: 0; cursor: ew-resize; }
.ba:has(.ba-range:focus-visible) .ba-handle span { outline: 2px solid var(--muted-green); outline-offset: 2px; }
</style>
