<template>
  <Transition name="lb">
    <div
      v-if="index !== null"
      ref="root"
      class="lightbox"
      role="dialog"
      aria-modal="true"
      :aria-label="`Fotografija ${index + 1} od ${items.length}`"
      @click.self="close"
      @touchstart.passive="onTouchStart"
      @touchend.passive="onTouchEnd"
    >
      <button ref="closeBtn" class="lb-btn lb-close" type="button" aria-label="Zatvori" @click="close">✕</button>
      <button v-if="items.length > 1" class="lb-btn lb-prev" type="button" aria-label="Prethodna fotografija" @click="go(-1)">←</button>

      <figure class="lb-figure">
        <img :key="current.image.id || current.image.src" :src="imageUrl(current.image, 2000)" :alt="current.image.alt" />
        <figcaption>
          <span>{{ current.caption || current.image.alt }}</span>
          <span v-if="current.image.stock" class="lb-stock">Ilustrativna fotografija · Pexels</span>
          <span class="lb-count">{{ index + 1 }} / {{ items.length }}</span>
          <a v-if="current.download" :href="current.download" class="lb-dl" download>Preuzmi original ↓</a>
        </figcaption>
      </figure>

      <button v-if="items.length > 1" class="lb-btn lb-next" type="button" aria-label="Sljedeća fotografija" @click="go(1)">→</button>
    </div>
  </Transition>
</template>

<script setup>
import { computed, nextTick, onUnmounted, ref, watch } from 'vue'
import { imageUrl } from '../utils/image'

const props = defineProps({
  items: { type: Array, required: true }, // [{ image, caption?, download? }]
  index: { type: Number, default: null },
})
const emit = defineEmits(['update:index'])

const root = ref(null)
const closeBtn = ref(null)
let lastFocus = null
let touchX = 0

const current = computed(() => props.items[props.index] ?? props.items[0])

function close() { emit('update:index', null) }
function go(step) { emit('update:index', (props.index + step + props.items.length) % props.items.length) }

function onKey(e) {
  if (e.key === 'Escape') close()
  else if (e.key === 'ArrowRight') go(1)
  else if (e.key === 'ArrowLeft') go(-1)
  else if (e.key === 'Tab' && root.value) {
    // zadrži fokus unutar lightboxa
    const f = [...root.value.querySelectorAll('button')]
    const first = f[0], last = f[f.length - 1]
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
  }
}
function onTouchStart(e) { touchX = e.changedTouches[0].clientX }
function onTouchEnd(e) {
  const dx = e.changedTouches[0].clientX - touchX
  if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1)
}

watch(() => props.index, async (val, old) => {
  if (val !== null && old === null) {
    lastFocus = document.activeElement
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    await nextTick()
    closeBtn.value?.focus()
  } else if (val === null && old !== null) {
    document.documentElement.style.overflow = ''
    window.removeEventListener('keydown', onKey)
    lastFocus?.focus?.()
  }
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  if (props.index !== null) document.documentElement.style.overflow = ''
})
</script>

<style scoped>
.lightbox {
  position: fixed; inset: 0; z-index: 300;
  display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 1rem;
  padding: 4.5rem clamp(0.5rem, 3vw, 2rem) 2rem;
  background: rgba(18, 22, 20, 0.94);
}
.lb-figure { margin: 0; display: flex; flex-direction: column; align-items: center; min-width: 0; height: 100%; justify-content: center; }
.lb-figure img { max-width: 100%; max-height: calc(100vh - 10rem); width: auto; object-fit: contain; animation: lb-in 0.5s var(--ease); }
.lb-figure figcaption {
  display: flex; flex-wrap: wrap; justify-content: center; gap: 0.4rem 1.2rem; margin-top: 1rem;
  color: rgba(244, 241, 235, 0.75); font-size: 0.82rem; text-align: center; max-width: 60ch;
}
.lb-stock { color: var(--muted-green); }
.lb-count { letter-spacing: 0.12em; }
.lb-dl { color: var(--ivory); font-weight: 600; text-underline-offset: 3px; }
.lb-btn {
  width: 48px; height: 48px; border: 1px solid rgba(244, 241, 235, 0.25); background: transparent; color: var(--ivory);
  font-size: 1.1rem; cursor: pointer; border-radius: 50%; transition: background var(--t-fast), border-color var(--t-fast);
}
.lb-btn:hover { background: rgba(244, 241, 235, 0.1); border-color: var(--ivory); }
.lb-close { position: absolute; top: 1rem; right: 1rem; }

@keyframes lb-in { from { opacity: 0; transform: scale(0.985); } to { opacity: 1; transform: none; } }
.lb-enter-active, .lb-leave-active { transition: opacity 0.3s var(--ease); }
.lb-enter-from, .lb-leave-to { opacity: 0; }

@media (max-width: 640px) {
  .lightbox { grid-template-columns: 1fr; padding-top: 4rem; }
  .lb-prev, .lb-next { position: absolute; bottom: 1.25rem; }
  .lb-prev { left: 1.25rem; }
  .lb-next { right: 1.25rem; }
  .lb-figure figcaption { padding-bottom: 3.5rem; }
}
</style>
