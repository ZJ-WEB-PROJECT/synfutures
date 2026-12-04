<template>
  <header class="header" :class="{ 'is-apps': route.path === '/apps' }">
    <div class="bar">
      <div class="cluster">
        <RouterLink class="chip brand" to="/" @click="open = false">
          <svg width="100%" height="100%" viewBox="0 0 856 200" preserveAspectRatio="xMinYMid meet"
            role="img"><!--?xml version="1.0" encoding="UTF-8"?-->
            <svg overflow="visible" id="Layer_1" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 856 200">
              <defs>
              </defs>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-1"
                d="M152.75393,98.33694c0,49.53839-30.41458,65.4366-46.54323,51.38164-13.13338-11.52047-17.05043-35.94411-36.86579-38.47859-25.11487-2.99537-27.419,30.41426-44.00855,30.41426-19.35459,0-23.04117-27.87978-23.04117-42.39574,0-14.74629,4.14741-34.7921,20.50659-34.7921,19.12413,0,20.27625,28.80147,44.23899,27.18856,23.7324-1.61291,24.19319-31.56639,39.86116-44.23897,13.59385-11.29016,45.852.69123,45.852,50.92094Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M523.94462,144.42077v-66.35849h8.52543v13.36383c1.84356-4.37783,4.60785-8.06432,8.75588-10.82935,3.9165-2.76493,8.52543-4.37773,13.82459-4.37773,1.3827,0,2.53494,0,3.68609.23034v8.29488c-1.61204-.23045-2.99474-.23045-4.14698-.23045-4.37737,0-8.29495.92168-11.52013,2.99537-3.22623,2.07369-5.76114,4.83862-7.60366,8.52522-1.84356,3.6866-2.76533,8.06443-2.76533,12.90305v35.71378h-8.75588v-.23045Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M579.93659,142.80831l-.4609,1.84325h-26.95901l.4609-1.84325c7.37321-.69123,10.59944-2.99537,11.75169-8.52522l15.20732-71.65799c1.61204-7.37309-.69135-8.52521-8.52546-6.91231l.4609-1.84331,16.58891-5.52988h1.84353l-18.202,86.17383c-1.3827,5.29951.69135,7.60365,7.83411,8.29488Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M610.58051,142.80575l-.4609,1.84335h-27.18835l.4609-1.84335c7.37321-.69123,10.59944-2.99537,11.75169-8.52522l9.2157-43.77821c1.61315-7.37309-.4609-8.52522-8.52546-6.91231l.4609-1.84325,16.59002-5.52995h1.84353l-12.21148,58.06372c-1.15225,5.52984.92069,7.83398,8.06345,8.52522ZM615.18944,52.02367c3.68609,0,5.99052,2.76499,5.52962,6.45148-.4609,3.6866-3.68713,6.22118-7.14276,6.22118-3.68713,0-6.22096-2.76492-5.76007-6.22118.23045-3.68649,3.45564-6.45148,7.37321-6.45148Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M657.12526,164.00282l7.37321-34.33142c-4.60788,10.13812-14.51598,17.05043-24.65347,17.05043-16.58996,0-24.42407-15.66797-19.35424-38.93948,3.45564-17.05044,18.66289-31.56639,36.6345-31.56639,8.29501,0,15.20726,3.6866,17.97265,9.21645l6.22096-9.21645h1.84353l-18.89439,87.78686c-1.38159,5.99052,3.45668,7.14275,8.29495,8.06454l-.4609,1.84356h-31.10482l.4609-1.84356c9.2157-.92178,14.51598-2.07401,15.66712-8.06454ZM644.45288,141.88322c8.52539,0,17.05085-7.3732,21.19777-16.12876l5.52968-26.26688c1.38263-9.4469-2.99474-19.35457-16.12801-19.35457-12.44193,0-23.04137,11.29014-26.49811,27.64934-4.14692,20.0458,1.8436,34.10087,15.89867,34.10087Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M776.01826,142.80575l-.4609,1.84335h-27.18835l.4609-1.84335c7.37321-.69123,10.5984-2.99537,11.75058-8.52522l9.21681-43.77821c1.61204-7.37309-.4609-8.52522-8.52546-6.91231l.4609-1.84325,16.58891-5.52995h1.84353l-12.21148,58.06372c-1.15225,5.52984.9218,7.83398,8.06456,8.52522ZM780.62608,52.02367c3.68713,0,5.99058,2.76499,5.52968,6.45148-.4609,3.6866-3.68609,6.22118-7.14276,6.22118-3.68609,0-6.22096-2.76492-5.76007-6.22118.46083-3.68649,3.68713-6.45148,7.37315-6.45148Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M737.53697,134.51289l6.22096-29.26225,5.99162-28.57102h-1.8436l-16.58996,5.52985-.4609,1.84335c7.83411-1.61291,9.90816-.46079,8.52546,6.91231l-7.83411,37.32668c-8.75584,8.06444-14.74636,12.90305-22.35002,12.90305-9.2157,0-14.05508-6.22107-11.75065-17.05043l10.1375-47.46481h-1.84249l-16.58996,5.52985-.4609,1.84335c7.83411-1.61291,10.13854-.46079,8.52539,6.91231l-7.1427,34.10087c-2.76539,12.67271,3.68602,21.88915,15.43771,21.88915,7.83411,0,14.74642-4.37782,25.57521-15.89841l-.4609,2.30414-2.30339,11.29014h17.28026l.4609-2.07369c-7.60366-.23045-9.67764-2.30415-8.52546-8.06444Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M848.36651,73.68191l5.30027-25.57569h-1.8436l-16.58996,5.52988-.4609,1.84326c7.83411-1.61285,9.90809-.46079,8.52546,6.91242l-4.60788,21.88905c-2.99578-4.83861-9.44719-8.06443-16.82041-8.06443-18.202,0-33.17887,14.51595-37.09645,32.71841-4.60788,22.11949,2.99578,37.78746,19.58469,37.78746,10.36899,0,20.27708-7.14275,24.88497-17.28077l-1.15225,5.76029-2.07398,9.44679,17.22662.00265.51558-2.07635c-7.14276-.69123-9.21681-2.99537-8.06456-8.52522l12.67238-60.36775ZM829.93407,125.52444c-3.91758,8.986-12.67238,16.3592-21.19784,16.3592-14.05508,0-20.04559-14.05506-16.12906-32.94885,3.68713-17.74167,14.51591-28.80136,26.9579-28.80136,13.36373,0,17.7422,10.59891,15.89861,20.0458l-.69135,2.99526-4.83827,22.34994Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M223.53949,144.41631V48.33475h9.2157v41.70445h56.22026v-41.70445h8.98633v96.31201h-8.98633v-46.77358h-56.22026v46.77358h-9.2157v-.23045Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M377.68217,174.2682v-95.62042h8.52543v12.21182c2.30446-4.14738,5.2992-7.60354,9.6766-10.13812,4.14803-2.53448,8.75588-3.91694,14.05612-3.91694,6.22096,0,11.52016,1.6128,16.12801,4.60817,4.60893,2.99537,8.06453,7.14275,10.59944,12.44226,2.53384,5.2994,3.68609,11.29014,3.68609,17.972,0,6.91241-1.15225,12.90305-3.68609,18.20256-2.53491,5.29951-6.22096,9.44689-10.59944,12.6726-4.60785,2.99537-9.90705,4.60827-15.66819,4.60827-5.06875,0-9.44615-1.15212-13.82463-3.6866-4.14695-2.30414-7.37318-5.99073-9.90702-10.59891v41.47375h-8.98633v-.23044ZM408.55765,140.16765c4.60785,0,8.52543-1.15212,11.98106-3.6866,3.45668-2.53459,5.99052-5.76029,8.06453-10.13813,1.84356-4.37783,2.76536-9.21644,2.76536-14.74629s-.9218-10.36857-2.76536-14.51595c-1.84356-4.14738-4.60785-7.60354-8.06453-9.90768-3.45564-2.30414-7.37321-3.45616-11.98106-3.45616-4.37848,0-8.29498,1.15202-11.75169,3.45616-3.4556,2.30414-6.22096,5.52984-8.06345,9.90768-1.84356,4.14739-2.99581,9.21645-2.99581,14.74629s.9218,10.59902,2.99581,14.7464c1.84249,4.37783,4.60785,7.60354,8.06345,10.13813,3.45671,2.53447,7.37321,3.45615,11.75169,3.45615Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M482.13894,147.27337c-6.22096,0-11.75061-1.38246-16.58891-4.14738-4.83934-2.76493-8.52543-6.91231-11.06034-12.21182-2.53384-5.2994-3.9165-11.75092-3.9165-19.12413,0-6.68186,1.38266-12.6726,4.14695-17.97211,2.76536-5.2994,6.45141-9.44679,11.06034-12.44216,4.60785-2.99537,9.90705-4.60828,15.66712-4.60828,6.22204,0,11.52124,1.38246,16.12909,4.37783,4.37848,2.76492,7.83408,6.91231,10.13854,11.98137,2.30339,5.2995,3.45564,11.29014,3.45564,18.20255v1.84325h-52.07225c0,5.76029.9218,10.59891,2.99474,14.7464,2.07401,4.14739,4.60893,7.14276,8.06453,9.21645,3.45671,2.0737,7.60366,3.22571,11.98106,3.22571,5.30024,0,9.67764-1.15201,13.3648-3.6866,3.4556-2.53448,5.76007-6.45152,6.45141-11.52059h8.52435c-.69027,4.14738-2.07294,8.06443-4.60785,11.29025-2.30446,3.22571-5.52962,5.99063-9.67764,7.83398-3.68609,1.84325-8.52439,2.99527-14.05508,2.99527ZM501.95515,106.72098c0-6.91231-1.84356-12.44216-5.53072-16.58954-3.68605-4.14749-8.52435-6.22118-14.97684-6.22118-6.22096,0-11.28971,2.07369-15.20622,6.45152-3.91758,4.37783-6.22204,9.67734-6.91231,16.3592h42.62609Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M523.88312,144.41851v-66.35849h8.52543v13.36383c1.84356-4.37783,4.60785-8.06432,8.75588-10.82935,3.9165-2.76493,8.52543-4.37773,13.82459-4.37773,1.3827,0,2.53494,0,3.68609.23034v8.29488c-1.61204-.23045-2.99474-.23045-4.14698-.23045-4.37737,0-8.29495.92168-11.52013,2.99537-3.22623,2.07369-5.76114,4.83862-7.60366,8.52522-1.84356,3.6866-2.76533,8.06443-2.76533,12.90305v35.71378h-8.75588v-.23045Z">
              </path>
              <path fill="var(--token-6f446d9a-1f9c-4efa-9e31-af43d71c9cdd, rgb(3, 33, 28))" class="cls-2"
                d="M321.70763,174.5l12.46521-31.0269-26.87106-64.82398h9.6962l17.59137,43.77018c1.10761,2.86325,2.53865,6.37222,4.29313,10.5269l4.15585-10.66535,16.34416-43.63173h9.28085l-37.53757,95.85089h-9.41813Z">
              </path>
            </svg></svg>
        </RouterLink>

        <template v-for="item in links" :key="item.key">
          <RouterLink custom :to="item.to" v-slot="{ href, navigate }">
            <a class="chip nav-link" :class="{ 'is-on': isOn(item) }" :href="href"
              :aria-current="isOn(item) ? 'page' : undefined" @click="onNav($event, navigate)">{{ $t(item.key) }}</a>
          </RouterLink>
        </template>
      </div>

      <div class="cluster">
        <div class="language" ref="langMenuEl">
          <button
            type="button"
            class="chip language-trigger"
            :aria-label="$t('nav.language')"
            :aria-expanded="langOpen"
            aria-haspopup="listbox"
            @click="toggleLangMenu"
          >
            <svg class="language-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.3" />
              <path d="M1.75 8h12.5M8 1.75c1.7 1.85 2.55 3.85 2.55 6.25S9.7 12.4 8 14.25C6.3 12.4 5.45 10.4 5.45 8S6.3 3.6 8 1.75Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
            </svg>
            <span class="language-current">{{ currentLanguageLabel }}</span>
            <svg class="language-caret" :class="{ open: langOpen }" viewBox="0 0 12 12" width="10" height="10" aria-hidden="true">
              <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <div v-if="langOpen" class="language-menu" role="listbox" :aria-label="$t('nav.language')">
            <button
              v-for="language in SITE_LANGUAGES"
              :key="language.code"
              type="button"
              class="language-option"
              role="option"
              :lang="language.code"
              :aria-selected="locale === language.code"
              :class="{ active: locale === language.code }"
              @click="pickLanguage(language.code)"
            >
              {{ language.label }}
            </button>
          </div>
        </div>
        <a class="chip nav-link build" :href="docsHref" target="_blank" rel="noreferrer">
          {{ $t('nav.build') }}
        </a>
        <a v-if="tradeLinkAttrs.href" class="chip trade" :href="tradeLinkAttrs.href" :target="tradeLinkAttrs.target"
          :rel="tradeLinkAttrs.rel">{{ $t('nav.trade') }}</a>
        <button v-else type="button" class="chip trade">{{ $t('nav.trade') }}</button>
        <button type="button" class="chip menu-btn" :aria-expanded="open" :aria-label="$t('nav.toggleMenu')"
          @click="open = !open">
          <template v-if="open">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
            </svg>
          </template>
          <template v-else>
            <span></span>
            <span></span>
            <span></span>
          </template>
        </button>
      </div>
    </div>

    <div v-if="open" class="drawer">
      <RouterLink class="drawer-link" to="/" :class="{ 'is-on': route.path === '/' }" @click="open = false">{{ $t('nav.home') }}</RouterLink>
      <template v-for="item in links" :key="`m-${item.key}`">
        <RouterLink custom :to="item.to" v-slot="{ href, navigate }">
          <a class="drawer-link" :class="{ 'is-on': isOn(item) }" :href="href" @click="onNav($event, navigate)">{{ $t(item.key) }}</a>
        </RouterLink>
      </template>
      <div class="drawer-language">
        <p class="drawer-language-label">
          <svg class="language-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.3" />
            <path d="M1.75 8h12.5M8 1.75c1.7 1.85 2.55 3.85 2.55 6.25S9.7 12.4 8 14.25C6.3 12.4 5.45 10.4 5.45 8S6.3 3.6 8 1.75Z" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
          </svg>
          {{ $t('nav.language') }}
        </p>
        <div class="drawer-language-grid" role="listbox" :aria-label="$t('nav.language')">
          <button
            v-for="language in SITE_LANGUAGES"
            :key="`drawer-${language.code}`"
            type="button"
            class="drawer-language-option"
            role="option"
            :lang="language.code"
            :aria-selected="locale === language.code"
            :class="{ active: locale === language.code }"
            @click="pickLanguage(language.code)"
          >
            {{ language.label }}
          </button>
        </div>
      </div>
      <div class="drawer-actions">
        <a v-if="tradeLinkAttrs.href" class="drawer-trade" :href="tradeLinkAttrs.href" :target="tradeLinkAttrs.target"
          :rel="tradeLinkAttrs.rel" @click="open = false">{{ $t('nav.trade') }}</a>
        <button v-else type="button" class="drawer-trade" @click="open = false">{{ $t('nav.trade') }}</button>
        <a class="drawer-build" :href="docsHref" target="_blank" rel="noreferrer" @click="open = false">{{ $t('nav.build') }}</a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { SITE_LANGUAGES, isSiteLocale, writeStoredLocale } from '@/i18n'
