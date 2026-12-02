<template>
  <WvPageHero
    eyebrow="Održavanje i upravljanje"
    title="Vaš web shop ne završava objavom. <em>Tu počinje njegov razvoj.</em>"
    lead="Tehničko održavanje web stranica i mjesečno vođenje web shopova — vi se posvetite poslovanju, a mi brinemo da je vaš digitalni nastup uvijek ažuran, siguran i spreman za prodaju."
    :image="images.laptopDesk"
    :crumbs="[{ name: 'Održavanje i upravljanje', path: '/upravljanje' }]"
  >
    <template #actions>
      <a href="#odrzavanje" class="btn btn--primary">Tehničko održavanje</a>
      <a href="#web-shop" class="btn btn--ghost">Upravljanje web shopom</a>
    </template>
  </WvPageHero>

  <!-- Što radimo -->
  <section class="section bg-petrol on-dark">
    <div class="container">
      <WvSectionHead eyebrow="Što preuzimamo" title="Sve što web treba, <em>svaki mjesec.</em>" />
      <ul class="items" role="list">
        <li v-for="(item, i) in managementItems" :key="item.title" v-reveal="(i % 4) * 80">
          <span class="item-num">{{ String(i + 1).padStart(2, '0') }}</span>
          <h3 class="item-title">{{ item.title }}</h3>
          <p class="item-text">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>

  <!-- Tehničko održavanje -->
  <section id="odrzavanje" class="section">
    <div class="container">
      <WvSectionHead
        eyebrow="01 — Tehničko održavanje"
        title="Siguran i ažuran web, <em>bez brige.</em>"
        lead="Za web stranice i web shopove kojima trebaju redovita ažuriranja, sigurnosne kopije i povremene izmjene."
      />
      <WvPricing :plans="pricing.maintenance.plans" service-key="maintenance" :note="notes.maintenance" />
    </div>
  </section>

  <!-- Upravljanje web shopom -->
  <section id="web-shop" class="section bg-white">
    <div class="container">
      <WvSectionHead
        eyebrow="02 — Upravljanje web shopom"
        title="Vaš shop, <em>uvijek spreman za prodaju.</em>"
        lead="Mjesečno vođenje web shopa: novi proizvodi, cijene, zalihe, akcije, kategorije i izvještaji — prema opsegu koji odgovara vašem asortimanu."
      />
      <WvPricing :plans="pricing.shopManagement.plans" service-key="shop-management" :extras="pricing.shopManagement.extras" :note="notes.management" />
    </div>
  </section>

  <!-- Ograničenja i dodatni rad -->
  <section class="section--tight">
    <div class="container terms">
      <h2 class="h3" v-reveal>Ograničenja paketa i dodatni rad</h2>
      <dl class="terms-list" v-reveal="100">
        <div>
          <dt>Ažuriranje proizvoda</dt>
          <dd>Unos novog proizvoda ili izmjena postojećeg — naziva, opisa, cijene, zalihe ili fotografija — računa se kao jedno ažuriranje.</dd>
        </div>
        <div>
          <dt>Sati rada</dt>
          <dd>Sati uključeni u pakete Care Plus i Care Premium odnose se na manje izmjene sadržaja, dizajna i funkcionalnosti. Neiskorišteni sati i ažuriranja ne prenose se u sljedeći mjesec.</dd>
        </div>
        <div>
          <dt>Dodatni rad</dt>
          <dd>Rad izvan opsega paketa obračunava se {{ EXTRA_HOURLY_RATE }} € po satu (≈ {{ toBam(EXTRA_HOURLY_RATE) }} KM), uvijek uz prethodni dogovor i procjenu.</dd>
        </div>
        <div>
          <dt>Fotografiranje proizvoda</dt>
          <dd>Obrada i unos fotografija koje dostavite uključeni su u pakete; fotografiranje novih proizvoda nudimo prema <router-link to="/fotografija/product">paketima fotografije proizvoda</router-link>.</dd>
        </div>
      </dl>
    </div>
  </section>

  <WvFaq :items="faq.management" bg="bg-white" />
  <WvCtaBand title="Prepustite nam <em>brigu o webu.</em>" button="Zatraži ponudu" :to="{ path: '/kontakt', query: { usluga: 'shop-management' } }" />
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import WvSectionHead from '../components/WvSectionHead.vue'
import WvPricing from '../components/WvPricing.vue'
import WvFaq from '../components/WvFaq.vue'
import WvCtaBand from '../components/WvCtaBand.vue'
import { images } from '../data/images'
import { managementItems } from '../data/services'
import { pricing, notes, EXTRA_HOURLY_RATE } from '../data/pricing'
import { faq } from '../data/faq'
import { toBam } from '../utils/image'
</script>

<style scoped>
.items { list-style: none; display: grid; grid-template-columns: repeat(4, 1fr); gap: 0 2rem; }
.items li { padding: 1.6rem 0 2rem; border-top: 1px solid var(--line-dark); }
.item-num { font-size: 0.72rem; letter-spacing: 0.14em; color: var(--muted-green); }
.item-title { margin: 0.9rem 0 0.5rem; font-size: 1.4rem; line-height: 1.2; }
.item-text { font-size: 0.9rem; color: var(--on-dark-soft); }

.terms { display: grid; grid-template-columns: 0.7fr 1.3fr; gap: 2rem 4rem; }
.terms-list { display: grid; gap: 0; border-top: 1px solid var(--line-strong); }
.terms-list > div { display: grid; grid-template-columns: 0.45fr 1fr; gap: 1.5rem; padding: 1.3rem 0; border-bottom: 1px solid var(--line); }
.terms-list dt { font-weight: 600; font-size: 0.9rem; }
.terms-list dd { color: var(--text-soft); font-size: 0.93rem; }
.terms-list a { color: var(--petrol); }

@media (max-width: 1000px) { .items { grid-template-columns: 1fr 1fr; } .terms { grid-template-columns: 1fr; } }
@media (max-width: 560px) { .items { grid-template-columns: 1fr; } .terms-list > div { grid-template-columns: 1fr; gap: 0.4rem; } }
</style>
