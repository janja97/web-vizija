// ═══════════════════════════════════════════════════════════
// Edge funkcija: gallery
// Javni pristup galeriji ISKLJUČIVO preko tajnog tokena iz linka.
//
// POST { token } → { gallery, photos[], studio }
//   - provjerava je li galerija aktivna i nije li istekla
//   - vraća privremene (1 h) potpisane linkove: thumb, preview i (ako je dopušteno) original za preuzimanje
//   - koristi service role ključ koji postoji samo na serveru (nikad u pregledniku)
// ═══════════════════════════════════════════════════════════

import { createClient } from 'npm:@supabase/supabase-js@2.119.2'

const SIGNED_URL_TTL = 60 * 60 // 1 sat
const TOKEN_RE = /^[A-Za-z0-9_-]{24,64}$/

// VAŽNO: funkciju postavite s ISKLJUČENIM "Verify JWT" — novi publishable ključevi (sb_publishable_…)
// nisu JWT. Funkcija je namjerno javna; zaštitu čini tajni token galerije koji se provjerava ispod.
let corsHeaders: Record<string, string> = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
}

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  })

Deno.serve(async (req) => {
  // Dopusti zaglavlja koja preglednik najavi (novije verzije supabase-js šalju dodatna)
  const requested = req.headers.get('access-control-request-headers')
  corsHeaders = {
    ...corsHeaders,
    'Access-Control-Allow-Headers': requested || 'authorization, x-client-info, apikey, content-type',
  }
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'method_not_allowed' }, 405)

  let token = ''
  try {
    token = String((await req.json())?.token ?? '')
  } catch {
    return json({ error: 'bad_request' }, 400)
  }
  // Ista poruka za nepostojeće, neaktivne i istekle galerije — ne otkrivamo koja je situacija
  const notFound = () => json({ error: 'not_found' }, 404)
  if (!TOKEN_RE.test(token)) return notFound()

  const supabase = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!, {
    auth: { persistSession: false },
  })

  const { data: gallery, error } = await supabase
    .from('galleries')
    .select('id, title, client_name, shoot_date, message, is_active, allow_download, expires_at, cover_photo_id, view_count')
    .eq('token', token)
    .maybeSingle()

  if (error) return json({ error: 'server_error' }, 500)
  if (!gallery || !gallery.is_active) return notFound()
  if (gallery.expires_at && new Date(gallery.expires_at) < new Date()) return json({ error: 'expired' }, 410)

  const { data: photos, error: photosError } = await supabase
    .from('gallery_photos')
    .select('id, file_name, full_path, preview_path, thumb_path, width, height, size_bytes')
    .eq('gallery_id', gallery.id)
    .order('position', { ascending: true })
    .order('created_at', { ascending: true })

  if (photosError) return json({ error: 'server_error' }, 500)

  const bucket = supabase.storage.from('galleries')
  const sign = async (paths: string[], download = false) => {
    if (!paths.length) return new Map<string, string>()
    const { data } = await bucket.createSignedUrls(paths, SIGNED_URL_TTL, download ? { download: true } : undefined)
    return new Map((data ?? []).filter((d) => d.signedUrl).map((d) => [d.path!, d.signedUrl]))
  }

  const list = photos ?? []
  const thumbs = await sign(list.map((p) => p.thumb_path || p.full_path))
  const previews = await sign(list.map((p) => p.preview_path || p.full_path))
  const originals = gallery.allow_download ? await sign(list.map((p) => p.full_path), true) : new Map()

  const { data: settings } = await supabase
    .from('settings')
    .select('studio_name, contact_email, contact_phone')
    .eq('id', 1)
    .maybeSingle()

  // Statistika pregleda (ne blokira odgovor ako ne uspije)
  await supabase
    .from('galleries')
    .update({ view_count: (gallery.view_count ?? 0) + 1, last_viewed_at: new Date().toISOString() })
    .eq('id', gallery.id)

  return json({
    gallery: {
      title: gallery.title,
      client_name: gallery.client_name,
      shoot_date: gallery.shoot_date,
      message: gallery.message,
      allow_download: gallery.allow_download,
      expires_at: gallery.expires_at,
      cover_photo_id: gallery.cover_photo_id,
    },
    photos: list.map((p) => ({
      id: p.id,
      file_name: p.file_name,
      width: p.width,
      height: p.height,
      size_bytes: p.size_bytes,
      thumb: thumbs.get(p.thumb_path || p.full_path) ?? null,
      preview: previews.get(p.preview_path || p.full_path) ?? null,
      download: originals.get(p.full_path) ?? null,
    })),
    studio: settings ?? null,
    expires_in: SIGNED_URL_TTL,
  })
})
