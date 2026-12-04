import { getNewsArticle as fromI18n, getNewsArticles as listFromI18n } from '@/i18n'

export function getNewsArticles(code) {
  return listFromI18n(code)
}

export function getNewsArticle(slug, code) {
  return fromI18n(slug, code)
}
