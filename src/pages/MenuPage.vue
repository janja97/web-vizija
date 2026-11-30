<template>
  <div class="menu-page">
    <div v-if="state === 'loading'" class="mp-center"><div class="mp-spinner"></div></div>

    <div v-else-if="state !== 'ok'" class="mp-center mp-msg">
      <h1>{{ state === 'notfound' ? 'Cjenik nije dostupan' : 'Cjenik se ne može učitati' }}</h1>
      <p>{{ state === 'notfound'
        ? 'Ovaj cjenik ne postoji ili trenutno nije objavljen. Molimo pitajte osoblje za cjenik.'
        : 'Provjerite internetsku vezu i pokušajte ponovno.' }}</p>
      <button v-if="state === 'error'" type="button" @click="load">Pokušaj ponovno</button>
    </div>

    <component :is="theme.component" v-else :menu="menu" />
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useRoute } from 'vue-router'
import { getSupabase } from '../lib/supabase'
import { themeOf } from '../menus/themes'

const route = useRoute()
const state = ref('loading') // loading | ok | notfound | error
const menu = ref(null)
const theme = computed(() => themeOf(menu.value?.theme))

async function load() {
  state.value = 'loading'
  try {
    const supabase = await getSupabase()
    const slug = String(route.params.slug || '').toLowerCase()
    const { data, error } = await supabase.from('menus')
      .select('name, slug, theme, content')
      .eq('slug', slug).eq('is_published', true).maybeSingle()
    if (error) throw error
    if (!data) { state.value = 'notfound'; return }
    menu.value = data
    state.value = 'ok'
    document.title = `${data.content?.title || data.name} — cjenik`
    supabase.rpc('menu_viewed', { p_slug: slug }).then(() => {}, () => {})
  } catch {
    state.value = 'error'
  }
}

onMounted(load)
</script>

<style scoped>
.menu-page { min-height: 100vh; min-height: 100dvh; background: #F4F1EB; }
.mp-center { min-height: 100vh; min-height: 100dvh; display: grid; place-content: center; justify-items: center; gap: 0.8rem; padding: 2rem 1.5rem; text-align: center; }
.mp-msg h1 { font-family: 'DM Serif Display', Georgia, serif; font-weight: 400; font-size: 1.9rem; }
.mp-msg p { color: #6b6f6b; max-width: 26rem; }
.mp-msg button { margin-top: 0.6rem; padding: 0.7rem 1.4rem; border: 0; background: #123D37; color: #fff; font: inherit; cursor: pointer; }
.mp-spinner { width: 28px; height: 28px; border: 2px solid rgba(0, 0, 0, 0.15); border-top-color: #123D37; border-radius: 50%; animation: mp-spin 0.8s linear infinite; }
@keyframes mp-spin { to { transform: rotate(360deg); } }
</style>
