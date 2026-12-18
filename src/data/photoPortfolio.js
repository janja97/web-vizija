// Vlastite fotografije studija — učitavaju se same iz src/assets/foto/<kategorija>/.
// Prazna mapa = kategorija se ne prikazuje (nikad ne prikazujemo stock kao vlastiti rad).

const files = import.meta.glob('../assets/foto/*/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true, query: '?url', import: 'default',
})

const labels = { produktna: 'Produktna', tematska: 'Tematska', hrana: 'Hrana' }

function toAlt(path, cat) {
  const name = path.split('/').pop().replace(/\.[^.]+$/, '').replace(/^\d+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim()
  return `${labels[cat]} fotografija${name ? ` — ${name}` : ''} | Web Vizija`
}

export const photoGroups = Object.keys(labels)
  .map((key) => ({
    key,
    label: labels[key],
    photos: Object.keys(files)
      .filter((p) => p.split('/').at(-2) === key)
      .sort()
      .map((p) => ({ src: files[p], alt: toAlt(p, key) })),
  }))
  .filter((g) => g.photos.length)

export const hasOwnPhotos = photoGroups.length > 0
