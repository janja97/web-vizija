<template>
  <WvPageHero
    eyebrow="Pravne informacije"
    title="Politika privatnosti"
    lead="Kako prikupljamo, koristimo i štitimo osobne podatke koje nam povjerite."
    :crumbs="[{ name: 'Politika privatnosti', path: '/politika-privatnosti' }]"
  />

  <section class="legal">
    <div class="container container--narrow prose">
      <p class="muted small">Posljednje ažuriranje: {{ updated }}</p>

      <h2>1. Tko obrađuje vaše podatke</h2>
      <p>Voditelj obrade osobnih podataka je Web Vizija, {{ site.city }}, {{ site.country }}. Za sva pitanja o privatnosti možete nam se obratiti na <a :href="`mailto:${site.email}`">{{ site.email }}</a>.</p>

      <h2>2. Koje podatke prikupljamo</h2>
      <p>Putem kontakt obrasca prikupljamo podatke koje nam sami pošaljete: ime i prezime, e-mail adresu, broj telefona (neobavezno), vrstu usluge, okvirni budžet (neobavezno) i opis projekta.</p>
      <p>Prilikom posjeta stranici Google Analytics prikuplja podatke o korištenju stranice (npr. posjećene stranice, vrsta uređaja, približna lokacija na razini države ili grada). Ti podaci nam ne otkrivaju vaš identitet.</p>

      <h2>3. Zašto koristimo podatke</h2>
      <ul>
        <li>kako bismo odgovorili na vaš upit i pripremili ponudu,</li>
        <li>kako bismo izvršili ugovorenu uslugu i komunicirali s vama tijekom suradnje,</li>
        <li>kako bismo razumjeli kako se stranica koristi i poboljšali je.</li>
      </ul>
      <p>Pravna osnova obrade je vaša privola (kontakt obrazac), poduzimanje radnji prije sklapanja ugovora na vaš zahtjev te naš legitimni interes za unapređenje stranice.</p>

      <h2>4. S kim dijelimo podatke</h2>
      <p>Podatke ne prodajemo niti ih dijelimo u marketinške svrhe. Za tehničku isporuku koristimo pouzdane pružatelje usluga:</p>
      <ul>
        <li><strong>EmailJS</strong> — prosljeđivanje poruka iz kontakt obrasca na naš e-mail,</li>
        <li><strong>Google</strong> (Gmail, Google Analytics) — primanje e-pošte i analitika posjeta,</li>
        <li><strong>Netlify</strong> — hosting web stranice.</li>
      </ul>
      <p>Neki od tih pružatelja mogu obrađivati podatke izvan Bosne i Hercegovine i Europske unije, uz odgovarajuće zaštitne mjere.</p>

      <h2>5. Koliko dugo čuvamo podatke</h2>
      <p>Podatke iz upita čuvamo onoliko dugo koliko je potrebno za odgovor i eventualnu suradnju, a najduže dvije godine od posljednjeg kontakta, osim ako zakon ne nalaže dulje čuvanje (npr. računovodstvena dokumentacija).</p>

      <h2>6. Vaša prava</h2>
      <p>Imate pravo zatražiti pristup svojim podacima, njihov ispravak ili brisanje, ograničenje obrade, prenosivost podataka te u svakom trenutku povući privolu. Zahtjev pošaljite na <a :href="`mailto:${site.email}`">{{ site.email }}</a>. Ako smatrate da se vaši podaci obrađuju nezakonito, možete podnijeti prigovor nadležnom tijelu za zaštitu osobnih podataka.</p>

      <h2>7. Kolačići</h2>
      <p>Stranica koristi kolačiće Google Analyticsa za mjerenje posjeta. Kolačiće možete u bilo kojem trenutku obrisati ili blokirati u postavkama svog preglednika.</p>

      <h2>8. Fotografije na stranici</h2>
      <p>Dio fotografija na stranici su privremene ilustracije preuzete s Pexelsa pod njihovom besplatnom licencom i jasno su označene kao ilustracije ili inspiracija. Ne predstavljaju radove za naše klijente.</p>
    </div>
  </section>
</template>

<script setup>
import WvPageHero from '../components/WvPageHero.vue'
import { site } from '../data/site'

const updated = '30. studenoga 2026.'
</script>

<style scoped>
.legal { padding-bottom: var(--section); }
.prose h2 { font-size: 1.7rem; margin: 2.6rem 0 0.9rem; }
.prose p, .prose ul { color: var(--text-soft); margin-bottom: 1rem; }
.prose ul { padding-left: 1.2rem; }
.prose li { margin-bottom: 0.4rem; }
.prose a { color: var(--petrol); }
</style>
