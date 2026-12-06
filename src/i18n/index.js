import { computed } from 'vue'
import { createI18n, useI18n } from 'vue-i18n'
import {
  DEFAULT_LOCALE,
  FALLBACK_LOCALE,
  LANGUAGES,
  LEGACY_LOCALE_KEYS,
  LOCALE_STORAGE_KEY,
  canonicalLocale,
} from './config.js'
import en from './locales/en'
import zh from './locales/zh'
import tw from './locales/tw'
import id from './locales/id'
import ja from './locales/ja'
import ko from './locales/ko'
import pt from './locales/pt'
import es from './locales/es'
import de from './locales/de'
import fr from './locales/fr'
import fi from './locales/fi'
import hu from './locales/hu'
import sk from './locales/sk'
import se from './locales/se'
import it from './locales/it'
import tr from './locales/tr'
import nl from './locales/nl'

export {
  DEFAULT_LOCALE,
  FALLBACK_LOCALE,
  LANGUAGES,
  LOCALE_STORAGE_KEY,
} from './config.js'

/** @deprecated Prefer `LANGUAGES`. */
export const SITE_LANGUAGES = LANGUAGES
/** @deprecated Prefer `LOCALE_STORAGE_KEY`. */
export const SITE_LOCALE_KEY = LOCALE_STORAGE_KEY

const localeModules = {
  zh,
  tw,
  en,
  id,
  ja,
  ko,
  pt,
  es,
  de,
  fr,
  fi,
  hu,
  sk,
  se,
  it,
  tr,
  nl,
}

export function isSiteLocale(code) {
  return LANGUAGES.some((item) => item.code === code)
}

export function readStoredLocale(fallback = DEFAULT_LOCALE) {
  try {
    for (const key of [LOCALE_STORAGE_KEY, ...LEGACY_LOCALE_KEYS]) {
      const saved = canonicalLocale(localStorage.getItem(key))
      if (isSiteLocale(saved)) return saved
    }
  } catch { /* private storage */ }
  return fallback
}

export function writeStoredLocale(code) {
  if (!isSiteLocale(code)) return
  try {
    localStorage.setItem(LOCALE_STORAGE_KEY, code)
  } catch { /* private storage */ }
}

const messages = Object.fromEntries(
  LANGUAGES.map(({ code }) => [code, localeModules[code] || en]),
)

const i18n = createI18n({
  legacy: false,
  locale: typeof window === 'undefined' ? FALLBACK_LOCALE : readStoredLocale(DEFAULT_LOCALE),
  fallbackLocale: FALLBACK_LOCALE,
  warnHtmlMessage: false,
  messages,
})

/** Apply a locale to the shared i18n instance, storage, and document language. */
export function applySiteLocale(code) {
  const locale = canonicalLocale(code)
  if (!isSiteLocale(locale)) return ''
  i18n.global.locale.value = locale
  writeStoredLocale(locale)
  if (typeof document !== 'undefined') {
    document.documentElement.lang = locale
  }
  return locale
}

/** Guide article pages for a locale (from the unified locale module). */
export function getGuideDocuments(code = i18n.global.locale.value) {
  const packs = i18n.global.messages.value
  const docs = packs[code]?.guideDocuments
    || packs[DEFAULT_LOCALE]?.guideDocuments
    || packs[FALLBACK_LOCALE]?.guideDocuments
  return Array.isArray(docs) ? docs : []
}

/** News article cards/detail copy for a locale. */
export function getNewsArticles(code = i18n.global.locale.value) {
  const packs = i18n.global.messages.value
  const items = packs[code]?.news?.articleItems
    || packs[DEFAULT_LOCALE]?.news?.articleItems
    || packs[FALLBACK_LOCALE]?.news?.articleItems
  return Array.isArray(items) ? items : []
}

export function getNewsArticle(slug, code = i18n.global.locale.value) {
  return getNewsArticles(code).find((item) => item.slug === slug) || null
}

/** 读取当前语言下的数组文案 */
export function useLocaleList(path) {
  const { messages: localeMessages, locale } = useI18n()
  return computed(() => {
    const value = path.split('.').reduce((acc, key) => acc?.[key], localeMessages.value[locale.value])
    return Array.isArray(value) ? value : []
  })
}

export default i18n
