import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { render, routes } from './dist-ssr/entry-server.js'

const SITE = 'https://www.lennyfit.fr'
const template = readFileSync('dist/index.html', 'utf8')
const escape = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')

assert(template.includes('<!--seo-->') && template.includes('<!--app-->'), 'Marqueurs absents de index.html')

const urls = []
for (const { name, path, meta } of routes) {
  const notFound = name === 'NotFound'
  const url = SITE + path
  const title = escape(meta.title)
  const description = escape(meta.description)
  const head = [
    `<title>${title}</title>`,
    `<meta name="description" content="${description}" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    ...(notFound
      ? ['<meta name="robots" content="noindex" />']
      : [`<meta property="og:url" content="${url}" />`, `<link rel="canonical" href="${url}" />`]),
  ].join('\n    ')

  const body = await render(notFound ? '/404' : path)
  assert.equal(body.match(/<h1[\s>]/g)?.length, 1, `${path} doit contenir un seul h1`)

  const file = notFound ? '404' : path === '/' ? 'index' : path.slice(1)
  writeFileSync(
    `dist/${file}.html`,
    template.replace('<!--seo-->', () => head).replace('<!--app-->', () => body),
  )
  if (!notFound) urls.push(`  <url><loc>${url}</loc></url>`)
}

writeFileSync(
  'dist/sitemap.xml',
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`,
)
console.log(`${routes.length} pages prérendues, ${urls.length} URL dans le sitemap`)
