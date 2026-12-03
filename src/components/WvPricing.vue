<template>
  <div class="pricing">
    <div class="pricing-grid" :class="`cols-${main.length}`">
      <article
        v-for="(plan, i) in main"
        :key="plan.id || plan.name"
        class="plan"
        :class="{ 'plan--recommended': plan.recommended }"
        v-reveal="i * 90"
      >
        <p v-if="plan.recommended" class="plan-badge">Najčešće biran</p>
        <h3 class="plan-name">{{ plan.name }}</h3>
        <p class="plan-summary">{{ plan.summary }}</p>
        <template v-if="plan.price != null">
          <p class="plan-price">
            <span v-if="plan.from" class="plan-from">od</span>
            <span class="plan-amount">{{ formatNumber(plan.price) }} €</span>
            <span v-if="plan.period === 'month'" class="plan-period">/ mjesečno</span>
            <span v-if="plan.unit" class="plan-period">{{ plan.unit }}</span>
          </p>
          <p class="plan-bam">≈ {{ toBam(plan.price) }} KM{{ plan.period === 'month' ? ' mjesečno' : '' }}{{ plan.unit ? ` ${plan.unit}` : '' }}</p>
          <p v-if="plan.regular" class="plan-regular">umjesto <s>{{ formatNumber(plan.regular) }} €</s> (≈ {{ toBam(plan.regular) }} KM)</p>
          <p v-if="plan.monthly" class="plan-monthly">+ {{ formatNumber(plan.monthly) }} € mjesečno <span>(≈ {{ toBam(plan.monthly) }} KM)</span></p>
        </template>
        <template v-else>
          <p class="plan-price"><span class="plan-amount plan-amount--quote">Cijena po ponudi</span></p>
          <p v-if="plan.priceNote" class="plan-bam">{{ plan.priceNote }}</p>
        </template>
        <ul class="plan-features" role="list">
          <li v-for="f in plan.features" :key="f">{{ f }}</li>
        </ul>
        <router-link
          :to="contactLink(plan)"
          class="btn plan-cta"
          :class="plan.recommended ? 'btn--light' : 'btn--ghost'"
        >{{ plan.price != null ? 'Odaberi paket' : 'Zatraži ponudu' }}</router-link>
      </article>
    </div>

    <!-- Veći paketi s "od" cijenom — kompaktno ispod glavnih -->
    <ul v-if="secondary.length" class="plan-more" role="list">
      <li v-for="plan in secondary" :key="plan.id || plan.name" class="more">
        <div class="more-main">
          <h3 class="more-name">{{ plan.name }}</h3>
          <p class="more-summary">{{ plan.summary }} <span>{{ plan.features.join(' · ') }}</span></p>
        </div>
        <p class="more-price">
          <template v-if="plan.price != null">{{ plan.from ? 'od ' : '' }}{{ formatNumber(plan.price) }} € <small>≈ {{ toBam(plan.price) }} KM</small></template>
          <template v-else>Po ponudi</template>
        </p>
        <router-link :to="contactLink(plan)" class="link-arrow more-cta">Odaberi <span class="arr">→</span></router-link>
      </li>
    </ul>

    <div v-if="extras.length" class="extras">
      <p class="extras-title">Dodaci</p>
      <ul role="list">
        <li v-for="x in extras" :key="x.name"><span>{{ x.name }}</span><strong>{{ x.price }}</strong></li>
      </ul>
    </div>

    <p class="pricing-note">{{ note ? `${note} ${notes.vat}` : notes.vat }}</p>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { formatNumber, toBam } from '../utils/image'
import { notes } from '../data/pricing'

const props = defineProps({
  plans: { type: Array, required: true },
  serviceKey: { type: String, default: 'other' },
  note: { type: String, default: '' },
  extras: { type: Array, default: () => [] },
})

const main = computed(() => props.plans.filter((p) => !p.secondary))
const secondary = computed(() => props.plans.filter((p) => p.secondary))
const contactLink = (plan) => ({ path: '/kontakt', query: { usluga: plan.serviceKey || props.serviceKey, paket: plan.name } })
</script>

<style scoped>
.pricing-grid { display: grid; gap: 1px; background: var(--line); border: 1px solid var(--line); }
.pricing-grid.cols-4 { grid-template-columns: repeat(4, 1fr); }
.pricing-grid.cols-3 { grid-template-columns: repeat(3, 1fr); }
.pricing-grid.cols-2 { grid-template-columns: repeat(2, 1fr); }
.pricing-grid.cols-1 { grid-template-columns: minmax(0, 520px); background: transparent; border: 0; }