import { guidePath } from '@/guide/navigation.js'
import { getTradeLinkAttrs } from '@/utils/tradeUrl'

const tradeLinkAttrs = getTradeLinkAttrs()
const route = useRoute()
const open = ref(false)
const langOpen = ref(false)
const langMenuEl = ref(null)
const { locale, t } = useI18n()
const docsHref = computed(() => guidePath(locale.value, 'about'))

const links = [
  { key: 'nav.tech', to: '/tech' },
  { key: 'nav.about', to: '/about-us' },
  { key: 'nav.apps', to: '/apps' },
  { key: 'nav.news', to: '/news' },
]

const currentLanguageLabel = computed(
  () => SITE_LANGUAGES.find((item) => item.code === locale.value)?.label || locale.value,
)

function changeLanguage(code) {
  if (!isSiteLocale(code)) return
  locale.value = code
  writeStoredLocale(code)
  document.documentElement.lang = code
  if (route.meta.titleKey) {
    document.title = t(route.meta.titleKey)
  }
}

function toggleLangMenu() {
  langOpen.value = !langOpen.value
}

function pickLanguage(code) {
  changeLanguage(code)
  langOpen.value = false
}

function onDocPointer(event) {
  if (!langOpen.value) return
  if (langMenuEl.value?.contains(event.target)) return
  langOpen.value = false
}

