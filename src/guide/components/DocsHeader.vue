<script setup>
import { LANGUAGES } from '../config.js'
import { guidePath } from '../navigation.js'
import { useGuideI18n } from '../useGuideI18n.js'

defineProps({ activeTab: String, menuOpen: Boolean })
const emit = defineEmits(['toggle-menu', 'search', 'language'])
const { t, locale } = useGuideI18n()
const tabs = [
  { id: 'intro', page: 'about' },
  { id: 'guide', page: 'getting-started' },
  { id: 'support', page: 'faq' },
]
</script>
<template>
  <header>
    <div class="top">
      <button class="mobile-menu" :aria-label="t(menuOpen ? 'closeNavigation' : 'openNavigation')" :aria-expanded="menuOpen" aria-controls="chapter-sidebar" @click="emit('toggle-menu')">☰</button>
      <a class="brand" :href="guidePath(locale, 'about')">
        <svg viewBox="0 0 32 32" fill="none" aria-hidden="true"><rect x="2" y="8" width="9" height="17" rx="4" fill="currentColor"/><rect x="13" y="3" width="7" height="22" rx="3.5" fill="currentColor"/><rect x="22" y="12" width="8" height="13" rx="4" fill="currentColor"/></svg>
        <span>{{ t('brand') }}</span>
      </a>
      <div class="header-actions">
        <div class="language-select"><span aria-hidden="true">◎</span><select :value="locale" :aria-label="t('language')" @change="emit('language', $event.target.value)"><option v-for="language in LANGUAGES" :key="language.code" :value="language.code" :lang="language.code">{{ language.label }}</option></select></div>
        <button class="search-trigger" :aria-label="t('search')" @click="emit('search')"><svg class="search-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.5"/><path d="m12 12 5 5" stroke="currentColor" stroke-width="1.5"/></svg><span class="search-text">{{ t('searchButton') }}</span><kbd>⌘ K</kbd></button>
      </div>
    </div>
    <nav class="tabs" :aria-label="t('tabsLabel')"><a v-for="tab in tabs" :key="tab.id" :href="guidePath(locale, tab.page)" :class="{ selected: activeTab === tab.id }" :aria-current="activeTab === tab.id ? 'true' : undefined">{{ t(`tabs.${tab.id}`) }}</a></nav>
  </header>
</template>
