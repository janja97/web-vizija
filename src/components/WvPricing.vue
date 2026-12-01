<template>
  <div class="pricing">
    <div class="pricing-grid" :class="`cols-${plans.length}`">
      <article
        v-for="(plan, i) in plans"
        :key="plan.name"
        class="plan"
        :class="{ 'plan--recommended': plan.recommended }"
        v-reveal="i * 90"
      >
        <p v-if="plan.recommended" class="plan-badge">Preporučeno</p>
        <h3 class="plan-name">{{ plan.name }}</h3>
        <p class="plan-summary">{{ plan.summary }}</p>
        <p class="plan-price">
          <span v-if="plan.from" class="plan-from">od</span>
          <span class="plan-amount">{{ formatNumber(plan.price) }} €</span>
          <span v-if="plan.period === 'month'" class="plan-period">/ mjesečno</span>
        </p>
        <p class="plan-bam">≈ {{ toBam(plan.price) }} KM{{ plan.period === 'month' ? ' mjesečno' : '' }}</p>
        <ul class="plan-features" role="list">
          <li v-for="f in plan.features" :key="f">{{ f }}</li>
        </ul>
        <router-link
          :to="{ path: '/kontakt', query: { usluga: plan.serviceKey || serviceKey, paket: plan.name } }"
          class="btn plan-cta"
          :class="plan.recommended ? 'btn--light' : 'btn--ghost'"
        >Zatraži ponudu</router-link>
      </article>
    </div>
    <p v-if="note" class="pricing-note">{{ note }}</p>
  </div>
</template>

<script setup>
import { formatNumber, toBam } from '../utils/image'

defineProps({
  plans: { type: Array, required: true },
  serviceKey: { type: String, default: 'other' },
  note: { type: String, default: '' },
})
</script>

<style scoped>
.pricing-grid { display: grid; gap: 1px; background: var(--line); border: 1px solid var(--line); }
.pricing-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
.pricing-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
.pricing-grid.cols-1 { grid-template-columns: minmax(0, 520px); background: transparent; border: 0; }

.plan { position: relative; display: flex; flex-direction: column; padding: clamp(2rem, 3.2vw, 2.8rem); background: var(--white); }
.plan--recommended { background: var(--petrol); color: var(--ivory); }
.plan-badge {
  position: absolute; top: 1.4rem; right: 1.4rem;
  font-size: 0.64rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted-green);
}
.plan-name { font-size: 1.9rem; }
.plan-summary { margin-top: 0.6rem; font-size: 0.9rem; color: var(--text-soft); min-height: 3em; }
.plan--recommended .plan-summary { color: var(--on-dark-soft); }

.plan-price { display: flex; align-items: baseline; gap: 0.45rem; margin-top: 1.8rem; }
.plan-from { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.12em; }
.plan-amount { font-family: var(--font-serif); font-size: clamp(2.8rem, 4.4vw, 3.6rem); line-height: 1; font-weight: 400; }
.plan-period { font-size: 0.85rem; color: var(--text-soft); }
.plan--recommended .plan-period { color: var(--on-dark-soft); }
.plan-bam { margin-top: 0.35rem; font-size: 0.78rem; color: var(--text-faint); }
.plan--recommended .plan-bam { color: var(--on-dark-soft); }

.plan-features { list-style: none; margin: 1.8rem 0 2.2rem; padding-top: 1.6rem; border-top: 1px solid var(--line); display: grid; gap: 0.7rem; font-size: 0.92rem; }
.plan--recommended .plan-features { border-top-color: var(--line-dark); }
.plan-features li { position: relative; padding-left: 1.5rem; }
.plan-features li::before { content: ''; position: absolute; left: 0; top: 0.72em; width: 0.8rem; height: 1px; background: var(--petrol); }
.plan--recommended .plan-features li::before { background: var(--muted-green); }
.plan-cta { margin-top: auto; width: 100%; }

.pricing-note { margin-top: 1.6rem; max-width: 52rem; font-size: 0.85rem; color: var(--text-soft); line-height: 1.7; }

@media (max-width: 900px) {
  .pricing-grid.cols-3, .pricing-grid.cols-2 { grid-template-columns: 1fr; }
  .plan-summary { min-height: 0; }
  /* preporučeni paket prvi — ne zakopan u sredini dugog popisa */
  .plan--recommended { order: -1; }
  .plan { padding: 1.6rem 1.25rem; }
  .plan-badge { top: 1rem; right: 1rem; }
}
</style>
