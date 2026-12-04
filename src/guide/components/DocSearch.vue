<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import { useRouter } from 'vue-router'
import { buildSearchIndex, searchDocuments, guidePath } from '../navigation.js'
import { useGuideI18n } from '../useGuideI18n.js'

const props = defineProps({ pages: Array })
const router = useRouter()
const { t, locale } = useGuideI18n()
const dialog = ref(null)
const input = ref(null)
const resultsContainer = ref(null)
const query = ref('')
const selected = ref(0)
const index = computed(() => buildSearchIndex(props.pages, Object.fromEntries(props.pages.map((page) => [page.group, t(`groups.${page.group}`)]))))
const results = computed(() => searchDocuments(index.value, query.value))
watch([query, locale], () => { selected.value = 0 })
async function open() {
  if (dialog.value.open) return
  query.value = ''
  selected.value = 0
  dialog.value.showModal()
  await nextTick()
  input.value.focus()
}
function close() { dialog.value.close() }
function backdrop(event) {
  if (event.target !== dialog.value) return
  const rect = dialog.value.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close()
}
function go(result) {
  close()
  router.push(guidePath(locale.value, result.id, result.section))
}
async function keyboard(event) {
  if (!['ArrowDown', 'ArrowUp', 'Enter'].includes(event.key)) return
  if (event.key === 'Enter' && event.target !== input.value) return
  event.preventDefault()
  if (!results.value.length) return
  if (event.key === 'Enter') { go(results.value[selected.value]); return }
  selected.value = (selected.value + (event.key === 'ArrowDown' ? 1 : -1) + results.value.length) % results.value.length
  await nextTick()
  resultsContainer.value?.querySelectorAll('a')[selected.value]?.scrollIntoView({ block: 'nearest' })
}
defineExpose({ open })
</script>
<template>
  <dialog ref="dialog" :aria-label="t('search')" @click="backdrop" @keydown="keyboard">
    <div class="search-top">
      <span aria-hidden="true">⌕</span>
      <input ref="input" v-model="query" :placeholder="t('searchPlaceholder')" :aria-label="t('searchQuery')" autocomplete="off" aria-describedby="search-result-count">
      <button class="close" :aria-label="t('closeSearch')" @click="close">ESC</button>
    </div>
    <div ref="resultsContainer" class="results">
      <a v-for="(result, index) in results" :key="`${result.id}-${result.section}`" class="result" :class="{ 'is-selected': index === selected }" :href="guidePath(locale, result.id, result.section)" @click="close" @mousemove="selected = index">{{ result.title }}<small>{{ result.excerpt }}</small></a>
      <div v-if="!results.length" class="empty">{{ t('searchEmpty') }}</div>
    </div>
    <div class="search-note"><span>{{ t('searchNote') }}</span><span id="search-result-count" aria-live="polite">{{ t('searchResults', { count: results.length }) }}</span></div>
  </dialog>
</template>