function onDocKey(event) {
  if (event.key === 'Escape') langOpen.value = false
}

onMounted(() => {
  document.addEventListener('pointerdown', onDocPointer)
  document.addEventListener('keydown', onDocKey)
})

onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onDocPointer)
  document.removeEventListener('keydown', onDocKey)
})

watch(() => route.fullPath, () => {
  open.value = false
  langOpen.value = false
})

watch(open, (value) => {
  if (value) langOpen.value = false
})

function onNav(event, navigate) {
  navigate(event)
  open.value = false
}

function isOn(item) {
  if (typeof item.to === 'string') return route.path === item.to
  return route.path === item.to.path && route.query.s === item.to.query?.s
}
</script>

<style scoped>
.header {
  position: fixed;
  top: 0;
  left: 0;
  z-index: 50;
  width: 100%;
  padding: 16px 16px 0;
}

.header::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: 0;
  right: 0;
  bottom: -20px;
  left: 0;
  background: rgba(246, 247, 247, 0.01);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  /* border-bottom: 1px solid rgba(3, 33, 28, 0.1); */
  pointer-events: none;
}

.bar,
.cluster {
  display: flex;
  align-items: center;
}

.bar {
  justify-content: space-between;
  gap: 12px;
}

.cluster {
  gap: 4px;
  min-width: 0;
}

