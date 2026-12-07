<template>
  <div class="booking">
    <div class="booking-head">
      <span class="booking-brand">Salon Primjer</span>
      <span class="booking-tag">Online rezervacija · demo</span>
    </div>

    <!-- 1 · dan -->
    <p class="step-label">1. Odaberite dan</p>
    <div class="days" role="group" aria-label="Dan">
      <button
        v-for="d in days"
        :key="d.key"
        type="button"
        class="day"
        :class="{ 'is-active': day === d.key }"
        :aria-pressed="day === d.key"
        :disabled="d.closed"
        @click="pickDay(d.key)"
      >
        <span class="day-name">{{ d.short }}</span>
        <span class="day-free">{{ d.closed ? 'zatvoreno' : `${freeCount(d.key)} slobodno` }}</span>
      </button>
    </div>

    <!-- 2 · termin -->
    <template v-if="day && !booked">
      <p class="step-label">2. Odaberite termin</p>
      <div class="slots" role="group" aria-label="Termin">
        <button
          v-for="t in slots"
          :key="t"
          type="button"
          class="slot"
          :class="{ 'is-active': time === t }"
          :aria-pressed="time === t"
          :disabled="isTaken(day, t)"
          @click="time = t"
        >{{ t }}</button>
      </div>
    </template>

    <!-- 3 · potvrda -->
    <form v-if="time && !booked" class="confirm" @submit.prevent="book">
      <label class="step-label" for="bd-name">3. Vaše ime</label>
      <div class="confirm-row">
        <input id="bd-name" v-model.trim="name" type="text" placeholder="npr. Ana" autocomplete="off" maxlength="40" required />
        <button type="submit" class="btn btn--primary">Rezerviraj {{ dayName(day) }} u {{ time }}</button>
      </div>
    </form>

    <div v-if="booked" class="done" aria-live="polite">
      <p class="done-title">✓ Termin je rezerviran</p>
      <p>{{ booked.name }}, vidimo se u <strong>{{ booked.dayLong }} u {{ booked.time }}</strong>.</p>
      <p class="small muted">U pravom sustavu gost odmah dobiva potvrdu e-mailom, a vlasnik vidi termin u svom kalendaru. Zauzeti termini se više ne mogu odabrati.</p>
      <button type="button" class="btn btn--ghost" @click="reset">Rezerviraj još jedan termin</button>
    </div>

    <p v-if="!booked" class="small muted note">Demo — ništa se ne šalje i nitko ne dobiva vaše ime.</p>
  </div>
</template>

<script setup>
// Mali demo rezervacijskog sustava: dan → termin → ime → potvrda. Sve ostaje u pregledniku.
import { reactive, ref } from 'vue'

const days = [
  { key: 'pon', short: 'Pon', long: 'ponedjeljak' },
  { key: 'uto', short: 'Uto', long: 'utorak' },
  { key: 'sri', short: 'Sri', long: 'srijedu' },
  { key: 'cet', short: 'Čet', long: 'četvrtak' },
  { key: 'pet', short: 'Pet', long: 'petak' },
  { key: 'sub', short: 'Sub', long: 'subotu' },
  { key: 'ned', short: 'Ned', long: 'nedjelju', closed: true },
]
const slots = ['09:00', '09:30', '10:00', '10:30', '11:00', '12:00', '13:00', '14:30', '15:00', '16:00', '17:00', '17:30']

// Unaprijed zauzeti termini (izgledaju kao pravi raspored)
const taken = reactive({
  pon: ['09:00', '10:00', '13:00', '17:00'],
  uto: ['09:30', '11:00', '15:00'],
  sri: ['09:00', '09:30', '10:00', '14:30', '16:00', '17:30'],
  cet: ['12:00', '13:00'],
  pet: ['09:00', '10:30', '11:00', '15:00', '16:00', '17:00', '17:30'],
  sub: ['09:00', '09:30', '10:00', '10:30', '11:00', '12:00', '13:00'],
})

const day = ref('')
const time = ref('')
const name = ref('')
const booked = ref(null)

const isTaken = (d, t) => taken[d]?.includes(t)
const freeCount = (d) => slots.filter((t) => !isTaken(d, t)).length
const dayName = (d) => days.find((x) => x.key === d)?.short.toLowerCase()

function pickDay(d) {
  day.value = d
  time.value = ''
}
function book() {
  if (!name.value) return
  taken[day.value].push(time.value)
  booked.value = { name: name.value, time: time.value, dayLong: days.find((x) => x.key === day.value).long }
}
function reset() {
  booked.value = null
  time.value = ''
  name.value = ''
}
</script>

<style scoped>
.booking { width: min(100%, 520px); padding: clamp(1.3rem, 3vw, 1.8rem); background: var(--white); border: 1px solid var(--line); box-shadow: 0 30px 60px -40px rgba(18, 61, 55, 0.5); }
.booking-head { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; padding-bottom: 1rem; margin-bottom: 0.4rem; border-bottom: 1px solid var(--line); }
.booking-brand { font-family: var(--font-serif); font-size: 1.35rem; }
.booking-tag { font-size: 0.65rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-faint); }
.step-label { display: block; margin: 1.2rem 0 0.6rem; font-size: 0.72rem; font-weight: 600; letter-spacing: 0.14em; text-transform: uppercase; color: var(--text-soft); }
.days { display: grid; grid-template-columns: repeat(7, 1fr); gap: 0.35rem; }
.day, .slot {
  font: inherit; border: 1px solid var(--line-strong); background: var(--white); color: var(--text);
  cursor: pointer; transition: background var(--t-fast), color var(--t-fast), border-color var(--t-fast);
}
.day { display: grid; gap: 0.15rem; padding: 0.55rem 0.1rem; text-align: center; }
.day-name { font-weight: 600; font-size: 0.9rem; }
.day-free { font-size: 0.6rem; color: var(--text-faint); line-height: 1.2; }
.slots { display: grid; grid-template-columns: repeat(4, 1fr); gap: 0.4rem; }
.slot { padding: 0.6rem 0; font-size: 0.88rem; font-variant-numeric: tabular-nums; }
.day:not(:disabled):hover, .slot:not(:disabled):hover { border-color: var(--petrol); }
.day.is-active, .slot.is-active { background: var(--petrol); border-color: var(--petrol); color: var(--ivory); }
.day.is-active .day-free { color: var(--muted-green); }
.day:disabled, .slot:disabled { cursor: not-allowed; opacity: 0.4; text-decoration: line-through; }
.day:disabled { text-decoration: none; }
.confirm-row { display: flex; flex-wrap: wrap; gap: 0.6rem; }
.confirm-row input { flex: 1 1 140px; min-height: 48px; padding: 0 0.9rem; font: inherit; border: 1px solid var(--line-strong); background: var(--white); }
.confirm-row input:focus { outline: 2px solid var(--petrol); outline-offset: 1px; }
.done { display: grid; gap: 0.6rem; justify-items: start; margin-top: 1.2rem; padding: 1.2rem; background: var(--ivory); }
.done-title { font-weight: 700; color: var(--petrol); }
.note { margin-top: 1rem; }
@media (max-width: 420px) {
  .days { grid-template-columns: repeat(4, 1fr); }
  .slots { grid-template-columns: repeat(3, 1fr); }
}
</style>
