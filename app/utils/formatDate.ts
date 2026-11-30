export function formatDate(d?: string | Date, lang: Lang = 'pt') {
  if (!d) return ''
  const date = new Date(d)
  if (isNaN(date.getTime())) return String(d)
  return `${date.getUTCDate()} ${i18n[lang].months[date.getUTCMonth()]} ${date.getUTCFullYear()}`
}