.chip {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 40px;
  padding: 0 16px;
  border-radius: 12px;
  background: #e8eaea;
  color: #03211c;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1;
  white-space: nowrap;
  transition: background 0.15s ease;
}

.chip:hover {
  background: #dcdee0;
}

.brand {
  gap: 8px;
  padding: 0 14px 0 10px;
  letter-spacing: -0.02em;
  font-size: 15px;
  font-weight: 620;
  text-transform: none;
}

.mark {
  width: 18px;
  height: 18px;
  flex: none;
}

.nav-link {
  text-transform: uppercase;
}

.nav-link.is-on,
.nav-link.is-on:hover {
  background: #97fce3;
}

.header.is-apps::before {
  background: rgba(7, 41, 35, 0.62);
}

.header.is-apps .chip {
  background: #12352f;
  color: rgba(255, 255, 255, 0.78);
}

.header.is-apps .chip:hover {
  background: #18443c;
}

.header.is-apps .brand svg path {
  fill: #f4fbf8;
}

.header.is-apps .nav-link.is-on,
.header.is-apps .nav-link.is-on:hover,
.header.is-apps .trade,
.header.is-apps .trade:hover,
.header.is-apps .drawer-trade,
.header.is-apps .drawer-trade:hover {
  background: #97fce3;
  color: #03211c;
}

