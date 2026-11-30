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

const template = readFileSync('dist/index.html', 'utf-8')

for (const { path, file } of prerenderRoutes) {
  const seo = pageSeo(path)
  const appHtml = await render(path)
  const html = template
    .replace('<html lang="hr">', `<html lang="${seo.lang}">`)
    .replace('<!--seo-head-->', () => renderHead(seo))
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
