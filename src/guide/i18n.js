import { createI18n } from 'vue-i18n'
import zhCN from './locales/zh-CN.json'
import zhTW from './locales/zh-TW.json'
import en from './locales/en.json'
import id from './locales/id.json'
import ja from './locales/ja.json'
import ko from './locales/ko.json'
import pt from './locales/pt.json'
import es from './locales/es.json'
import de from './locales/de.json'
import fr from './locales/fr.json'
import fi from './locales/fi.json'
import hu from './locales/hu.json'
import sk from './locales/sk.json'
import sv from './locales/sv.json'
import it from './locales/it.json'
import tr from './locales/tr.json'
import nl from './locales/nl.json'
import { DEFAULT_LOCALE } from './config.js'

export const docsI18n = createI18n({
  legacy: false,
  locale: DEFAULT_LOCALE,
  fallbackLocale: DEFAULT_LOCALE,
  messages: {
    'zh-CN': zhCN,
    'zh-TW': zhTW,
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
    sv,
    it,
    tr,
    nl,
  },
})

export function useDocsI18n() {
  return docsI18n.global
}
