<script setup>
import { useI18n } from 'vue-i18n'
import { makeHash } from '../navigation.js'
defineProps({ page: Object, activeSection: Number })
const { t, locale } = useI18n()
</script>
<template>
  <aside class="toc" :aria-label="t('onThisPage')"><div class="toc-label">☷ &nbsp; {{ t('onThisPage') }}</div><a v-for="(section,index) in page.sections" :key="index" :href="makeHash(locale,page.id,index)" :class="{active:activeSection===index}" :aria-current="activeSection===index ? 'location' : undefined">{{ section.title }}</a></aside>
</template>