.header.is-apps .language-trigger {
  box-shadow: inset 0 0 0 1px rgba(244, 251, 248, 0.08);
}

.header.is-apps .language-trigger:hover,
.header.is-apps .language-trigger[aria-expanded='true'] {
  background: #18443c;
  box-shadow: inset 0 0 0 1px rgba(151, 252, 227, 0.28);
}

.header.is-apps .language-menu {
  background: #0f2d28;
  border-color: rgba(244, 251, 248, 0.12);
  box-shadow: 0 18px 40px rgba(0, 0, 0, 0.35);
}

.header.is-apps .language-option {
  color: rgba(244, 251, 248, 0.82);
}

.header.is-apps .language-option:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}

.header.is-apps .language-option.active,
.header.is-apps .language-option.active:hover {
  background: #97fce3;
  color: #03211c;
}

.header.is-apps .drawer {
  gap: 0;
  padding: 6px 0 12px;
  background: #12352f;
  box-shadow: none;
  backdrop-filter: none;
  -webkit-backdrop-filter: none;
}

.header.is-apps .drawer-link {
  background: transparent;
  color: #fff;
  border-bottom-color: rgba(244, 251, 248, 0.16);
}

.header.is-apps .drawer-link:hover {
  background: rgba(255, 255, 255, 0.06);
}

