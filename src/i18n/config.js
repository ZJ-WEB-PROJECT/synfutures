/** Shared language list for the marketing site and /guide. */
export const LANGUAGES = [
  { code: 'zh', label: '简体中文' },
  { code: 'tw', label: '繁體中文' },
  { code: 'en', label: 'English' },
  { code: 'id', label: 'Bahasa Indonesia' },
  { code: 'ja', label: '日本語' },
  { code: 'ko', label: '한국어' },
  { code: 'pt', label: 'Português' },
  { code: 'es', label: 'Español' },
  { code: 'de', label: 'Deutsch' },
  { code: 'fr', label: 'Français' },
  { code: 'fi', label: 'Suomi' },
  { code: 'hu', label: 'Magyar' },
  { code: 'sk', label: 'Slovenčina' },
  { code: 'se', label: 'Svenska' },
  { code: 'it', label: 'Italiano' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'nl', label: 'Nederlands' },
]

/** Old codes still accepted from stored locale and legacy links. */
export const LOCALE_ALIASES = {
  'zh-CN': 'zh',
  'zh-TW': 'tw',
  sv: 'se',
}

export function canonicalLocale(code) {
  return LOCALE_ALIASES[code] || code
}

export const DEFAULT_LOCALE = 'ja'
export const FALLBACK_LOCALE = 'en'
export const LOCALE_STORAGE_KEY = 'app:locale'

/** Previous keys kept so existing visitors keep their language choice. */
export const LEGACY_LOCALE_KEYS = ['site:locale', 'project-docs:locale']
