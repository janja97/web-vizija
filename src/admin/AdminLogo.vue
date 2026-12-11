<template>
  <div>
    <header class="adm-page-head">
      <div>
        <h1>Logo</h1>
        <p>Moguće verzije novog logotipa. Svaki znak prikazan je na svijetloj i tamnoj podlozi, u malim veličinama i s nazivom.</p>
      </div>
    </header>

    <section class="adm-card notes">
      <h2>Na što pazimo pri odabiru</h2>
      <ul>
        <li><strong>Logo je sustav, a ne jedna slika:</strong> puni logo, vodoravna verzija, samo znak i favicon.</li>
        <li><strong>Čitljivost na 16 px</strong>, kao favicon u kartici preglednika. Ako se oblik pretvori u mrlju, znak treba pojednostaviti.</li>
        <li><strong>Jedna boja:</strong> znak mora raditi samo u petrol ili samo u bijeloj boji. Terracotta je dodatak, a ne nosivi element.</li>
      </ul>
      <p class="muted small">Izvor: <code>src/admin/logo/</code>. Odabrani logo dalje se razrađuje s tekstom i bez njega, u svim veličinama, uz favicon i ikone za mreže.</p>
    </section>

    <section v-for="m in marks" :key="m.id" class="adm-card mark" :class="{ featured: m.featured }">
      <header class="mark-head">
        <div>
          <h2>{{ m.name }} <span v-if="m.isNew" class="pill pill--warn">novo</span></h2>
          <p>{{ m.note }}</p>
        </div>
        <div class="dl">
          <a :href="m.light" :download="`${m.id}_svijetla.svg`" class="btn btn--sm">SVG svijetla</a>
          <a :href="m.dark" :download="`${m.id}_tamna.svg`" class="btn btn--sm">SVG tamna</a>
        </div>
      </header>

      <div class="grid3">
        <div class="tile light"><img :src="m.light" :alt="`${m.name}, svijetla verzija`" width="140" height="140" /></div>
        <div class="tile dark"><img :src="m.dark" :alt="`${m.name}, tamna verzija`" width="140" height="140" /></div>
        <div class="tile light sizes">
          <img v-for="s in [48, 32, 16]" :key="s" :src="m.light" :width="s" :height="s" :alt="`${s} px`" />
        </div>
      </div>

      <div v-if="m.stack" class="grid2 stack-row">
        <div v-for="v in ['light', 'dark']" :key="v" class="tile tall" :class="v">
          <div class="lockup lockup--stack">
            <img :src="m[v]" width="150" height="150" alt="" />
            <span class="nm-geo">Web Vizija</span>
          </div>
        </div>
      </div>

      <div class="grid2">
        <div v-for="v in ['light', 'dark']" :key="v" class="tile wide" :class="v">
          <div class="lockup">
            <img :src="m[v]" width="54" height="54" alt="" />
            <span class="wm" :class="m.word">
              <span v-if="m.word === 'serif' || m.word === 'geo'" class="nm">Web Vizija</span>
              <span v-else class="nm"><b>web</b>vizija</span>
              <span class="tg">Creative Digital Studio</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import list from './logo/prijedlozi.json'

const files = import.meta.glob('./logo/*.svg', { eager: true, query: '?url', 'import': 'default' })

const marks = list.map((m) => ({
  ...m,
  light: files[`./logo/${m.id}_svijetla.svg`],
  dark: files[`./logo/${m.id}_tamna.svg`],
}))
</script>

<style scoped>
.notes ul { margin: 0 0 1rem; padding-left: 1.2rem; display: grid; gap: 0.4rem; color: var(--text-soft); }
.notes strong { color: var(--charcoal); }
.mark-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-start; gap: 1rem; margin-bottom: 1.2rem; }
.mark-head h2 { margin-bottom: 0.3rem; display: flex; align-items: center; gap: 0.6rem; }
.mark-head p { color: var(--text-soft); max-width: 62ch; }
.dl { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.grid3 { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.75rem; margin-bottom: 0.75rem; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 0.75rem; }
.tile { display: flex; align-items: center; justify-content: center; gap: 1.3rem; min-height: 190px; border: 1px solid var(--line); }
.tile.light { background: #FCFBF9; color: var(--petrol); }
.tile.dark { background: var(--petrol); color: var(--ivory); }
.tile.wide { min-height: 120px; }
.lockup { display: flex; align-items: center; gap: 0.9rem; }
.wm { display: flex; flex-direction: column; line-height: 1; }
.wm .tg { margin-top: 0.45rem; font-size: 0.62rem; font-weight: 600; letter-spacing: 0.22em; text-transform: uppercase; opacity: 0.7; }
.wm.serif .nm { font-family: var(--font-serif); font-size: 2rem; }
.wm.sans .nm { font-family: var(--font-sans); font-size: 1.9rem; font-weight: 300; letter-spacing: -0.02em; }
.wm.sans .nm b { font-weight: 800; }
.wm.geo .nm { font-family: var(--font-sans); font-size: 1.9rem; font-weight: 600; letter-spacing: -0.01em; }
.featured { border: 2px solid var(--petrol); }
.stack-row { margin-bottom: 0.75rem; }
.tile.tall { min-height: 300px; }
.lockup--stack { flex-direction: column; gap: 1.1rem; }
.nm-geo { font-family: var(--font-sans); font-size: 2.6rem; font-weight: 600; letter-spacing: -0.01em; line-height: 1; }
@media (max-width: 760px) {
  .grid3, .grid2 { grid-template-columns: 1fr; }
}
</style>
