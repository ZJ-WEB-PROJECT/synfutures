<template>
  <section v-if="article" class="article-page">
    <div class="shell">
      <header class="hero">
        <RouterLink class="back" to="/news">
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M10.5 3.5 6 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
          {{ $t('news.back') }}
        </RouterLink>
        <h1>{{ article.title }}</h1>
        <div class="tags">
          <span>{{ article.tag }}</span>
          <time :datetime="article.datetime">{{ article.date }}</time>
        </div>
        <img class="cover" :src="srcFor(article.image)" :alt="article.title" />
      </header>

      <div v-if="hasBody" class="body">
        <aside class="toc" :aria-label="$t('news.onThisPage')">
          <p class="toc-label">{{ $t('news.onThisPage') }}</p>
          <nav v-if="tocSections.length">
            <a
              v-for="section in tocSections"
              :key="section.id"
              :href="`#${section.id}`"
              :class="{ active: activeId === section.id }"
              @click.prevent="scrollTo(section.id)"
            >{{ section.title }}</a>
          </nav>
          <p v-else class="toc-empty">{{ $t('news.noHeadings') }}</p>
        </aside>

        <div ref="content" class="content">
          <section
            v-for="section in article.sections"
            :id="section.id"
            :key="section.id"
          >
            <h2 v-if="section.title">{{ section.title }}</h2>
            <p v-for="(paragraph, index) in section.paragraphs" :key="index" v-html="paragraph"></p>
          </section>

          <div v-if="plainParagraphs.length" class="plain">
            <p v-for="(paragraph, index) in plainParagraphs" :key="index" v-html="paragraph"></p>
          </div>

          <a
            v-if="article.media?.type === 'youtube'"
            class="media"
            :href="`https://www.youtube.com/watch?v=${article.media.id}`"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              class="media-thumb"
              :src="`https://i.ytimg.com/vi_webp/${article.media.id}/sddefault.webp`"
              :alt="article.media.title"
            />
            <span class="media-play" aria-hidden="true">
              <svg viewBox="0 0 24 24" width="28" height="28">
                <path d="M9 7.5v9l8-4.5-8-4.5Z" fill="currentColor" />
              </svg>
            </span>
            <span class="media-copy">
              <span class="media-badge">{{ article.media.badge }}</span>
              <strong>{{ article.media.title }}</strong>
              <small>{{ article.media.subtitle }}</small>
            </span>
          </a>
        </div>
      </div>
    </div>
  </section>
  <section v-else class="article-page missing">
    <div class="shell">
      <RouterLink class="back" to="/news">
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
          <path d="M10.5 3.5 6 8l4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        {{ $t('news.back') }}
      </RouterLink>
      <h1>{{ $t('news.notFound') }}</h1>
    </div>
  </section>
</template>

<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useRoute } from 'vue-router'
import { getNewsArticle } from '@/i18n'

const { t, locale } = useI18n()

const images = import.meta.glob('../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const route = useRoute()
const content = ref(null)
const activeId = ref('')
let scrollFrame = 0

const article = computed(() => getNewsArticle(String(route.params.slug || ''), locale.value))
const tocSections = computed(() => (article.value?.sections || []).filter((section) => section.title))
const plainParagraphs = computed(() => article.value?.paragraphs || [])
const hasBody = computed(() =>
  Boolean(article.value && (article.value.sections?.length || plainParagraphs.value.length || article.value.media)))

function trackSection() {
  scrollFrame = 0
  const sections = content.value?.querySelectorAll('section[id]') || []
  let current = sections[0]?.id || ''
  for (const section of sections) {
    if (section.getBoundingClientRect().top <= 140) current = section.id
  }
  activeId.value = current
}

function onScroll() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(trackSection)
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

watch(article, async (value) => {
  document.title = value ? `${value.title} | ${t('news.back')}` : t('news.notFound')
  await nextTick()
  trackSection()
}, { immediate: true })

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  trackSection()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(scrollFrame)
})
</script>

<style scoped>
.article-page {
  --ink: #03211c;
  --muted: rgba(3, 33, 28, 0.4);
  --line: rgba(3, 33, 28, 0.12);
  color: var(--ink);
  /* background: #f3f4f4; */
  min-height: 100vh;
}

