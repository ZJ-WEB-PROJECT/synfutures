import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'
import i18n from '@/i18n'
import { DEFAULT_LOCALE, applySiteLocale, readStoredLocale } from '@/i18n'
import { guidePath, isLocale, resolveLocale } from '@/guide/navigation.js'

function savedGuideLocale() {
  return readStoredLocale(DEFAULT_LOCALE)
}

const router = createRouter({
  history: createWebHistory(),
  scrollBehavior(to, _from, savedPosition) {
    if (to.path.startsWith('/guide')) return false
    if (to.hash) return { el: to.hash, top: 88, behavior: 'smooth' }
    if (to.query.s) return { el: `#${to.query.s}`, behavior: 'smooth' }
    if (savedPosition) return savedPosition
    return { top: 0 }
  },
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { titleKey: 'meta.homeTitle' } },
    {
      path: '/about-us',
      name: 'about',
      component: () => import('@/views/AboutView.vue'),
      meta: { titleKey: 'meta.aboutTitle' },
    },
    {
      path: '/tech',
      name: 'tech',
      component: () => import('@/views/TechView.vue'),
      meta: { titleKey: 'meta.techTitle' },
    },
    {
      path: '/apps',
      name: 'apps',
      component: () => import('@/views/AppsView.vue'),
      meta: { titleKey: 'meta.appsTitle' },
    },
    {
      path: '/news',
      name: 'news',
      component: () => import('@/views/NewsView.vue'),
      meta: { titleKey: 'meta.newsTitle' },
    },
    {
      path: '/news/:slug',
      name: 'news-article',
      component: () => import('@/views/NewsArticleView.vue'),
      meta: { titleKey: 'meta.newsTitle' },
    },
    {
      path: '/docs/:slug?',
      name: 'docs',
      component: () => import('@/views/DocsView.vue'),
      meta: { titleKey: 'meta.docsTitle' },
    },
    {
      path: '/guide',
      redirect: () => guidePath(savedGuideLocale(), 'about'),
    },
    {
      // Legacy: /guide/zh/about/2 → /guide/about/2?lang=zh
      path: '/guide/:locale/:id/:section',
      redirect: (to) => {
        if (isLocale(to.params.locale)) {
          return guidePath(to.params.locale, to.params.id, Number(to.params.section))
        }
        return guidePath(
          to.query.lang || savedGuideLocale(),
          to.params.locale,
          /^\d+$/.test(String(to.params.id)) ? Number(to.params.id) : null,
        )
      },
    },
    {
      path: '/guide/:id/:section?',
      name: 'guide',
      component: () => import('@/views/GuideView.vue'),
      beforeEnter(to) {
        if (!isLocale(to.params.id)) return true
        // Legacy: /guide/zh/about → /guide/about?lang=zh
        return guidePath(to.params.id, to.params.section || 'about')
      },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'not-found',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { titleKey: 'meta.notFoundTitle' },
    },
  ],
})

router.beforeEach((to) => {
  if (to.query.lang) {
    applySiteLocale(resolveLocale(to.query.lang, i18n.global.locale.value))
  }
})

router.afterEach((to) => {
  if (to.meta.titleKey) {
    document.title = i18n.global.t(to.meta.titleKey)
  }
  document.documentElement.lang = i18n.global.locale.value
})

export default router
