// Stanje prijave za admin dio. Pristup ima samo korisnik koji je
// (1) prijavljen i (2) upisan u tablicu `admins` (provjera is_admin() u bazi).

import { reactive } from 'vue'
import { getSupabase } from '../lib/supabase'

export const auth = reactive({
  ready: false,
  session: null,
  isAdmin: false,
})

let initPromise = null

async function refreshAdmin(supabase) {
  if (!auth.session) { auth.isAdmin = false; return }
  const { data, error } = await supabase.rpc('is_admin')
  auth.isAdmin = !error && data === true
}

export function initAuth() {
  if (!initPromise) {
    initPromise = (async () => {
      const supabase = await getSupabase()
      const { data } = await supabase.auth.getSession()
      auth.session = data.session
      await refreshAdmin(supabase)
      supabase.auth.onAuthStateChange((_event, session) => {
        auth.session = session
        // Supabase preporučuje ne čekati druge pozive unutar callbacka
        setTimeout(() => refreshAdmin(supabase), 0)
      })
      auth.ready = true
    })().catch((err) => {
      initPromise = null
      auth.ready = true
      throw err
    })
  }
  return initPromise
}

export async function signIn(email, password) {
  const supabase = await getSupabase()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  auth.session = data.session
  await refreshAdmin(supabase)
  if (!auth.isAdmin) {
    await supabase.auth.signOut()
    auth.session = null
    throw new Error('Ovaj račun nema administratorski pristup.')
  }
}

export async function signOut() {
  const supabase = await getSupabase()
  await supabase.auth.signOut()
  auth.session = null
  auth.isAdmin = false
}

export async function sendPasswordReset(email) {
  const supabase = await getSupabase()
  // Na live verziji uvijek vodi na webvizija.com; lokalno (npm run dev) na localhost.
  // Ta adresa mora biti u Supabase → Authentication → URL Configuration → Redirect URLs.
  const origin = import.meta.env.DEV ? window.location.origin : 'https://webvizija.com'
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/admin/nova-lozinka`,
  })
  if (error) throw error
}

export async function updatePassword(newPassword, currentPassword) {
  const supabase = await getSupabase()
  // Kod promjene iz postavki najprije potvrdi trenutnu lozinku
  if (currentPassword !== undefined) {
    const email = auth.session?.user?.email
    const { error: reauthError } = await supabase.auth.signInWithPassword({ email, password: currentPassword })
    if (reauthError) throw new Error('Trenutna lozinka nije ispravna.')
  }
  const { error } = await supabase.auth.updateUser({ password: newPassword })
  if (error) throw error
}
