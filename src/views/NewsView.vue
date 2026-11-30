<template>
  <section class="news-page">
    <div class="columns">
      <div class="hero">
        <p class="kicker">News</p>
        <h1>Dispatches from the network.</h1>
      </div>

      <div class="press">
        <p class="kicker">Recent press</p>
        <div class="list">
          <a v-for="item in visiblePress" :key="item.href" :href="item.href" target="_blank" rel="noopener noreferrer">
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
            <span>Load more</span>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4 6.5 8 10.5 12 6.5" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div class="articles">
        <p class="kicker">Articles</p>
        <div class="article-body">
          <div class="cards">
            <a v-for="item in articles" :key="item.href" :href="item.href" target="_blank" rel="noopener noreferrer">
              <img :src="srcFor(item.image)" :alt="item.title" />
              <span class="card-title">{{ item.title }}</span>
              <span class="tags">
                <span>{{ item.tag }}</span>
                <time :datetime="item.datetime">{{ item.date }}</time>
              </span>
            </a>
          </div>
          <button type="button" class="load-more">Load more</button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed, ref } from 'vue'

const images = import.meta.glob('../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const press = [
  {
    source: 'Bloomberg',
    date: 'Oct 29, 2026',
    datetime: '2026-10-29',
    title: 'NYSE Owner Plans Market for Hyperliquid Perpetuals in US',
    href: 'https://www.bloomberg.com/news/articles/2026-10-29/nyse-owner-plans-market-for-hyperliquid-perpetual-futures-in-us',
  },
  {
    source: 'Payward',
    date: 'Sep 16, 2026',
    datetime: '2026-09-16',
    title: 'Payward Intends to Bring Onchain Perpetual Futures to US Clients, Starting on Hyperliquid',
    href: 'https://www.payward.com/press-release/payward-hyperliquid-onchain-perpetual-futures',
  },
  {
    source: 'Bloomberg',
    date: 'Jul 15, 2026',
    datetime: '2026-07-15',
    title: 'Crypto Market Offers Pre-IPO Bets on Chinese Chipmaker CXMT',
    href: 'https://www.bloomberg.com/news/articles/2026-07-15/crypto-market-offers-pre-ipo-bets-on-chinese-chipmaker-cxmt',
  },
  {
    source: 'Wall Street Journal',
    date: 'Jun 2, 2026',
    datetime: '2026-06-02',
    title: 'This Crypto-Trading Platform Is Emerging as Wall Street’s Convenience Store',
    href: 'https://www.wsj.com/finance/currencies/this-crypto-trading-platform-is-emerging-as-wall-streets-convenience-store-012e050c',
  },
  {
    source: 'Colossus',
    date: 'Apr 1, 2026',
    datetime: '2026-04-01',
    title: 'Beyond the Sky – Interview with Jeffrey Yan',
    href: 'https://colossus.com/article/beyond-the-sky-jeffrey-yan-hyperliquid/',
  },
  {
    source: 'S&P Global',
    date: 'Mar 18, 2026',
    datetime: '2026-03-18',
    title: 'S&P Dow Jones Indices Licenses S&P 500® to Trade[XYZ] for Perpetual Contracts on Hyperliquid',
    href: 'https://www.spglobal.com/spdji/en/index-announcements/article/sp-dow-jones-indices-licenses-sp-500-to-trade-xyz-for-perpetual-contracts-on-hyperliquid/',
  },
]

const morePress = [
  {
    source: 'Wall Street Journal',
    date: 'Mar 13, 2026',
    datetime: '2026-03-13',
    title: 'The Hottest New Crypto Trade Is 24/7 Oil Futures',
    href: 'https://www.wsj.com/finance/commodities-futures/oil-futures-perpetual-contracts-d5496e5a',
  },
  {
    source: 'Bloomberg',
    date: 'Mar 9, 2026',
    datetime: '2026-03-09',
    title: 'Oil Trades Are Booming on 24/7 Crypto Exchange Hyperliquid',
    href: 'https://www.bloomberg.com/news/articles/2026-03-09/oil-trades-are-booming-on-24-7-crypto-exchange-hyperliquid',
  },
  {
    source: 'Fortune',
    date: 'Feb 18, 2026',
    datetime: '2026-02-18',
    title: 'Hyperliquid launches DeFi-focused policy shop led by prominent crypto lawyer Jake Chervinsky',
    href: 'https://fortune.com/2026/02/18/hyperliquid-launches-defi-focused-policy-shop-led-by-prominent-crypto-lawyer-jake-chervinsky/',
  },
]

const pressOpen = ref(false)
const visiblePress = computed(() => (pressOpen.value ? press.concat(morePress) : press))

const articles = [
  {
    title: 'HIP-3',
    tag: 'Product Update',
    date: 'Jun 2026',
    datetime: '2026-06-23',
    image: 'BgTJj5fLOjwyvaB2ZzAwDMR69A.png',
    href: 'https://hyperliquid.xyz/article/hip-3',
  },
  {
    title: 'Centralized exchange VALR uses Hyperliquid as infrastructure layer',
    tag: 'Ecosystem',
    date: 'Jul 2026',
    datetime: '2026-07-02',
    image: 'aFT7zmRA4yZCAQFAQUoLtUt79p4.png',
    href: 'https://hyperliquid.xyz/article/valr',
  },
  {
    title: 'Portfolio margin',
    tag: 'Product Update',
    date: 'Dec 2025',
    datetime: '2025-12-23',
    image: 'e1VQOaswkqDbvvAUZip6JUbSI.png',
    href: 'https://hyperliquid.xyz/article/portfolio-margin',
  },
]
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

.cards a {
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
