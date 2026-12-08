<template>
  <section class="news-page">
    <div class="columns">
      <div class="hero">
        <p class="kicker">{{ $t('news.kicker') }}</p>
        <h1>{{ $t('news.title') }}</h1>
      </div>

      <div class="press">
        <p class="kicker">{{ $t('news.press') }}</p>
        <div class="list">
          <a v-for="item in visiblePress" :key="item.id" :href="item.href" target="_blank" rel="noopener noreferrer">
            <span class="meta">
              <strong>{{ item.source }}</strong>
              <time :datetime="item.datetime">{{ item.date }}</time>
            </span>
            <span class="title">{{ item.title }}</span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <button v-if="!pressOpen" type="button" class="load-row" @click="pressOpen = true">
            <span>{{ $t('news.loadMore') }}</span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div class="articles">
        <p class="kicker">{{ $t('news.articles') }}</p>
        <div class="article-body">
          <div class="cards">
            <component
              :is="item.canJump ? RouterLink : 'a'"
              v-for="item in visibleArticles"
              :key="item.slug"
              class="article-card"
              v-bind="item.canJump ? { to: `/news/${item.slug}` } : { href: '' }"
              @click="onArticleClick($event, item)"
            >
              <img :src="srcFor(item.image)" :alt="item.title" />
              <span class="card-title">{{ item.title }}</span>
              <span class="tags">
                <span>{{ item.tag }}</span>
                <time :datetime="item.datetime">{{ item.date }}</time>
              </span>
            </component>
          </div>
          <button v-if="!articlesOpen" type="button" class="load-more" @click="articlesOpen = true">{{ $t('news.loadMore') }}</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { getNewsArticles } from '@/i18n'

