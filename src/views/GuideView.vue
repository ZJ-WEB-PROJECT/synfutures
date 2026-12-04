<script setup>
import { computed, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { DEFAULT_LOCALE } from '@/guide/config.js'
import { guidePath, isLocale, resolveLocale } from '@/guide/navigation.js'
import { useGuideI18n } from '@/guide/useGuideI18n.js'
import { getGuideDocuments, readStoredLocale, writeStoredLocale } from '@/i18n'
import DocsHeader from '@/guide/components/DocsHeader.vue'
import DocsSidebar from '@/guide/components/DocsSidebar.vue'
import DocArticle from '@/guide/components/DocArticle.vue'
import DocToc from '@/guide/components/DocToc.vue'
import DocSearch from '@/guide/components/DocSearch.vue'
import '@/guide/styles.css'

const route = useRoute()
const router = useRouter()
const { t, locale } = useGuideI18n()
const menuOpen = ref(false)
const search = ref(null)
const main = ref(null)
const shell = ref(null)
const activeSection = ref(0)

function readRoute() {
  const language = resolveLocale(route.query.lang, readStoredLocale(DEFAULT_LOCALE))
  const pages = getGuideDocuments(language)
  let id = String(route.params.id || 'about')
  let section = /^\d+$/.test(route.params.section || '') ? Number(route.params.section) : null
  const found = pages.find((item) => item.id === id)
  if (!found) {
    id = 'about'
    section = null
  } else if (section !== null && section >= found.sections.length) {
    section = null
  }
  return { locale: language, id, section }
}

const current = computed(readRoute)
const pages = computed(() => getGuideDocuments(current.value.locale))
const index = computed(() => Math.max(0, pages.value.findIndex((page) => page.id === current.value.id)))
const page = computed(() => pages.value[index.value])
const groups = computed(() => [...new Set(pages.value.map((item) => item.group))].map((id) => ({
  id,
  pages: pages.value.filter((item) => item.group === id),
})))
const previous = computed(() => pages.value[index.value - 1])
const next = computed(() => pages.value[index.value + 1])
const activeTab = computed(() => {
  if (page.value.group === 'support') return 'support'
  return ['onboarding', 'trading'].includes(page.value.group) ? 'guide' : 'intro'
})

let renderGeneration = 0
let scrollFrame = 0
function trackSection() {
  scrollFrame = 0
  const sections = main.value?.querySelectorAll('section') || []
  let currentIndex = 0
  for (let i = 0; i < sections.length; i += 1) {
    if (sections[i].getBoundingClientRect().top <= 185) currentIndex = i
  }
  activeSection.value = currentIndex
}
function onScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(trackSection)
}
function changeLanguage(code) {
  if (isLocale(code)) router.push(guidePath(code, current.value.id, current.value.section))
}
function closeMenu() { menuOpen.value = false }
function skip() {
  main.value.focus()
  window.scrollTo({ top: 0, behavior: 'instant' })
}
function onLink(event) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target.closest('a')
  if (!link || link.target === '_blank') return
  const url = new URL(link.href, window.location.origin)
  if (url.origin !== window.location.origin || !url.pathname.startsWith('/guide')) return
  event.preventDefault()
  router.push(`${url.pathname}${url.search}`)
}
function keyboard(event) {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    search.value.open()
  }
  if (event.key === 'Escape') closeMenu()
}

watch(current, async (value) => {
  const generation = ++renderGeneration
  const canonical = guidePath(value.locale, value.id, value.section)
  if (route.fullPath !== canonical) {
    router.replace(canonical)
    return
  }
  locale.value = value.locale
  writeStoredLocale(value.locale)
  document.documentElement.lang = value.locale
  menuOpen.value = false
  document.title = `${page.value.title} | ${t('brand')}`
  await nextTick()
  if (generation !== renderGeneration) return
  if (value.section !== null) document.getElementById(`${value.id}--${value.section}`)?.scrollIntoView({ block: 'start', behavior: 'instant' })
  else window.scrollTo({ top: 0, behavior: 'instant' })
  trackSection()
}, { immediate: true, flush: 'post' })

watch(menuOpen, (value) => shell.value?.classList.toggle('menu-open', value))

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  document.addEventListener('keydown', keyboard)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  document.removeEventListener('keydown', keyboard)
  cancelAnimationFrame(scrollFrame)
})
</script>

<template>
  <div ref="shell" class="guide-docs" @click="onLink">
    <a class="skip" href="#guide-main" @click.prevent="skip">{{ t('skip') }}</a>
    <DocsHeader :active-tab="activeTab" :menu-open="menuOpen" @toggle-menu="menuOpen = !menuOpen" @search="search.open()" @language="changeLanguage" />
    <button v-if="menuOpen" class="veil" :aria-label="t('closeNavigation')" @click="closeMenu"></button>
    <DocsSidebar :groups="groups" :current-id="page.id" :current-group="page.group" :menu-open="menuOpen" />
    <main id="guide-main" ref="main" class="main" tabindex="-1">
      <DocArticle :key="`${current.locale}-${page.id}`" :page="page" :previous="previous" :next="next" :count="pages.length" />
    </main>
    <DocToc :page="page" :active-section="activeSection" />
    <DocSearch ref="search" :pages="pages" />
  </div>
</template>
