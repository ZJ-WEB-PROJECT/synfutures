<template>
  <header class="header" :class="{ 'is-apps': route.path === '/apps' }">
    <div class="bar">
      <div class="cluster">
        <RouterLink class="chip brand" to="/" @click="open = false">
          <img src="@/assets/images/logo.png" alt="ELUNAVIX" class="brand-logo">
          <text x="186" y="132" fill="currentColor">ELUNAVIX</text>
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
          <button type="button" class="chip language-trigger" :aria-label="$t('nav.language')" :aria-expanded="langOpen"
            aria-haspopup="listbox" @click="toggleLangMenu">
            <svg class="language-icon" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.3" />
              <path
                d="M1.75 8h12.5M8 1.75c1.7 1.85 2.55 3.85 2.55 6.25S9.7 12.4 8 14.25C6.3 12.4 5.45 10.4 5.45 8S6.3 3.6 8 1.75Z"
                fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
            </svg>
            <span class="language-current">{{ currentLanguageLabel }}</span>
            <svg class="language-caret" :class="{ open: langOpen }" viewBox="0 0 12 12" width="10" height="10"
              aria-hidden="true">
              <path d="M3 4.5 6 7.5 9 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
          </button>
          <div v-if="langOpen" class="language-menu" role="listbox" :aria-label="$t('nav.language')">
            <button v-for="language in visibleLanguages" :key="language.code" type="button" class="language-option"
              role="option" :lang="language.code" :aria-selected="locale === language.code"
              :class="{ active: locale === language.code }" @click="pickLanguage(language.code)">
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
              <path d="M4 4l8 8M12 4l-8 8" fill="none" stroke="currentColor" stroke-width="1.6"
                stroke-linecap="round" />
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
      <RouterLink class="drawer-link" to="/" :class="{ 'is-on': route.path === '/' }" @click="open = false">{{
        $t('nav.home') }}</RouterLink>
      <template v-for="item in links" :key="`m-${item.key}`">
        <RouterLink custom :to="item.to" v-slot="{ href, navigate }">
          <a class="drawer-link" :class="{ 'is-on': isOn(item) }" :href="href" @click="onNav($event, navigate)">{{
            $t(item.key) }}</a>
        </RouterLink>
      </template>
      <div class="drawer-language">
        <p class="drawer-language-label">
          <svg class="language-icon" viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
            <circle cx="8" cy="8" r="6.25" fill="none" stroke="currentColor" stroke-width="1.3" />
            <path
              d="M1.75 8h12.5M8 1.75c1.7 1.85 2.55 3.85 2.55 6.25S9.7 12.4 8 14.25C6.3 12.4 5.45 10.4 5.45 8S6.3 3.6 8 1.75Z"
              fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
          </svg>
          {{ $t('nav.language') }}
        </p>
        <div class="drawer-language-grid" role="listbox" :aria-label="$t('nav.language')">
          <button v-for="language in visibleLanguages" :key="`drawer-${language.code}`" type="button"
            class="drawer-language-option" role="option" :lang="language.code" :aria-selected="locale === language.code"
            :class="{ active: locale === language.code }" @click="pickLanguage(language.code)">
            {{ language.label }}
          </button>
        </div>
      </div>
      <div class="drawer-actions">
        <a v-if="tradeLinkAttrs.href" class="drawer-trade" :href="tradeLinkAttrs.href" :target="tradeLinkAttrs.target"
          :rel="tradeLinkAttrs.rel" @click="open = false">{{ $t('nav.trade') }}</a>
        <button v-else type="button" class="drawer-trade" @click="open = false">{{ $t('nav.trade') }}</button>
        <a class="drawer-build" :href="docsHref" target="_blank" rel="noreferrer" @click="open = false">{{
          $t('nav.build')
          }}</a>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { SITE_LANGUAGES, applySiteLocale } from '@/i18n'
import { guidePath } from '@/guide/navigation.js'
import { getTradeLinkAttrs } from '@/utils/tradeUrl'

const tradeLinkAttrs = getTradeLinkAttrs()
const route = useRoute()
const open = ref(false)
const langOpen = ref(false)
const langMenuEl = ref(null)
const { locale, t } = useI18n()
const visibleLanguages = SITE_LANGUAGES.filter(({ code }) => code !== 'zh')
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
  if (!applySiteLocale(code)) return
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
  letter-spacing: -0.02em;
  font-size: 15px;
  font-weight: 620;
  text-transform: none;
}

.brand-logo {
  height: 32px;
  display: block;
}

.brand-logo text {
  font-family: var(--font-display);
  font-size: 100px;
  font-weight: 650;
  letter-spacing: -1.5px;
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

.header.is-apps .brand svg path,
.header.is-apps .brand svg text {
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
