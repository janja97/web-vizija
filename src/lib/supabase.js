// Supabase klijent — učitava se lijeno, samo na admin i galerija stranicama,
// tako da javni dio stranice ostaje lagan i brz.

let clientPromise = null

export const supabaseConfigured = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY)

export function getSupabase() {
  if (!supabaseConfigured) {
    return Promise.reject(new Error('Supabase nije podešen: dodajte VITE_SUPABASE_URL i VITE_SUPABASE_ANON_KEY u .env'))
  }
  if (!clientPromise) {
    clientPromise = import('@supabase/supabase-js').then(({ createClient }) =>
      createClient(import.meta.env.VITE_SUPABASE_URL, import.meta.env.VITE_SUPABASE_ANON_KEY, {
        // PKCE: link za novu lozinku vraća ?code= umjesto tokena u #hash dijelu URL-a
        auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
      }),
    )
  }
  return clientPromise
}

/** Kriptografski siguran token za link galerije (base64url, 32 znaka = 192 bita) */
export function randomToken(bytes = 24) {
  const arr = crypto.getRandomValues(new Uint8Array(bytes))
  return btoa(String.fromCharCode(...arr)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

/** Prijevod najčešćih Supabase grešaka na hrvatski */
export function errorMessage(err) {
  const msg = err?.message || String(err || '')
  if (/Invalid login credentials/i.test(msg)) return 'Pogrešan e-mail ili lozinka.'
  if (/Email not confirmed/i.test(msg)) return 'E-mail adresa još nije potvrđena.'
  if (/Password should be at least/i.test(msg)) return 'Lozinka mora imati barem 8 znakova.'
  if (/same.*password|different from the old/i.test(msg)) return 'Nova lozinka mora biti drugačija od stare.'
  if (/rate limit|too many/i.test(msg)) return 'Previše pokušaja. Pričekajte nekoliko minuta i pokušajte ponovno.'
  if (/row-level security|permission denied/i.test(msg)) return 'Nemate ovlasti za ovu radnju.'
  if (/Payload too large|exceeded the maximum/i.test(msg)) return 'Datoteka je prevelika (maksimalno 50 MB).'
  if (/Failed to fetch|NetworkError/i.test(msg)) return 'Nema veze sa serverom. Provjerite internet i pokušajte ponovno.'
  return msg || 'Dogodila se greška.'
}
