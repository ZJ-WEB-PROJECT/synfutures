<script setup>
import { guidePath } from '../navigation.js'
import { useGuideI18n } from '../useGuideI18n.js'

defineProps({ page: Object, activeSection: Number })
const { t, locale } = useGuideI18n()
</script>
<template>
  <aside class="toc" :aria-label="t('onThisPage')">
    <div class="toc-label">☷ &nbsp; {{ t('onThisPage') }}</div>
    <a v-for="(section, index) in page.sections" :key="index" :href="guidePath(locale, page.id, index)" :class="{ active: activeSection === index }" :aria-current="activeSection === index ? 'location' : undefined">{{ section.title }}</a>
  </aside>
</template>
