<template>
  <section id="stats" class="lower">
    <div class="column">
    <div id="security" class="security">
      <img class="planet" :src="srcFor('bbQMeedee7wKRzcBOulZefgSE7I.gif')" :alt="$t('home.security.planetAlt')" />
      <p class="kicker pd-80">{{ $t('home.security.kicker') }}</p>
      <h2 class="pd-80" v-html="$t('home.security.title')"></h2>
      <div class="copy pd-80">
        <p>{{ $t('home.security.p1') }}</p>
        <p>{{ $t('home.security.p2') }}</p>
        <p>{{ $t('home.security.p3') }}</p>
      </div>
    </div>

    <div class="news">
      <p class="kicker pd-80">{{ $t('home.news.kicker') }}</p>
      <ul>
        <li v-for="item in articles" :key="item.id">
          <a :href="item.href" target="_blank" rel="noopener noreferrer">
            <span class="meta">
              <span class="source">{{ item.source }}</span>
              <time :datetime="item.datetime">{{ item.date }}</time>
            </span>
            <span class="title">{{ item.title }}</span>
            <svg class="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </li>
        <li>
          <RouterLink class="read-all" to="/news">
            <span>{{ $t('home.news.readAll') }}</span>
            <svg class="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </RouterLink>
        </li>
      </ul>
      <video
        class="stripe"
        :src="stripeSrc"
        :poster="stripePoster"
        loop
        muted
        playsinline
        autoplay
        preload="auto"
      />
    </div>

    <div class="faq">
      <p class="kicker pd-80">{{ $t('home.faq.kicker') }}</p>
      <div class="questions pd-80">
        <article v-for="(item, index) in faqs" :key="item.q" :class="{ open: open === index }">
          <button type="button" :aria-expanded="open === index" @click="open = open === index ? -1 : index">
            <span>{{ item.q }}</span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <div v-show="open === index" class="answer">
            <p v-for="(paragraph, i) in item.a" :key="i">{{ paragraph }}</p>
          </div>
        </article>
      </div>
    </div>
    </div>
  </section>
</template>

<script setup>
import { computed, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useLocaleList } from '@/i18n'
import stripeSrc from '@/assets/media/HL-webstripe_2-full.mp4'
import stripePoster from '@/assets/images/d8FwOPCxPsqogeHih5TDytUfuVE.png'

const images = import.meta.glob('../../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const { t } = useI18n()

const articleMeta = [
  // {
  //   id: 'cxmt',
  //   source: 'Bloomberg',
  //   date: 'Jul 15, 2026',
  //   datetime: '2026-07-15',
  //   href: 'https://www.bloomberg.com/news/articles/2026-07-15/crypto-market-offers-pre-ipo-bets-on-chinese-chipmaker-cxmt',
  // },
  {
    id: 'wsjConvenience',
    source: 'Wall Street Journal',
    date: 'Jun 2, 2026',
    datetime: '2026-06-02',
    // href: 'https://www.wsj.com/finance/currencies/this-crypto-trading-platform-is-emerging-as-wall-streets-convenience-store-012e050c',
  },
  {
    id: 'colossus',
    source: 'Colossus',
    date: 'Apr 1, 2026',
    datetime: '2026-04-01',
    // href: 'https://colossus.com/article/beyond-the-sky-jeffrey-yan-hyperliquid/',
  },
]

const articles = computed(() =>
  articleMeta.map((item) => ({
    ...item,
    title: t(`news.pressTitles.${item.id}`),
  })),
)

const faqs = useLocaleList('home.faq.items')
const open = ref(-1)

onMounted(() => {
  const video = document.querySelector('#stats .stripe')
  if (!video) return
  video.muted = true
  video.play()?.catch(() => {})
})
</script>

<style scoped>
.lower {
  background: #f6f7f7;
  color: #03211c;
  scroll-margin-top: 88px;
}

.column {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  padding: 72px 0 96px;
  border: 1px solid rgba(3, 33, 28, 0.12);
  border-top: 0;
}

.column::before,
.column::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(3, 33, 28, 0.12);
}

