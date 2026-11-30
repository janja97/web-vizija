<template>
  <form class="contact-form" novalidate @submit.prevent="submit">
    <div v-if="status === 'sent'" class="form-success" role="status" tabindex="-1" ref="successEl">
      <p class="eyebrow">Upit je poslan</p>
      <h3 class="h3">Hvala, {{ firstName }}! Javit ćemo vam se u roku od jednog radnog dana.</h3>
      <p class="muted">Ako je hitno, nazovite nas na <a :href="site.phoneHref">{{ site.phone }}</a>.</p>
    </div>

    <template v-else>
      <div class="field-row">
        <div class="field" :class="{ 'has-error': errors.name }">
          <label for="cf-name">Ime i prezime <span aria-hidden="true">*</span></label>
          <input id="cf-name" v-model.trim="form.name" type="text" autocomplete="name" required :aria-invalid="!!errors.name" aria-describedby="cf-name-err" />
          <p v-if="errors.name" id="cf-name-err" class="field-error">{{ errors.name }}</p>
        </div>
        <div class="field" :class="{ 'has-error': errors.email }">
          <label for="cf-email">E-mail <span aria-hidden="true">*</span></label>
          <input id="cf-email" v-model.trim="form.email" type="email" autocomplete="email" required :aria-invalid="!!errors.email" aria-describedby="cf-email-err" />
          <p v-if="errors.email" id="cf-email-err" class="field-error">{{ errors.email }}</p>
        </div>
      </div>

      <div class="field-row">
        <div class="field">
          <label for="cf-phone">Broj telefona <span class="opt">(neobavezno)</span></label>
          <input id="cf-phone" v-model.trim="form.phone" type="tel" autocomplete="tel" />
        </div>
        <div class="field" :class="{ 'has-error': errors.service }">
          <label for="cf-service">Vrsta usluge <span aria-hidden="true">*</span></label>
          <select id="cf-service" v-model="form.service" required :aria-invalid="!!errors.service" aria-describedby="cf-service-err">
            <option value="" disabled>Odaberite uslugu</option>
            <option v-for="o in serviceOptions" :key="o.key" :value="o.key">{{ o.label }}</option>
          </select>
          <p v-if="errors.service" id="cf-service-err" class="field-error">{{ errors.service }}</p>
        </div>
      </div>

      <div class="field">
        <label for="cf-budget">Okvirni budžet <span class="opt">(neobavezno)</span></label>
        <select id="cf-budget" v-model="form.budget">
          <option value="">Odaberite raspon</option>
          <option v-for="b in budgets" :key="b" :value="b">{{ b }}</option>
        </select>
      </div>

      <p v-if="form.plan" class="plan-note">Odabrani paket: <strong>{{ form.plan }}</strong> <button type="button" class="plan-clear" @click="form.plan = ''">ukloni</button></p>

      <div class="field" :class="{ 'has-error': errors.message }">
        <label for="cf-message">Opis projekta <span aria-hidden="true">*</span></label>
        <textarea id="cf-message" v-model.trim="form.message" rows="6" required :aria-invalid="!!errors.message" aria-describedby="cf-message-err"
          placeholder="Npr. čime se bavite, što vam treba, broj proizvoda ili jela, željeni rok…"></textarea>
        <p v-if="errors.message" id="cf-message-err" class="field-error">{{ errors.message }}</p>
      </div>

      <!-- zamka za spam botove — ljudi ovo polje ne vide -->
      <div class="hp" aria-hidden="true">
        <label for="cf-website">Web stranica</label>
        <input id="cf-website" v-model="form.website" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <div class="field field--check" :class="{ 'has-error': errors.consent }">
        <label class="check">
          <input id="cf-consent" v-model="form.consent" type="checkbox" required :aria-invalid="!!errors.consent" aria-describedby="cf-consent-err" />
          <span>Slažem se da Web Vizija obradi moje podatke kako bi odgovorila na upit, u skladu s
            <router-link to="/politika-privatnosti" target="_blank">politikom privatnosti</router-link>. <span aria-hidden="true">*</span></span>
        </label>
        <p v-if="errors.consent" id="cf-consent-err" class="field-error">{{ errors.consent }}</p>
      </div>

      <p v-if="status === 'error'" class="form-error" role="alert">
        Slanje nije uspjelo. Pokušajte ponovno ili nam pišite izravno na <a :href="`mailto:${site.email}`">{{ site.email }}</a>.
      </p>

      <div class="form-foot">
        <button type="submit" class="btn btn--primary" :disabled="status === 'sending'">
          {{ status === 'sending' ? 'Šaljem…' : 'Pošalji upit' }} <span class="arr" aria-hidden="true">→</span>
        </button>
        <p class="small muted">Odgovaramo u roku od jednog radnog dana. Prvi razgovor je besplatan.</p>
      </div>
    </template>
  </form>
