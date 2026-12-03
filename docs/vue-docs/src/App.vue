<script setup>
import { computed, nextTick, onMounted, onBeforeUnmount, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { documents } from './content/index.js'
import { DEFAULT_LOCALE, LOCALE_STORAGE_KEY } from './config.js'
import { parseHash, makeHash, isLocale } from './navigation.js'
import DocsHeader from './components/DocsHeader.vue'
import DocsSidebar from './components/DocsSidebar.vue'
import DocArticle from './components/DocArticle.vue'
import DocToc from './components/DocToc.vue'
import DocSearch from './components/DocSearch.vue'
const { t, locale } = useI18n()
function storedLocale() {
  try { const saved=localStorage.getItem(LOCALE_STORAGE_KEY); return isLocale(saved) ? saved : DEFAULT_LOCALE }
  catch { return DEFAULT_LOCALE }
}
const route = ref(parseHash(location.hash, storedLocale(), documents[DEFAULT_LOCALE]))
const menuOpen = ref(false), search = ref(null), main = ref(null), activeSection = ref(0)
const pages = computed(() => documents[route.value.locale])
const index = computed(() => Math.max(0,pages.value.findIndex(p=>p.id===route.value.id)))
const page = computed(() => pages.value[index.value])
const groups = computed(() => [...new Set(pages.value.map(p=>p.group))].map(id=>({id,pages:pages.value.filter(p=>p.group===id)})))
const previous = computed(() => pages.value[index.value-1]), next = computed(() => pages.value[index.value+1])
const activeTab = computed(() => page.value.group==='support' ? 'support' : ['onboarding','trading'].includes(page.value.group) ? 'guide' : 'intro')
function canonicalize() {
  const canonical=makeHash(route.value.locale,route.value.id,route.value.section)
  if (location.hash!==canonical) {
    try { history.replaceState(null,'',canonical) } catch { location.hash=canonical }
  }
}
function syncRoute() {
  route.value=parseHash(location.hash,locale.value,documents[DEFAULT_LOCALE])
  canonicalize()
}
function changeLanguage(code) {
  if (isLocale(code)) location.hash=makeHash(code,route.value.id,route.value.section)
}
function closeMenu() { menuOpen.value=false }
function skip() { main.value.focus(); window.scrollTo({top:0,behavior:'instant'}) }
let renderGeneration=0, scrollFrame=0
function trackSection() {
  scrollFrame=0
  const sections=main.value?.querySelectorAll('section') || []
  let current=0
  for (let i=0;i<sections.length;i++) { if (sections[i].getBoundingClientRect().top<=185) current=i }
  activeSection.value=current
}
function onScroll() { if (!scrollFrame) scrollFrame=requestAnimationFrame(trackSection) }
watch(route, async value=>{
  const generation=++renderGeneration
  locale.value=value.locale
  document.documentElement.lang=value.locale
  try { localStorage.setItem(LOCALE_STORAGE_KEY,value.locale) } catch { /* Private/restricted storage is supported. */ }
  menuOpen.value=false
  document.title=`${page.value.title} | ${t('brand')}`
  document.querySelector('meta[name="description"]')?.setAttribute('content',t('description'))
  await nextTick()
  if (generation!==renderGeneration) return
  if (value.section!==null) document.getElementById(`${value.id}--${value.section}`)?.scrollIntoView({block:'start',behavior:'instant'})
  else window.scrollTo({top:0,behavior:'instant'})
  trackSection()
},{immediate:true,flush:'post'})
watch(menuOpen,value=>document.body.classList.toggle('menu-open',value))
function keyboard(event) {
  if ((event.metaKey||event.ctrlKey)&&event.key.toLowerCase()==='k') { event.preventDefault();search.value.open() }
  if (event.key==='Escape') closeMenu()
}
onMounted(()=>{
  canonicalize()
  window.addEventListener('hashchange',syncRoute)
  window.addEventListener('scroll',onScroll,{passive:true})
  document.addEventListener('keydown',keyboard)
})
onBeforeUnmount(()=>{
  window.removeEventListener('hashchange',syncRoute)
  window.removeEventListener('scroll',onScroll)
  document.removeEventListener('keydown',keyboard)
  cancelAnimationFrame(scrollFrame)
  document.body.classList.remove('menu-open')
})
</script>
<template>
  <a class="skip" href="#main" @click.prevent="skip">{{ t('skip') }}</a>
  <DocsHeader :active-tab="activeTab" :menu-open="menuOpen" @toggle-menu="menuOpen=!menuOpen" @search="search.open()" @language="changeLanguage" />
  <button v-if="menuOpen" class="veil" :aria-label="t('closeNavigation')" @click="closeMenu"></button>
  <DocsSidebar :groups="groups" :current-id="page.id" :current-group="page.group" :menu-open="menuOpen" />
  <main id="main" ref="main" class="main" tabindex="-1"><DocArticle :key="`${route.locale}-${page.id}`" :page="page" :previous="previous" :next="next" :count="pages.length" /></main>
  <DocToc :page="page" :active-section="activeSection" />
  <DocSearch ref="search" :pages="pages" />
</template>
