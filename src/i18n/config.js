/** Shared language list for the marketing site and /guide. */
export const LANGUAGES = [
  { code: 'zh-CN', label: '简体中文' },
  { code: 'zh-TW', label: '繁體中文' },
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
  { code: 'sv', label: 'Svenska' },
  { code: 'it', label: 'Italiano' },
  { code: 'tr', label: 'Türkçe' },
  { code: 'nl', label: 'Nederlands' },
]

export const DEFAULT_LOCALE = 'zh-CN'
export const FALLBACK_LOCALE = 'en'
export const LOCALE_STORAGE_KEY = 'app:locale'

/** Previous keys kept so existing visitors keep their language choice. */
export const LEGACY_LOCALE_KEYS = ['site:locale', 'project-docs:locale']