.column::before { left: 150px; }
.column::after { right: 150px; }

.security,
.news,
.faq {
  width: auto;
  margin-left: 150px;
  margin-right: 150px;
}

.planet {
  display: block;
  width: 180px;
  height: 180px;
  margin: 12px auto 28px;
  object-fit: contain;
}

.kicker {
  color: rgba(3, 33, 28, 0.4);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.pd-80 {
  padding: 0 80px;
}

h2 {
  margin-top: 14px;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(28px, 3.4vw, 40px);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.term {
  background: #d7f6ea;
  color: inherit;
}

.copy {
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-top: 22px;
  color: rgba(3, 33, 28, 0.5);
  font-size: 15px;
  line-height: 1.5;
}

.news {
  margin-top: 88px;
}

.news ul {
  margin-top: 12px;
}

.news a,
.read-all {
  display: grid;
  grid-template-columns: 148px minmax(0, 1fr) 16px;
  align-items: center;
  gap: 20px;
  min-height: 84px;
  padding: 16px 4px;
  border-top: 1px solid rgba(3, 33, 28, 0.1);
  color: #03211c;
  padding: 0 80px;
}

.news a:hover {
  background: #eceeee;
}

.meta {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.source,
.meta time,
.read-all span {
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.05em;
  text-transform: uppercase;
}

.meta time,
.read-all span {
  color: rgba(3, 33, 28, 0.4);
}

.title {
  font-size: 18px;
  line-height: 1.3;
}

.arrow {
  color: rgba(3, 33, 28, 0.28);
}

.read-all {
  grid-template-columns: 1fr 16px;
  border-bottom: 1px solid rgba(3, 33, 28, 0.1);
}

.stripe {
  display: block;
  width: 100%;
  height: 92px;
  margin-top: 104px;
  object-fit: cover;
}

.faq {
  margin-top: 72px;
}

.questions {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 16px;
}

.questions article {
  overflow: hidden;
  border-radius: 12px;
  background: #fff;
}

.questions button {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  width: 100%;
  min-height: 56px;
  padding: 16px 18px;
  color: #03211c;
  font-size: 16px;
  text-align: left;
}

.questions button:hover {
  background: #eceeee;
}

.questions svg {
  flex: none;
  color: rgba(3, 33, 28, 0.35);
  transition: transform 0.2s ease;
}

.questions article.open svg {
  transform: rotate(180deg);
}

.answer {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 18px 16px;
  color: rgba(3, 33, 28, 0.6);
  font-size: 15px;
  line-height: 1.5;
}

@media (max-width: 700px) {
  .column {
    padding: 36px 0 48px;
    border-right: 0;
    border-left: 0;
  }

  .column::before,
  .column::after {
    display: none;
  }

  .pd-80 {
    padding: 0;
  }

  .security,
  .news,
  .faq {
    margin-left: 20px;
    margin-right: 20px;
  }

  .planet {
    width: 150px;
    height: 150px;
    margin: 4px auto 20px;
  }

  h2 {
    font-size: 28px;
  }

  .copy {
    font-size: 16px;
  }

  .news {
    margin-top: 64px;
  }

  .news a:not(.read-all) {
    grid-template-columns: minmax(0, 1fr) 16px;
    align-items: start;
    gap: 8px 12px;
    min-height: 0;
    padding: 18px 0;
  }

  .news a:not(.read-all) .title {
    grid-column: 1;
    grid-row: 1;
    font-size: 20px;
  }

  .news a:not(.read-all) .arrow {
    grid-column: 2;
    grid-row: 1;
    margin-top: 4px;
  }

  .news a:not(.read-all) .meta {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .read-all {
    grid-template-columns: 1fr 16px;
    min-height: 56px;
    padding: 16px 0;
  }

  .stripe {
    height: 72px;
    margin-top: 56px;
  }

  .faq {
    margin-top: 48px;
  }

  .questions article {
    border-radius: 16px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .questions svg { transition: none; }
}
</style>
