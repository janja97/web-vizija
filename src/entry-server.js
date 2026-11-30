import { createMemoryHistory } from 'vue-router'
import { renderToString } from 'vue/server-renderer'
import { createWebVizijaApp } from './createApp'
import { pageSeo, indexablePaths } from './data/seo'

export { pageSeo }

// Rute koje se prerenderiraju: putanja → izlazni fajl u dist/ (npr. /fotografija/product → fotografija/product.html)
export const prerenderRoutes = [
  ...indexablePaths.map((path) => ({ path, file: path === '/' ? 'index.html' : `${path.slice(1)}.html` })),
  { path: '/404', file: '404.html' },
]

export async function render(path) {
  const { app, router } = createWebVizijaApp(createMemoryHistory())
  await router.push(path)
  await router.isReady()
  return renderToString(app)
}
