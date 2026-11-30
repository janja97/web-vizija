// Preuzimanje više fotografija kao jedne ZIP datoteke.
// - Chrome/Edge: ZIP se zapisuje izravno na disk (bez punjenja memorije, radi i za velike galerije)
// - ostali preglednici: ZIP se sastavi u memoriji pa preuzme
// Fotografije se ne komprimiraju ponovno (JPEG je već komprimiran) — originali ostaju netaknuti.

/** Jedinstvena imena datoteka unutar ZIP-a (foto.jpg, foto-2.jpg …) */
function uniqueNames(files) {
  const seen = new Map()
  return files.map((f) => {
    const clean = (f.name || 'fotografija.jpg').replace(/[\\/:*?"<>|]+/g, '_')
    const n = (seen.get(clean.toLowerCase()) || 0) + 1
    seen.set(clean.toLowerCase(), n)
    if (n === 1) return { ...f, name: clean }
    const dot = clean.lastIndexOf('.')
    return { ...f, name: dot > 0 ? `${clean.slice(0, dot)}-${n}${clean.slice(dot)}` : `${clean}-${n}` }
  })
}

export function safeZipName(title) {
  const base = (title || 'galerija')
    .normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D')
    .replace(/[^A-Za-z0-9]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase()
  return `${base || 'galerija'}.zip`
}

/**
 * @param {{ name: string, url: string, size?: number }[]} files
 * @param {string} zipName
 * @param {(done: number, total: number) => void} [onProgress]
 */
export async function downloadZip(files, zipName, onProgress) {
  // Prozor "Spremi kao" mora se otvoriti odmah nakon klika (prije bilo kakvog čekanja)
  let handle = null
  if (typeof window.showSaveFilePicker === 'function') {
    try {
      handle = await window.showSaveFilePicker({
        suggestedName: zipName,
        types: [{ description: 'ZIP arhiva', accept: { 'application/zip': ['.zip'] } }],
      })
    } catch (e) {
      if (e?.name === 'AbortError') return false // korisnik je odustao
      handle = null // npr. nije dopušteno u iframeu → preuzimanje preko memorije
    }
  }

  const { downloadZip: makeZip } = await import('client-zip')
  const list = uniqueNames(files)
  let done = 0
  onProgress?.(0, list.length)

  // Fotografije se preuzimaju jedna po jedna dok se ZIP slaže
  async function* entries() {
    for (const f of list) {
      const res = await fetch(f.url)
      if (!res.ok) throw new Error(`Fotografija „${f.name}” nije dostupna (${res.status}).`)
      yield { name: f.name, input: res }
      done++
      onProgress?.(done, list.length)
    }
  }

  const zip = makeZip(entries())

  // Chrome / Edge: izravno na disk
  if (handle) {
    const writable = await handle.createWritable()
    await zip.body.pipeTo(writable)
    onProgress?.(list.length, list.length)
    return true
  }

  // Ostali preglednici: preko memorije
  const blob = await zip.blob()
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = zipName
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
  return true
}