.header.is-apps .drawer-language {
  color: #fff;
  border-bottom-color: rgba(244, 251, 248, 0.16);
}

.header.is-apps .drawer-language-option {
  background: #18443c;
  color: rgba(244, 251, 248, 0.84);
  box-shadow: inset 0 0 0 1px rgba(244, 251, 248, 0.08);
}

.header.is-apps .drawer-language-option:hover {
  background: #1f5248;
  color: #fff;
}

.header.is-apps .drawer-language-option.active,
.header.is-apps .drawer-language-option.active:hover {
  background: #97fce3;
  color: #03211c;
  box-shadow: none;
}

.header.is-apps .drawer-actions {
  margin-top: 14px;
  padding: 0 12px;
}

.header.is-apps .drawer-trade,
.header.is-apps .drawer-build {
  border-radius: 14px;
}

.header.is-apps .drawer-build,
.header.is-apps .drawer-build:hover {
  background: #fff;
  color: #03211c;
}

.header.is-apps .drawer-build:hover {
  background: #f4f6f6;
}

.trade {
  background: #97fce3;
  text-transform: uppercase;
}

.trade:hover {
  background: #74f6d4;
}

.language {
  position: relative;
  min-width: 0;
}

.language-trigger {
  gap: 8px;
  min-width: 0;
  padding: 0 10px 0 12px;
  cursor: pointer;
  box-shadow: inset 0 0 0 1px rgba(3, 33, 28, 0.04);
}

.language-trigger:hover,
.language-trigger[aria-expanded='true'] {
  background: #dcdee0;
  box-shadow: inset 0 0 0 1px rgba(3, 33, 28, 0.08);
}

.language-icon {
  flex: none;
  opacity: 0.72;
}

.language-trigger:hover .language-icon,
.language-trigger[aria-expanded='true'] .language-icon {
  opacity: 1;
}

.language-current {
  max-width: 7.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.01em;
  text-transform: none;
}

.language-caret {
  flex: none;
  opacity: 0.55;
  transition: transform 0.18s ease;
}

.language-caret.open {
  transform: rotate(180deg);
}

.language-menu {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  z-index: 60;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2px;
  width: min(280px, calc(100vw - 32px));
  max-height: min(360px, calc(100vh - 96px));
  overflow: auto;
  padding: 8px;
  border: 1px solid rgba(3, 33, 28, 0.08);
  border-radius: 16px;
  background: rgba(246, 247, 247, 0.96);
  box-shadow: 0 18px 40px rgba(3, 33, 28, 0.12);
  backdrop-filter: blur(16px);
  -webkit-backdrop-filter: blur(16px);
}

