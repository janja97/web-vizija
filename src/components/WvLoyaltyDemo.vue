<template>
  <div class="loyalty">
    <div class="card" :class="{ 'is-full': full }">
      <div class="card-head">
        <span class="card-brand">Kafić Primjer</span>
        <span class="card-tag">Kartica vjernosti</span>
      </div>
      <p class="card-rule">Svaka {{ total + 1 }}. kava gratis</p>

      <ul class="stamps" role="list">
        <li v-for="n in total" :key="n">
          <button
            type="button"
            class="stamp"
            :class="{ 'is-on': n <= stamps, 'is-new': n === stamps && justAdded }"
            :aria-label="n <= stamps ? `Pečat ${n} — skupljen` : `Pečat ${n} — dodaj`"
            :disabled="full || n <= stamps"
            @click="addStamp"
          >
            <span v-if="n <= stamps" aria-hidden="true">☕</span>
            <span v-else aria-hidden="true" class="stamp-num">{{ n }}</span>
          </button>
        </li>
      </ul>

      <p class="card-status" aria-live="polite">
        <template v-if="full"><strong>Nagrada otključana!</strong> Sljedeća kava je besplatna.</template>
        <template v-else>{{ stamps }} / {{ total }} · još {{ total - stamps }} do besplatne kave</template>
      </p>
    </div>

    <div class="controls">
      <button v-if="!full" type="button" class="btn btn--primary" @click="addStamp">Kupi kavu — dodaj pečat</button>
      <button v-else type="button" class="btn btn--primary" @click="redeem">Iskoristi nagradu</button>
      <p class="small muted">
        <template v-if="rewards">Iskorištene nagrade: {{ rewards }} · </template>
        Demo — kliknite i isprobajte. U pravoj aplikaciji pečat dodaje konobar skeniranjem QR koda s mobitela gosta.
      </p>
    </div>
  </div>
</template>

<script setup>
// Interaktivni demo digitalne kartice vjernosti: posjetitelj "skuplja pečate" klikom.
import { computed, ref } from 'vue'

const total = 8
const stamps = ref(3)
const rewards = ref(0)
const justAdded = ref(false)
const full = computed(() => stamps.value >= total)

function addStamp() {
  if (full.value) return
  stamps.value++
  justAdded.value = true
  setTimeout(() => { justAdded.value = false }, 450)
}
function redeem() {
  rewards.value++
  stamps.value = 0
}
</script>

<style scoped>
.loyalty { display: grid; gap: 1.5rem; justify-items: center; }
.card {
  width: min(100%, 380px); padding: 1.6rem; border-radius: 18px; color: var(--ivory);
  background: linear-gradient(145deg, var(--petrol) 0%, var(--petrol-deep) 100%);
  box-shadow: 0 30px 60px -30px rgba(12, 43, 39, 0.7); transition: transform var(--t-fast);
}
.card.is-full { transform: scale(1.02); }
.card-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; }
.card-brand { font-family: var(--font-serif); font-size: 1.4rem; }
.card-tag { font-size: 0.65rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--muted-green); }
.card-rule { margin-top: 0.3rem; font-size: 0.85rem; color: var(--on-dark-soft); }
.stamps { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.8rem; margin: 1.4rem 0 1.2rem; padding: 0; list-style: none; }
.stamp {
  display: grid; place-items: center; width: 100%; aspect-ratio: 1; border-radius: 50%;
  border: 2px dashed rgba(244, 241, 235, 0.35); background: transparent; color: var(--on-dark-soft);
  font: inherit; font-size: 1.3rem; cursor: pointer; transition: background var(--t-fast), border-color var(--t-fast);
}
.stamp:not(:disabled):hover { border-color: var(--ivory); }
.stamp:disabled { cursor: default; }
.stamp.is-on { border-style: solid; border-color: var(--muted-green); background: rgba(169, 199, 189, 0.18); }
.stamp.is-new { animation: pop 0.45s var(--ease); }
.stamp-num { font-size: 0.8rem; }
.card-status { font-size: 0.9rem; min-height: 1.4em; }
.card-status strong { color: var(--muted-green); }
.controls { display: grid; gap: 0.8rem; justify-items: center; text-align: center; max-width: 380px; }
@keyframes pop { 0% { transform: scale(0.6); } 70% { transform: scale(1.15); } 100% { transform: scale(1); } }
@media (prefers-reduced-motion: reduce) { .stamp.is-new { animation: none; } .card.is-full { transform: none; } }
</style>
