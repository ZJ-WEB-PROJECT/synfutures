<script setup>
import { ref, onBeforeUnmount } from 'vue'
import { guidePath, localizeLinks, plainText } from '../navigation.js'
import { useGuideI18n } from '../useGuideI18n.js'

const props = defineProps({ page: Object, previous: Object, next: Object, count: Number })
const { t, locale } = useGuideI18n()
const copyState = ref('copy')
let timer
onBeforeUnmount(() => clearTimeout(timer))
async function copyPage() {
  const text = [props.page.title, ...props.page.sections.map((section) => `${section.title}\n${plainText(section.html)}`)].join('\n\n')
  try {
    if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(text)
    else throw new Error('Clipboard not available')
    copyState.value = 'copied'
  } catch {
    const previousFocus = document.activeElement
    const input = document.createElement('textarea')
    input.value = text
    input.style.cssText = 'position:fixed;left:-9999px;top:0'
    document.body.append(input)
    input.select()
    try { copyState.value = document.execCommand('copy') ? 'copied' : 'copyFailed' }
    catch { copyState.value = 'copyFailed' }
    finally { input.remove(); previousFocus?.focus() }
  }
  clearTimeout(timer)
  timer = setTimeout(() => { copyState.value = 'copy' }, 2200)
}
</script>
<template>
  <article>
    <div class="article-head">
      <div class="breadcrumb">{{ t('projectName') }} Docs &nbsp; / &nbsp; {{ t(`groups.${page.group}`) }}</div>
      <button class="copy" :aria-label="t('copyLabel')" @click="copyPage"><span aria-live="polite">{{ t(copyState) }}</span></button>
      <h1>{{ page.title }}</h1>
    </div>
    <section v-for="(section, index) in page.sections" :id="`${page.id}--${index}`" :key="index" :data-section-index="index">
      <h2>{{ section.title }}</h2>
      <div class="section-body" v-html="localizeLinks(section.html, locale)"></div>
    </section>
    <nav class="pagination" :aria-label="t('pagination')">
      <a v-if="previous" :href="guidePath(locale, previous.id)"><small>{{ t('previous') }}</small>{{ previous.title }}</a>
      <a v-if="next" class="next" :href="guidePath(locale, next.id)"><small>{{ t('next') }}</small>{{ next.title }}</a>
    </nav>
    <div class="updated">{{ t('chapterCount', { count }) }}</div>
  </article>
</template>