.language-option {
  display: flex;
  align-items: center;
  min-height: 36px;
  padding: 0 12px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: #03211c;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 520;
  letter-spacing: -0.01em;
  text-align: left;
  cursor: pointer;
  transition: background 0.15s ease, color 0.15s ease;
}

.language-option:hover {
  background: rgba(3, 33, 28, 0.06);
}

.language-option.active,
.language-option.active:hover {
  background: #97fce3;
  color: #03211c;
  font-weight: 600;
}

.language-menu::-webkit-scrollbar {
  width: 8px;
}

.language-menu::-webkit-scrollbar-thumb {
  border: 2px solid transparent;
  border-radius: 999px;
  background: rgba(3, 33, 28, 0.18);
  background-clip: padding-box;
}

.menu-btn {
  display: none;
  width: 40px;
  padding: 0;
  flex-direction: column;
  gap: 5px;
}

.menu-btn span {
  display: block;
  width: 14px;
  height: 1.5px;
  border-radius: 1px;
  background: currentColor;
}

.drawer {
  display: none;
}

@media (max-width: 860px) {
  .nav-link,
  .trade {
    display: none;
  }

  .menu-btn {
    display: inline-flex;
  }

  .menu-btn svg {
    width: 16px;
    height: 16px;
    max-width: none;
  }

  .drawer {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-top: 10px;
    border-radius: 22px;
    background: rgba(232, 234, 234, 0.86);
    box-shadow: 0 16px 40px rgba(3, 33, 28, 0.08);
    backdrop-filter: blur(18px);
    -webkit-backdrop-filter: blur(18px);
  }

  .drawer-link,
  .drawer-trade,
  .drawer-build {
    display: flex;
    align-items: center;
    /* border-radius: 14px; */
    color: #03211c;
  }

  .drawer-link {
    height: 52px;
    padding: 0 16px;
    /* background: rgba(255, 255, 255, 0.72); */
    font-size: 18px;
    font-weight: 500;
    letter-spacing: -0.02em;
    text-transform: none;
    border-bottom: 1px solid rgb(248, 249, 249);
  }

  .drawer-link:hover {
    background: #fff;
  }

  .drawer-language {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    height: auto;
    padding: 14px 16px 16px;
    color: #03211c;
    font-size: 16px;
    border-bottom: 1px solid rgb(248, 249, 249);
  }

  .drawer-language-label {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-width: 0;
    font-weight: 500;
    letter-spacing: -0.02em;
  }

  .drawer-language-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 8px;
  }

  .drawer-language-option {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 40px;
    padding: 0 10px;
    border: 0;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.92);
    color: #03211c;
    box-shadow: inset 0 0 0 1px rgba(3, 33, 28, 0.06);
    font-family: var(--font-display);
    font-size: 13px;
    font-weight: 540;
    letter-spacing: -0.01em;
    cursor: pointer;
  }

  .drawer-language-option:hover {
    background: #fff;
  }

  .drawer-language-option.active,
  .drawer-language-option.active:hover {
    background: #97fce3;
    box-shadow: none;
    font-weight: 620;
  }

  .language {
    display: none;
  }

  .drawer-actions {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    gap: 8px;
    margin-top: 4px;
  }

  .drawer-trade,
  .drawer-build {
    justify-content: center;
    height: 48px;
    font-size: 13px;
    font-weight: 560;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .drawer-trade {
    background: #97fce3;
  }

  .drawer-trade:hover {
    background: #74f6d4;
  }

  .drawer-build {
    min-width: 92px;
    padding: 0 18px;
    background: #fff;
  }

  .drawer-build:hover {
    background: #f4f6f6;
  }
}

@media (min-width: 1024px) {
  .header {
    padding: 24px 48px 0;
  }
}
</style>
