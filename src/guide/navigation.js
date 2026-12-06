import { LANGUAGES, DEFAULT_LOCALE, canonicalLocale } from './config.js'

export function isLocale(value) {
  const code = canonicalLocale(value)
  return LANGUAGES.some((item) => item.code === code)
}

export function resolveLocale(value, fallback = DEFAULT_LOCALE) {
  const code = canonicalLocale(value)
  return isLocale(code) ? code : fallback
}

export function guidePath(locale, id = 'about', section = null) {
  const language = resolveLocale(locale)
  const base = Number.isInteger(section) && section >= 0
    ? `/guide/${encodeURIComponent(id)}/${section}`
    : `/guide/${encodeURIComponent(id)}`
  return `${base}?lang=${encodeURIComponent(language)}`
}

export function localizeLinks(html, locale) {
  return html.replace(/href="#([a-z0-9-]+?)(?:--(\d+))?"/g, (_, id, section) =>
    `href="${guidePath(locale, id, section === undefined ? null : Number(section))}"`)
}

export function plainText(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/\s+/g, ' ').trim()
}

export function buildSearchIndex(pages, groupLabels = {}) {
  return pages.map((page) => ({
    id: page.id,
    title: page.title,
    group: groupLabels[page.group] || page.group,
    sections: page.sections.map((section, index) => ({ index, title: section.title, text: plainText(section.html) })),
  }))
}

const normalize = (text) => text.normalize('NFKC').toLocaleLowerCase()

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
      results.push({
        id: page.id,
        section: section.index,
        title: `${page.title} / ${section.title}`,
        excerpt: `${start ? '…' : ''}${excerpt}${section.text.length > start + 140 ? '…' : ''}`,
        score: page.id === 'contents' ? 3 : titleMatches ? 1 : 2,
      })
    }
  }
  return results.sort((a, b) => a.score - b.score)
}
