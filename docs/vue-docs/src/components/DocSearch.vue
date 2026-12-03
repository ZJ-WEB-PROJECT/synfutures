<script setup>
import { ref, computed, nextTick, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { buildSearchIndex, searchDocuments, makeHash } from '../navigation.js'
const props = defineProps({ pages: Array })
const { t, locale } = useI18n()
const dialog = ref(null), input = ref(null), resultsContainer = ref(null), query = ref(''), selected = ref(0)
const index = computed(() => buildSearchIndex(props.pages,Object.fromEntries(props.pages.map(p=>[p.group,t(`groups.${p.group}`)]))))
const results = computed(() => searchDocuments(index.value,query.value))
watch([query, locale], () => { selected.value = 0 })
async function open() {
  if (dialog.value.open) return
  query.value = ''; selected.value = 0
  dialog.value.showModal()
  await nextTick(); input.value.focus()
}
function close() { dialog.value.close() }
function backdrop(event) {
  if (event.target !== dialog.value) return
  const r = dialog.value.getBoundingClientRect()
  if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) close()
}
async function keyboard(event) {
  if (!['ArrowDown','ArrowUp','Enter'].includes(event.key)) return
  if (event.key === 'Enter' && event.target !== input.value) return
  event.preventDefault()
  if (!results.value.length) return
  if (event.key === 'Enter') { const result=results.value[selected.value]; close(); location.hash=makeHash(locale.value,result.id,result.section); return }
  selected.value = (selected.value + (event.key === 'ArrowDown' ? 1 : -1) + results.value.length) % results.value.length
  await nextTick(); resultsContainer.value?.querySelectorAll('a')[selected.value]?.scrollIntoView({block:'nearest'})
}
defineExpose({open})
</script>
<template>
  <dialog ref="dialog" :aria-label="t('search')" @click="backdrop" @keydown="keyboard">
    <div class="search-top"><span aria-hidden="true">⌕</span><input ref="input" v-model="query" :placeholder="t('searchPlaceholder')" :aria-label="t('searchQuery')" autocomplete="off" :aria-describedby="'search-result-count'"><button class="close" :aria-label="t('closeSearch')" @click="close">ESC</button></div>
    <div ref="resultsContainer" class="results"><a v-for="(result,index) in results" :key="`${result.id}-${result.section}`" class="result" :class="{'is-selected':index===selected}" :href="makeHash(locale,result.id,result.section)" @click="close" @mousemove="selected=index">{{ result.title }}<small>{{ result.excerpt }}</small></a><div v-if="!results.length" class="empty">{{ t('searchEmpty') }}</div></div>
    <div class="search-note"><span>{{ t('searchNote') }}</span><span id="search-result-count" aria-live="polite">{{ t('searchResults',{count:results.length}) }}</span></div>
  </dialog>
</template>
