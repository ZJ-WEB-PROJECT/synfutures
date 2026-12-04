import { useI18n } from 'vue-i18n'

/** Guide chrome copy lives under the shared `guide.*` message namespace. */
export function useGuideI18n() {
  const { t: translate, locale, ...rest } = useI18n()
  function t(key, ...args) {
    return translate(`guide.${key}`, ...args)
  }
  return { t, locale, ...rest }
}