.plan { position: relative; display: flex; flex-direction: column; padding: clamp(2rem, 3.2vw, 2.8rem); background: var(--white); }
.cols-4 .plan { padding: clamp(1.6rem, 2.4vw, 2.2rem); }
.plan--recommended { background: var(--petrol); color: var(--ivory); }
.plan-badge {
  position: absolute; top: 1.4rem; right: 1.4rem;
  font-size: 0.64rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--muted-green);
}
.cols-4 .plan-badge { position: static; margin-bottom: 0.6rem; }
.plan-name { font-size: 1.9rem; }
.cols-4 .plan-name { font-size: 1.6rem; }
.plan-summary { margin-top: 0.6rem; font-size: 0.9rem; color: var(--text-soft); min-height: 3em; }
.plan--recommended .plan-summary { color: var(--on-dark-soft); }

.plan-price { display: flex; align-items: baseline; gap: 0.45rem; margin-top: 1.8rem; }
.plan-from { font-size: 0.8rem; text-transform: uppercase; letter-spacing: 0.12em; }
.plan-amount { font-family: var(--font-serif); font-size: clamp(2.8rem, 4.4vw, 3.6rem); line-height: 1; font-weight: 400; }
.cols-4 .plan-amount { font-size: clamp(2.4rem, 3.4vw, 3rem); }
.plan-amount.plan-amount--quote { font-size: clamp(1.7rem, 2.6vw, 2.1rem); }
.plan-period { font-size: 0.85rem; color: var(--text-soft); }
.plan--recommended .plan-period { color: var(--on-dark-soft); }
.plan-bam { margin-top: 0.35rem; font-size: 0.78rem; color: var(--text-faint); }
.plan--recommended .plan-bam { color: var(--on-dark-soft); }
.plan-regular { margin-top: 0.35rem; font-size: 0.85rem; color: var(--text-soft); }
.plan--recommended .plan-regular { color: var(--on-dark-soft); }
.plan-monthly { margin-top: 0.5rem; font-size: 0.88rem; font-weight: 600; }
.plan-monthly span { font-weight: 400; font-size: 0.78rem; color: var(--text-faint); }
.plan--recommended .plan-monthly span { color: var(--on-dark-soft); }

.plan-features { list-style: none; margin: 1.8rem 0 2.2rem; padding-top: 1.6rem; border-top: 1px solid var(--line); display: grid; gap: 0.7rem; font-size: 0.92rem; }
.plan--recommended .plan-features { border-top-color: var(--line-dark); }
.plan-features li { position: relative; padding-left: 1.5rem; }
.plan-features li::before { content: ''; position: absolute; left: 0; top: 0.72em; width: 0.8rem; height: 1px; background: var(--petrol); }
.plan--recommended .plan-features li::before { background: var(--muted-green); }
.plan-cta { margin-top: auto; width: 100%; }

.plan-more { list-style: none; padding: 0; margin: 0; border: 1px solid var(--line); border-top: 0; background: var(--white); }
.more { display: grid; grid-template-columns: minmax(0, 1fr) auto auto; gap: 0.6rem 2rem; align-items: center; padding: 1.3rem clamp(1.25rem, 3vw, 2.8rem); }
.more + .more { border-top: 1px solid var(--line); }
.more-name { font-size: 1.35rem; }
.more-summary { margin-top: 0.2rem; font-size: 0.86rem; color: var(--text-soft); }
.more-summary span { color: var(--text-faint); }
.more-price { font-family: var(--font-serif); font-size: 1.5rem; white-space: nowrap; text-align: right; }
.more-price small { display: block; font-family: var(--font-sans, inherit); font-size: 0.72rem; color: var(--text-faint); }

.extras { margin-top: 1.6rem; max-width: 40rem; }
.extras-title { font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-soft); margin-bottom: 0.5rem; }
.extras ul { list-style: none; padding: 0; margin: 0; }
.extras li { display: flex; justify-content: space-between; gap: 1rem; padding: 0.55rem 0; border-bottom: 1px solid var(--line); font-size: 0.9rem; }
.extras strong { font-weight: 600; white-space: nowrap; }

.pricing-note { margin-top: 1.6rem; max-width: 52rem; font-size: 0.85rem; color: var(--text-soft); line-height: 1.7; }

@media (max-width: 1100px) {
  .pricing-grid.cols-4 { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 900px) {
  .pricing-grid.cols-4, .pricing-grid.cols-3, .pricing-grid.cols-2 { grid-template-columns: 1fr; }
  .plan-summary { min-height: 0; }
  /* preporučeni paket prvi — ne zakopan u sredini dugog popisa */
  .plan--recommended { order: -1; }
  .plan { padding: 1.6rem 1.25rem; }
  .plan-badge { top: 1rem; right: 1rem; }
  .more { grid-template-columns: minmax(0, 1fr) auto; }
  .more-price { text-align: left; }
  .more-cta { grid-column: 1 / -1; }
}
</style>
