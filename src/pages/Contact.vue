<template>
  <WvPageHero
    eyebrow="Kontakt"
    title="Imate ideju? <em>Pretvorimo je u nešto što se vidi.</em>"
    lead="Opišite nam svoj projekt u nekoliko rečenica — fotografiju, web stranicu, web shop ili održavanje. Odgovaramo u roku od jednog radnog dana, a prvi razgovor je besplatan."
    :crumbs="[{ name: 'Kontakt', path: '/kontakt' }]"
  />

  <section class="contact">
    <div class="container contact-grid">
      <aside class="contact-info" aria-label="Kontakt podaci">
        <div class="info-block">
          <h2 class="info-h">E-mail</h2>
          <a :href="`mailto:${site.email}`" class="info-big">{{ site.email }}</a>
        </div>
        <div class="info-block">
          <h2 class="info-h">Telefon</h2>
          <a :href="site.phoneHref" class="info-big">{{ site.phone }}</a>
        </div>
        <div class="info-block">
          <h2 class="info-h">Studio</h2>
          <p>{{ site.city }}, {{ site.country }}<br><span class="muted">Sastanci uživo uz prethodni dogovor, online za cijelu regiju.</span></p>
        </div>
        <div class="info-block">
          <h2 class="info-h">Radno vrijeme</h2>
          <p>{{ site.hours }}</p>
        </div>
        <div class="info-block">
          <h2 class="info-h">Instagram</h2>
          <a :href="site.instagram" target="_blank" rel="noopener">{{ site.instagramHandle }} ↗</a>
        </div>
      </aside>

      <div class="contact-form-wrap">
        <WvContactForm />
      </div>
    </div>
  </section>
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvContactForm from '../components/WvContactForm.vue'
import { site } from '../data/site'
</script>

<style scoped>
.contact { padding-bottom: var(--section); }
.contact-grid { display: grid; grid-template-columns: 0.75fr 1.25fr; gap: clamp(2.5rem, 7vw, 7rem); align-items: start; }
.contact-info { display: grid; gap: 0; border-top: 1px solid var(--line-strong); }
.info-block { padding: 1.3rem 0; border-bottom: 1px solid var(--line); }
.info-h { font-family: var(--font-sans); font-size: 0.7rem; font-weight: 600; letter-spacing: 0.18em; text-transform: uppercase; color: var(--text-faint); margin-bottom: 0.5rem; }
.info-big { font-family: var(--font-serif); font-size: clamp(1.4rem, 2.2vw, 1.8rem); text-decoration: none; word-break: break-word; }
.info-big:hover { color: var(--petrol); }
.info-block a:not(.info-big) { color: var(--petrol); }
.contact-form-wrap { padding: clamp(1.5rem, 4vw, 3rem); background: var(--white); border: 1px solid var(--line); }
@media (max-width: 900px) {
  .contact-grid { grid-template-columns: 1fr; }
  .contact-form-wrap { order: -1; }
}
</style>
