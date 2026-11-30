import { i18n, altPath, langOf, absUrl } from '../../app/utils/site'

// cada url com as alternativas em inglês e português (hreflang)
export default defineEventHandler(async (event) => {
  const posts = [
    ...await queryCollection(event, 'posts_en').where('draft', '=', false).select('path', 'date').all(),
    ...await queryCollection(event, 'posts_pt').where('draft', '=', false).select('path', 'date').all(),
  ]
  const pages = [
    ...await queryCollection(event, 'pages_en').select('path').all(),
    ...await queryCollection(event, 'pages_pt').select('path').all(),
  ]
  const entries: { path: string, lastmod?: string }[] = [
    { path: '/' }, { path: '/pt' }, { path: '/blog' }, { path: '/pt/blog' },
    ...pages.map(p => ({ path: p.path })),
    ...posts.map(p => ({ path: p.path, lastmod: p.date })),
  ]
  const url = (e: typeof entries[number]) => {
    const en = langOf(e.path) === 'en' ? e.path : altPath(e.path)
    const pt = langOf(e.path) === 'pt' ? e.path : altPath(e.path)
    return `  <url>
    <loc>${absUrl(e.path)}</loc>${e.lastmod ? `\n    <lastmod>${e.lastmod}</lastmod>` : ''}
    <xhtml:link rel="alternate" hreflang="${i18n.en.hreflang}" href="${absUrl(en)}"/>
    <xhtml:link rel="alternate" hreflang="${i18n.pt.hreflang}" href="${absUrl(pt)}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${absUrl(en)}"/>
  </url>`
  }
  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.map(url).join('\n')}
</urlset>
`
})
