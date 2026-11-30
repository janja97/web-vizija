<template>
  <section class="section process" :class="bg">
    <div class="container">
      <WvSectionHead eyebrow="Kako radimo" title="Od ideje <em>do realizacije.</em>" />
      <ol class="steps" role="list">
        <li v-for="(step, i) in processSteps" :key="step.title" class="step" v-reveal="i * 100">
          <span class="step-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="step-title">{{ step.title }}</h3>
          <p class="step-text">{{ step.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import WvSectionHead from './WvSectionHead.vue'
import { processSteps } from '../data/services'

defineProps({ bg: { type: String, default: '' } })
</script>

<style scoped>
.steps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; list-style: none; }
.step { border-top: 1px solid var(--line-strong); padding-top: 1.6rem; }
.step-num { font-family: var(--font-serif); font-size: 3.2rem; line-height: 1; color: var(--petrol); font-style: italic; }
.step-title { margin-top: 1.4rem; font-size: 1.45rem; line-height: 1.2; }
.step-text { margin-top: 0.8rem; color: var(--text-soft); font-size: 0.93rem; }
@media (max-width: 1000px) { .steps { grid-template-columns: repeat(2, 1fr); row-gap: 3rem; } }
@media (max-width: 560px) { .steps { grid-template-columns: 1fr; } }
</style>
