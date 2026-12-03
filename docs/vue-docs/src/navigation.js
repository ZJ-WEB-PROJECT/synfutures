import { LANGUAGES, DEFAULT_LOCALE } from './config.js'
export function isLocale(value) { return LANGUAGES.some(item => item.code === value) }
export function makeHash(locale, id = 'about', section = null) {
  const language = isLocale(locale) ? locale : DEFAULT_LOCALE
  return `#/${language}/${encodeURIComponent(id)}${Number.isInteger(section) && section >= 0 ? `/${section}` : ''}`
}
// Accepts new localized URLs and links from the earlier single-file version.
export function parseHash(hash, savedLocale = DEFAULT_LOCALE, pages = []) {
  const fallback = isLocale(savedLocale) ? savedLocale : DEFAULT_LOCALE
  const raw = hash.replace(/^#/, '')
  let locale = fallback, id = 'about', section = null
  if (raw.startsWith('/')) {
    const parts = raw.slice(1).split('/')
    if (isLocale(parts[0])) {
      locale = parts[0]
      try { id = decodeURIComponent(parts[1] || 'about') } catch { id = 'about' }
      if (/^\d+$/.test(parts[2] || '')) section = Number(parts[2])
    }
  } else if (raw) {
    const legacy = raw.match(/^([^/]+?)(?:--(\d+))?$/)
    if (legacy) { id = legacy[1]; section = legacy[2] === undefined ? null : Number(legacy[2]) }
  }
  const page = pages.find(item => item.id === id)
  if (pages.length && !page) { id = 'about'; section = null }
  if (page && section !== null && section >= page.sections.length) section = null
  return { locale, id, section }
}
export function localizeLinks(html, locale) {
  return html.replace(/href="#([a-z0-9-]+?)(?:--(\d+))?"/g, (_, id, section) =>
    `href="${makeHash(locale, id, section === undefined ? null : Number(section))}"`)
}
export function plainText(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim()
}
export function buildSearchIndex(pages, groupLabels = {}) {
  return pages.map(page => ({
    id: page.id, title: page.title, group: groupLabels[page.group] || page.group,
    sections: page.sections.map((section, index) => ({ index, title: section.title, text: plainText(section.html) })),
  }))
}
const normalize = text => text.normalize('NFKC').toLocaleLowerCase()
export function searchDocuments(index, query) {
  const needle = normalize(query.trim())
  const results = []
  for (const page of index) {
    if (!needle || normalize(page.title).includes(needle)) {
      results.push({ id: page.id, section: null, title: page.title, excerpt: page.group, score: 0 })
      continue
    }
    for (const section of page.sections) {
      const titleMatches = normalize(section.title).includes(needle)
      const position = normalize(section.text).indexOf(needle)
      if (!titleMatches && position < 0) continue
      const start = Math.max(0, position - 24)
      const excerpt = section.text.slice(start, start + 140)
      results.push({ id: page.id, section: section.index, title: `${page.title} / ${section.title}`,
        excerpt: `${start ? '…' : ''}${excerpt}${section.text.length > start + 140 ? '…' : ''}`,
        score: page.id === 'contents' ? 3 : titleMatches ? 1 : 2 })
    }
  }
  return results.sort((a,b) => a.score - b.score)
}