.shell {
  width: min(1120px, calc(100% - 48px));
  margin: 0 auto;
  padding: 40px 0 96px;
}

.hero {
  display: grid;
  gap: 20px;
  justify-items: start;
}

.back {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--muted);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.06em;
  line-height: 1;
  text-decoration: none;
  text-transform: uppercase;
}

.back:hover {
  color: var(--ink);
}

h1 {
  margin: 0;
  max-width: min(100%, 14em);
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(42px, 7vw, 72px);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.tags span,
.tags time {
  padding: 7px 8px;
  border-radius: 6px;
  background: #fff;
  color: rgba(3, 33, 28, 0.72);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1.3;
  text-transform: uppercase;
}

.cover {
  width: 100%;
  margin-top: 12px;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  object-fit: cover;
}

.body {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 48px;
  margin-top: 56px;
  align-items: start;
}

.toc {
  position: sticky;
  top: 104px;
  display: grid;
  gap: 16px;
}

.toc-label {
  margin: 0;
  color: var(--muted);
  font-size: 11px;
  font-weight: 560;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.toc-empty {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.4;
}

.toc nav {
  display: grid;
  gap: 12px;
}

.toc a {
  position: relative;
  padding-left: 14px;
  color: var(--muted);
  font-size: 14px;
  line-height: 1.35;
  text-decoration: none;
}

.toc a::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 2px;
  border-radius: 1px;
  background: transparent;
}

.toc a.active {
  color: var(--ink);
}

.toc a.active::before {
  background: var(--ink);
}

.content {
  display: grid;
  gap: 48px;
  max-width: 720px;
}

.content section,
.plain {
  display: grid;
  gap: 18px;
  scroll-margin-top: 120px;
}

.content h2 {
  margin: 0;
  font-size: 28px;
  font-weight: 560;
  letter-spacing: -0.02em;
  line-height: 1.2;
}

.content p {
  margin: 0;
  color: rgba(3, 33, 28, 0.88);
  font-size: 16px;
  line-height: 1.65;
}

.content :deep(a:not(.media)) {
  color: var(--ink);
  background: #97ecb2;
  border-radius: 3px;
  padding: 0 3px;
  text-decoration: none;
}

.content :deep(a:not(.media):hover) {
  text-decoration: underline;
}

.media {
  position: relative;
  display: grid;
  overflow: hidden;
  border-radius: 16px;
  color: #fff;
  text-decoration: none;
  background: #0b2a74;
  aspect-ratio: 16 / 9;
}

.media-thumb {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.media-play {
  position: absolute;
  inset: 50% auto auto 50%;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  border-radius: 50%;
  color: #0b2a74;
  background: #fff;
  transform: translate(-50%, -50%);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.25);
}

.media-copy {
  position: absolute;
  left: 20px;
  right: 20px;
  bottom: 20px;
  z-index: 2;
  display: grid;
  gap: 6px;
  justify-items: start;
  text-shadow: 0 1px 8px rgba(0, 0, 0, 0.35);
}

.media-badge {
  padding: 5px 10px;
  border-radius: 999px;
  background: #2f6bff;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.media-copy strong {
  font-size: clamp(22px, 4vw, 34px);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
}

.media-copy small {
  font-size: 14px;
  opacity: 0.92;
}

.missing h1 {
  max-width: none;
  font-size: 42px;
}

@media (max-width: 900px) {
  .shell {
    width: min(100% - 32px, 1120px);
    padding-top: 28px;
  }

  .body {
    grid-template-columns: 1fr;
    gap: 28px;
    margin-top: 36px;
  }

  .toc {
    position: static;
    padding-bottom: 8px;
    border-bottom: 1px solid var(--line);
  }

  .toc nav {
    display: flex;
    flex-wrap: wrap;
    gap: 10px 16px;
  }

  .toc a {
    padding-left: 0;
  }

  .toc a::before {
    display: none;
  }

  h1 {
    max-width: none;
  }

  .content h2 {
    font-size: 24px;
  }
}
</style>
