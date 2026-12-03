import { createI18n } from 'vue-i18n'
import simplified from './locales/zh-CN.json'
import traditional from './locales/zh-TW.json'
import english from './locales/en.json'
import { DEFAULT_LOCALE } from './config.js'
export const i18n = createI18n({
  legacy: false,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: { 'zh-CN': simplified, 'zh-TW': traditional, en: english },
})