const images = import.meta.glob('../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })
const { t, locale } = useI18n()

function onArticleClick(event, item) {
  if (item.canJump) return
  event.preventDefault()
}

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const pressMeta = [
  { id: 'nyse', source: 'Bloomberg', date: 'Oct 29, 2026', datetime: '2026-10-29' },
  { id: 'payward', source: 'Payward', date: 'Sep 16, 2026', datetime: '2026-09-16' },
  // { id: 'cxmt', source: 'Bloomberg', date: 'Jul 15, 2026', datetime: '2026-07-15' },
  // { id: 'wsjConvenience', source: 'Wall Street Journal', date: 'Jun 2, 2026', datetime: '2026-06-02' },
  // { id: 'colossus', source: 'Colossus', date: 'Apr 1, 2026', datetime: '2026-04-01' },
  { id: 'sp500', source: 'S&P Global', date: 'Mar 18, 2026', datetime: '2026-03-18' },
]

const morePressMeta = [
  { id: 'oilFutures', source: 'Wall Street Journal', date: 'Mar 13, 2026', datetime: '2026-03-13' },
  { id: 'oilBooming', source: 'Bloomberg', date: 'Mar 9, 2026', datetime: '2026-03-09' },
  { id: 'policyShop', source: 'Fortune', date: 'Feb 18, 2026', datetime: '2026-02-18' },
]

function withTitle(item) {
  return { ...item, title: t(`news.pressTitles.${item.id}`) }
}

const pressOpen = ref(false)
const visiblePress = computed(() => {
  const list = pressOpen.value ? pressMeta.concat(morePressMeta) : pressMeta
  return list.map(withTitle)
})

const articlesOpen = ref(false)
const allArticles = computed(() => getNewsArticles(locale.value))
const visibleArticles = computed(() => {
  const list = allArticles.value.map((item, index) => ({
    ...item,
    canJump: index !== 1,
  }))
  return articlesOpen.value ? list : list.slice(0, 3)
})
</script>

<style scoped>
.news-page {
  --line: rgba(3, 33, 28, 0.12);
  color: #03211c;
}

.columns {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  border-right: 1px solid var(--line);
  border-left: 1px solid var(--line);
}

.column::before,
.column::after {
  content: "";
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  width: 1px;
  background: var(--line);
  pointer-events: none;
}

.column::before {
  left: 150px;
}

.column::after {
  right: 150px;
}

.kicker {
  color: rgba(3, 33, 28, 0.4);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.06em;
  line-height: 1;
  text-transform: uppercase;
}

.hero {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  align-items: center;
  min-height: 280px;
  padding: 72px 180px 72px 0;
  border-bottom: 1px solid var(--line);
}

.hero .kicker {
  padding-left: 28px;
}

h1 {
  margin: 0;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(40px, 4.4vw, 64px);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.05;
}

.press{
  display: grid;
  grid-template-columns: 2fr 2fr;
  padding-top: 100px;
}

.press .kicker,
.articles .kicker {
  padding: 32px 16px 0 28px;
}

.articles{
  border-top: 1px solid var(--line);
}

.list {
  margin-right: 150px;
}

.list a,
.load-row {
  display: grid;
  grid-template-columns: 168px minmax(0, 1fr) 14px;
  gap: 12px 28px;
  align-items: start;
  width: 100%;
  padding: 28px 8px 64px 0;
  border-top: 1px solid var(--line);
  color: inherit;
  text-align: left;
  text-decoration: none;
}

.list a {
  padding: 24px 20px;
}

.list a:hover {
  background: #eceeee;
  text-decoration: none;
}

.list a:hover .title {
  text-decoration: none;
}

.list a:hover svg {
  opacity: 0.7;
}

.meta {
  display: grid;
  gap: 8px;
}

.meta strong,
.load-row span,
.tags span,
.tags time {
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1.3;
  text-transform: uppercase;
}

.meta time {
  color: rgba(3, 33, 28, 0.4);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1.3;
  text-transform: uppercase;
}

.title,
.card-title {
  font-size: 20px;
  font-weight: 450;
  letter-spacing: -0.02em;
  line-height: 1.35;
}

.list svg,
.load-row svg {
  width: 14px;
  height: 14px;
  max-width: none;
  justify-self: end;
  align-self: center;
  opacity: 0.45;
}

.load-row {
  background: transparent;
  border-right: 0;
  border-bottom: 0;
  border-left: 0;
  cursor: pointer;
  font: inherit;
}

.load-row span {
  justify-self: start;
  color: rgba(3, 33, 28, 0.4);
}

.load-row svg {
  grid-column: 3;
}

.load-more {
  cursor: pointer;
  border: 0;
  font: inherit;
}

.articles {
  padding-bottom: 88px;
}

.article-body {
  padding: 0 30px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 28px;
  padding-top: 28px;
}

.cards a,
.cards :deep(a),
.cards .article-card {
  display: grid;
  align-content: start;
  gap: 16px;
  color: inherit;
  text-decoration: none;
}

.cards img {
  width: 100%;
  aspect-ratio: 16 / 10;
  border-radius: 12px;
  object-fit: cover;
}

.cards a:hover .card-title {
  text-decoration: underline;
}

.card-title {
  font-size: 18px;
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
}

.load-more {
  display: block;
  margin: 48px auto 0;
  padding: 12px 16px;
  border-radius: 12px;
  background: #e8eaea;
  color: #03211c;
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1;
  text-transform: uppercase;
}

.load-more:hover {
  background: #dcdee0;
}

@media (max-width: 900px) {
  .cards {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 700px) {
  .columns {
    border-right: 0;
    border-left: 0;
  }

  .column::before,
  .column::after {
    display: none;
  }

  .hero,
  .press {
    display: block;
  }

  .hero {
    min-height: 0;
    padding: 28px 20px 32px;
  }

  .hero .kicker {
    padding-left: 0;
  }

  h1 {
    font-size: 40px;
  }

  .press {
    padding-top: 28px;
  }

  .press .kicker,
  .articles .kicker {
    padding: 8px 20px 0;
  }

  .list,
  .article-body {
    margin-right: 0;
  }

  .list {
    padding: 20px 20px 0;
  }

  .list a,
  .load-row {
    grid-template-columns: minmax(0, 1fr) 16px;
    gap: 12px;
    align-items: start;
    padding: 22px 0;
  }

  .list a .title {
    grid-column: 1;
    grid-row: 1;
    font-size: 18px;
  }

  .list a svg,
  .load-row svg {
    grid-column: 2;
    grid-row: 1;
    align-self: start;
    margin-top: 4px;
  }

  .meta {
    grid-column: 1 / -1;
    grid-row: 2;
    justify-items: start;
    text-align: left;
  }

  .articles {
    padding-bottom: 56px;
  }

  .article-body {
    padding: 0 20px;
  }

  .cards {
    gap: 36px;
    padding-top: 20px;
  }

  .cards img {
    border-radius: 16px;
  }

  .tags span,
  .tags time {
    border: 1px solid rgba(3, 33, 28, 0.12);
  }
}
</style>
