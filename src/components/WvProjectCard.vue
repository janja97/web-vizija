<template>
  <article class="project-card hover-zoom">
    <router-link :to="`/portfolio/${project.slug}`" class="project-link" :aria-label="`${project.title} — pogledaj projekt`">
      <div class="browser">
        <div class="browser-bar" aria-hidden="true"><span></span><span></span><span></span></div>
        <div class="media browser-screen">
          <WvImage :image="project.cover" :sizes="sizes" :position="project.coverPosition || 'top center'" />
        </div>
      </div>
    </router-link>
    <div class="project-meta">
      <p class="project-label">{{ project.label }}</p>
      <h3 class="project-title"><router-link :to="`/portfolio/${project.slug}`">{{ project.title }}</router-link></h3>
      <p v-if="showSummary" class="project-summary">{{ project.summary }}</p>
    </div>
  </article>
</template>

<script setup>
import WvImage from './WvImage.vue'

defineProps({
  project: { type: Object, required: true },
  sizes: { type: String, default: '(max-width: 700px) 100vw, 50vw' },
  showSummary: { type: Boolean, default: true },
})
</script>

<style scoped>
.project-link { display: block; text-decoration: none; }
.browser { background: var(--white); border: 1px solid var(--line); box-shadow: 0 30px 60px -40px rgba(18, 61, 55, 0.45); }
.browser-bar { display: flex; gap: 6px; padding: 10px 12px; border-bottom: 1px solid var(--line); }
.browser-bar span { width: 8px; height: 8px; border-radius: 50%; background: var(--sand); }
.browser-screen { aspect-ratio: 16 / 10; }
.browser-screen :deep(img) { object-position: top center; }
.project-meta { padding-top: 1.3rem; }
.project-label { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.16em; text-transform: uppercase; color: var(--petrol); }
.project-title { margin-top: 0.5rem; font-size: 1.8rem; }
.project-title a { text-decoration: none; }
.project-title a:hover { text-decoration: underline; text-underline-offset: 4px; text-decoration-thickness: 1px; }
.project-summary { margin-top: 0.5rem; color: var(--text-soft); font-size: 0.93rem; max-width: 34rem; }
</style>
