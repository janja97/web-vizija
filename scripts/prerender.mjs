// Generira statički HTML za svaku rutu, da Google i društvene mreže dobiju puni sadržaj i točan <head>.
// Pokreće se nakon oba vite builda (vidi "build" u package.json).
// Uz HTML generira i sitemap.xml te _redirects (Netlify) za čiste URL-ove bez .html.

import { readFileSync, writeFileSync, rmSync, mkdirSync } from 'node:fs'
import { dirname } from 'node:path'
import { render, prerenderRoutes, pageSeo } from '../dist-ssr/entry-server.mjs'

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')
const meta = (attr, key, content) => (content ? `<meta ${attr}="${key}" content="${escapeAttr(content)}" />` : '')

function renderHead(seo) {
  return [
    `<title>${escapeAttr(seo.title)}</title>`,
    meta('name', 'description', seo.description),
    meta('name', 'robots', seo.noindex ? 'noindex' : 'index, follow, max-image-preview:large'),
    seo.canonical && `<link rel="canonical" href="${seo.canonical}" />`,
    meta('property', 'og:title', seo.title),
    meta('property', 'og:description', seo.description),
    meta('property', 'og:url', seo.canonical),
    meta('property', 'og:locale', seo.ogLocale),
    meta('property', 'og:image', seo.ogImage),
    meta('name', 'twitter:title', seo.title),
    meta('name', 'twitter:description', seo.description),
    meta('name', 'twitter:image', seo.ogImage),
    ...(seo.alternates || []).map(({ hreflang, href }) =>
      `<link rel="alternate" hreflang="${hreflang}" href="${href}" data-hreflang="true" />`),
    seo.jsonLd && `<script type="application/ld+json" id="ld-page">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n  ')
}

// Glavni CSS ugrađuje se izravno u HTML (<style>) — bez zahtjeva koji blokira renderiranje (bolji FCP/LCP).
const template = readFileSync('dist/index.html', 'utf-8').replace(
  /<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/,
  (_, href) => `<style>${readFileSync(`dist${href}`, 'utf-8').replace(/<\/style/gi, '<\\/style')}</style>`,
)

// Preload za LCP sliku (prva slika s fetchpriority="high"), da preglednik krene po nju odmah iz <head>
function lcpPreload(appHtml) {
  const img = appHtml.match(/<img\b[^>]*\bfetchpriority="high"[^>]*>/)?.[0]
  if (!img) return ''
  const attr = (name) => img.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]
  const srcset = attr('srcset')
  return srcset
    ? `<link rel="preload" as="image" imagesrcset="${srcset}" imagesizes="${attr('sizes') || '100vw'}" fetchpriority="high" />`
    : `<link rel="preload" as="image" href="${attr('src')}" fetchpriority="high" />`
}

// Lijeno učitane stranice: iz SSR manifesta (vite build --ssrManifest) za svaku stranicu
// dodajemo modulepreload za njen JS i ugrađujemo njen CSS (inače bi se pojavio tek nakon učitavanja JS-a).
const ssrManifest = JSON.parse(readFileSync('dist/.vite/ssr-manifest.json', 'utf-8'))
const inTemplate = (f) => template.includes(`"${f}"`)
const cssCache = new Map()
const readCss = (f) => cssCache.get(f) ?? cssCache.set(f, readFileSync(`dist${f}`, 'utf-8')).get(f)

function pageAssets(modules) {
  const files = new Set(modules.flatMap((id) => ssrManifest[id] || []))
  const js = [...files].filter((f) => f.endsWith('.js') && !inTemplate(f))
  const css = [...files].filter((f) => f.endsWith('.css') && !f.includes('/assets/index-'))
  return [
    css.length && `<style>${css.map(readCss).join('').replace(/<\/style/gi, '<\\/style')}</style>`,
    ...js.map((f) => `<link rel="modulepreload" crossorigin href="${f}" />`),
  ].filter(Boolean).join('\n  ')
}

for (const { path, file } of prerenderRoutes) {
  const seo = pageSeo(path)
  const { html: appHtml, modules } = await render(path)
  const html = template
    .replace('<html lang="hr">', `<html lang="${seo.lang}">`)
    .replace('<!--seo-head-->', () => [lcpPreload(appHtml), renderHead(seo)].filter(Boolean).join('\n  '))
    .replace('</head>', () => `  ${pageAssets(modules)}\n</head>`)
    .replace('<div id="app"></div>', () => `<div id="app">${appHtml}</div>`)
  mkdirSync(dirname(`dist/${file}`), { recursive: true })
  writeFileSync(`dist/${file}`, html)
  console.log(`prerender: ${path} -> dist/${file}`)
}

// sitemap.xml — iz istih ruta, s datumom builda i hreflang alternativama
const today = new Date().toISOString().slice(0, 10)
const pages = prerenderRoutes.map(({ path }) => pageSeo(path)).filter((seo) => !seo.noindex && seo.canonical)
const urls = pages.map((seo) => [
  '  <url>',
  `    <loc>${seo.canonical}</loc>`,
  `    <lastmod>${today}</lastmod>`,
  ...(seo.alternates || []).map(({ hreflang, href }) =>
    `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}" />`),
  '  </url>',
].join('\n'))
writeFileSync('dist/sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...urls,
  '</urlset>',
  '',
].join('\n'))
console.log(`prerender: sitemap.xml (${urls.length} URL-ova)`)

// app.html — prazna ljuska za admin i galerije klijenata (renderiraju se samo u pregledniku, noindex)
writeFileSync('dist/app.html', template
  .replace('<!--seo-head-->', () => renderHead(pageSeo('/admin'))))
console.log('prerender: app.html (admin + galerije)')

// _redirects — čisti URL-ovi (npr. /fotografija/product) poslužuju odgovarajući .html,
// i kad postoji istoimena mapa (/fotografija.html + /fotografija/…).
const rules = prerenderRoutes
  .filter(({ path }) => path !== '/' && path !== '/404')
  // VAŽNO: bez pravila "/putanja/ → /putanja 301" — Netlify zanemaruje kosu crtu na kraju pri usporedbi,
  // pa bi takvo pravilo preusmjeravalo stranicu samu na sebe (beskonačna petlja). Duplikat s kosom
  // crtom rješava <link rel="canonical">.
  .map(({ path, file }) => `${path}  /${file}  200!`)
const appRules = ['/admin  /app.html  200!', '/admin/*  /app.html  200!', '/galerija/*  /app.html  200!', '/meni/*  /app.html  200!']
writeFileSync('dist/_redirects', `${[...appRules, ...rules].join('\n')}\n`)
console.log(`prerender: _redirects (${rules.length} pravila)`)

rmSync('dist-ssr', { recursive: true, force: true })
rmSync('dist/.vite', { recursive: true, force: true }) // SSR manifest služi samo prerenderu