</template>

<script setup>
import { computed, nextTick, onMounted, reactive, ref } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '../data/site'
import { serviceOptions } from '../data/services'

// Postojeća EmailJS integracija (javni ključ je namijenjen za korištenje u pregledniku)
const EMAILJS_SERVICE_ID = 'service_gxdfiyd'
const EMAILJS_TEMPLATE_ID = 'template_ejh1imq'
const EMAILJS_PUBLIC_KEY = '6cVhpM225sgMjs90Y'
const EMAILJS_SDK = 'https://cdn.jsdelivr.net/npm/@emailjs/browser@4.4.1/dist/email.min.js'

const budgets = ['Do 300 €', '300 – 700 €', '700 – 1.500 €', '1.500 – 3.000 €', 'Više od 3.000 €', 'Još nisam siguran/sigurna']

const route = useRoute()
const status = ref('idle') // idle | sending | sent | error
const successEl = ref(null)
const form = reactive({ name: '', email: '', phone: '', service: '', budget: '', plan: '', message: '', consent: false, website: '' })
const errors = reactive({})

const firstName = computed(() => form.name.split(' ')[0])
const serviceLabel = computed(() => serviceOptions.find((o) => o.key === form.service)?.label || 'Nije odabrano')

onMounted(() => {
  const { usluga, paket } = route.query
  if (typeof usluga === 'string' && serviceOptions.some((o) => o.key === usluga)) form.service = usluga
  if (typeof paket === 'string') form.plan = paket.slice(0, 60)
  loadSdk().catch(() => {})
})

let sdkPromise = null
function loadSdk() {
  if (window.emailjs) return Promise.resolve(window.emailjs)
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = EMAILJS_SDK
      s.async = true
      s.onload = () => { window.emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY }); resolve(window.emailjs) }
      s.onerror = () => { sdkPromise = null; reject(new Error('EmailJS se nije učitao')) }
      document.head.appendChild(s)
    })
  }
  return sdkPromise
}

function validate() {
  for (const k of Object.keys(errors)) delete errors[k]
  if (form.name.length < 2) errors.name = 'Upišite ime i prezime.'
  if (!form.email) errors.email = 'Upišite e-mail adresu.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) errors.email = 'E-mail adresa nije ispravna.'
  if (!form.service) errors.service = 'Odaberite vrstu usluge.'
  if (form.message.length < 10) errors.message = 'Opišite projekt u barem nekoliko riječi.'
  if (!form.consent) errors.consent = 'Za slanje upita potrebna je vaša privola.'
  const first = Object.keys(errors)[0]
  if (first) document.getElementById(`cf-${first}`)?.focus()
  return !first
}

