// título, descrição, canonical, hreflang e open graph de cada página.
// todo título leva nome + o que eu faço; a descrição padrão também.
export function usePageSeo(opts: { title?: string, description?: string, type?: 'website' | 'article' } = {}) {
  const route = useRoute()
  const lang = langOf(route.path)
  const L = i18n[lang]
  const path = route.path.replace(/\/$/, '') || '/'
  const alt = altPath(path)
  const enPath = lang === 'en' ? path : alt
  const ptPath = lang === 'pt' ? path : alt

  const fullTitle = opts.title
    ? `${opts.title} // ${site.name.toLowerCase()}, ${L.role}`
    : `${site.name.toLowerCase()} // ${L.role}`
  const description = opts.description
    ? `${opts.description.replace(/\.$/, '')} — ${site.name.toLowerCase()}, ${L.role}.`
    : `${site.name.toLowerCase()}, ${L.tagline}. ${L.services.map(s => s.name).join(', ')}.`

  useHead({
    title: fullTitle,
    htmlAttrs: { lang: L.htmlLang },
    link: [
      { rel: 'canonical', href: absUrl(path) },
      { rel: 'alternate', hreflang: i18n.en.hreflang, href: absUrl(enPath) },
      { rel: 'alternate', hreflang: i18n.pt.hreflang, href: absUrl(ptPath) },
      { rel: 'alternate', hreflang: 'x-default', href: absUrl(enPath) },
    ],
  })
  useSeoMeta({
    description,
    ogTitle: fullTitle,
    ogDescription: description,
    ogType: opts.type ?? 'website',
    ogUrl: absUrl(path),
    ogSiteName: site.name.toLowerCase(),
    ogLocale: lang === 'en' ? 'en_US' : 'pt_BR',
    ogImage: site.url + '/og.png',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageAlt: `${site.name.toLowerCase()} — ${L.role}`,
    twitterCard: 'summary_large_image',
  })
  return { lang, L }
}
