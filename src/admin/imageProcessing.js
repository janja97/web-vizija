// Izrada manjih verzija fotografije u pregledniku prije uploada.
// Original se sprema netaknut (puna kvaliteta), a za brz prikaz u galeriji
// rade se preview (~2000 px) i thumb (~700 px) u WebP formatu.

export const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp']
export const MAX_FILE_SIZE = 50 * 1024 * 1024 // limit Supabase besplatnog plana

async function toBitmap(file) {
  // imageOrientation poštuje EXIF rotaciju (fotografije s mobitela / fotoaparata)
  return createImageBitmap(file, { imageOrientation: 'from-image' })
}

function resize(bitmap, maxSide, quality) {
  const scale = Math.min(1, maxSide / Math.max(bitmap.width, bitmap.height))
  const w = Math.round(bitmap.width * scale)
  const h = Math.round(bitmap.height * scale)
  const canvas = document.createElement('canvas')
  canvas.width = w
  canvas.height = h
  const ctx = canvas.getContext('2d')
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(bitmap, 0, 0, w, h)
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('Obrada slike nije uspjela.'))), 'image/webp', quality))
}

export async function processImage(file) {
  const bitmap = await toBitmap(file)
  try {
    const [preview, thumb] = [await resize(bitmap, 2000, 0.85), await resize(bitmap, 700, 0.8)]
    return { width: bitmap.width, height: bitmap.height, preview, thumb }
  } finally {
    bitmap.close?.()
  }
}

/** Jedna smanjena WebP verzija (za slike u cjenicima) */
export async function resizeToWebp(file, maxSide = 1600, quality = 0.84) {
  const bitmap = await toBitmap(file)
  try {
    return await resize(bitmap, maxSide, quality)
  } finally {
    bitmap.close?.()
  }
}

export function extensionOf(file) {
  const fromName = file.name.split('.').pop()?.toLowerCase()
  if (fromName && /^(jpe?g|png|webp)$/.test(fromName)) return fromName === 'jpeg' ? 'jpg' : fromName
  return { 'image/jpeg': 'jpg', 'image/png': 'png', 'image/webp': 'webp' }[file.type] || 'jpg'
}