async function submit() {
  if (form.website) return // spam bot
  if (!validate()) return
  status.value = 'sending'

  const time = new Date().toLocaleString('hr-HR', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' })
  // Budžet i paket ugrađeni su i u poruku, pa stižu e-mailom i bez izmjene EmailJS predloška
  const details = [
    form.message,
    '',
    `Usluga: ${serviceLabel.value}`,
    ...(form.plan ? [`Paket: ${form.plan}`] : []),
    `Okvirni budžet: ${form.budget || 'Nije navedeno'}`,
    `Privola za obradu podataka: DA (${time})`,
  ].join('\n')

  try {
    const emailjs = await loadSdk()
    // Nazivi varijabli odgovaraju postojećem EmailJS predlošku
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name: form.name,
      from_email: form.email,
      name: form.name,
      email: form.email,
      phone: form.phone || 'Nije upisano',
      service: form.plan ? `${serviceLabel.value} — ${form.plan}` : serviceLabel.value,
      budget: form.budget || 'Nije navedeno',
      message: details,
      title: 'Novi upit — Web Vizija',
      time,
    })
    status.value = 'sent'
    window.gtag?.('event', 'generate_lead', { service: form.service })
    await nextTick()
    successEl.value?.focus()
  } catch (err) {
    console.error('EmailJS greška:', err)
    status.value = 'error'
  }
}
</script>

<style scoped>
.contact-form { display: grid; gap: 1.4rem; }
.field-row { display: grid; grid-template-columns: 1fr 1fr; gap: 1.4rem; }
.field { display: flex; flex-direction: column; gap: 0.45rem; }
.field label { font-size: 0.78rem; font-weight: 600; letter-spacing: 0.06em; }
.opt { font-weight: 400; color: var(--text-faint); letter-spacing: 0; }
.field input, .field select, .field textarea {
  width: 100%; padding: 0.95rem 1rem; background: var(--white);
  border: 1px solid var(--line-strong); border-radius: var(--radius);
  font-size: 1rem; transition: border-color var(--t-fast), box-shadow var(--t-fast);
}
.field select { appearance: none; background-image: linear-gradient(45deg, transparent 50%, var(--charcoal) 50%), linear-gradient(135deg, var(--charcoal) 50%, transparent 50%); background-position: calc(100% - 20px) 50%, calc(100% - 15px) 50%; background-size: 5px 5px; background-repeat: no-repeat; padding-right: 2.5rem; }
.field textarea { resize: vertical; min-height: 150px; line-height: 1.6; }
.field input:focus, .field select:focus, .field textarea:focus { outline: none; border-color: var(--petrol); box-shadow: 0 0 0 3px rgba(18, 61, 55, 0.12); }
.has-error input, .has-error select, .has-error textarea { border-color: #a3402e; }
.field-error { font-size: 0.8rem; color: #a3402e; }

.check { display: flex; gap: 0.8rem; align-items: flex-start; font-size: 0.88rem; font-weight: 400 !important; letter-spacing: 0 !important; line-height: 1.55; cursor: pointer; }
.check input { width: 18px; height: 18px; margin-top: 0.15rem; flex-shrink: 0; accent-color: var(--petrol); }
.check a { color: var(--petrol); }

.plan-note { font-size: 0.88rem; padding: 0.8rem 1rem; background: var(--sand-soft); }
.plan-clear { margin-left: 0.5rem; border: 0; background: none; text-decoration: underline; cursor: pointer; font-size: 0.8rem; color: var(--text-soft); }

.form-foot { display: flex; flex-wrap: wrap; align-items: center; gap: 1rem 1.5rem; margin-top: 0.4rem; }
.form-error { padding: 0.9rem 1rem; background: #f6e7e2; color: #7d2e20; font-size: 0.9rem; }
.form-success { padding: 2.5rem; background: var(--white); border: 1px solid var(--line); }
.form-success .h3 { margin-top: 1rem; }
.form-success p.muted { margin-top: 1rem; }
.form-success:focus { outline: none; }

.hp { position: absolute; left: -9999px; width: 1px; height: 1px; overflow: hidden; }

@media (max-width: 640px) { .field-row { grid-template-columns: 1fr; } }
</style>
