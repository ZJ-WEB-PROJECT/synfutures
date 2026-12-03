<template>
  <section id="features" class="features">
    <div class="panel">
      <ul class="metrics">
        <li v-for="item in metrics" :key="item.label">
          <p class="value">
            <span v-if="item.unit" class="unit">{{ item.unit }}</span>
            {{ item.value }}
          </p>
          <p class="label">{{ item.label }}</p>
        </li>
      </ul>

      <div class="promo">
        <span class="mark-wrap">
          <img class="mark" :src="srcFor('a0j6ey3g5tCiaXgIElavjeyF6Sw.gif')" alt="" />
        </span>
        <p class="eyebrow">STAY IN CONTROL OF YOUR OWN FINANCES</p>
        <h2>BTC, S&amp;P 500, oil, FX, and other assets - available <br>24/7.</h2>
        <a v-if="tradeLinkAttrs.href" class="trade" :href="tradeLinkAttrs.href" :target="tradeLinkAttrs.target"
          :rel="tradeLinkAttrs.rel">
          Trade
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
              stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>

      <div class="ticker" aria-label="Top perpetual markets by 24-hour volume">
        <div class="ticker-track">
          <a v-for="market in markets" :key="market.name" class="ticker-card" :href="market.href" target="_blank"
            rel="noopener noreferrer" :aria-label="`Trade ${market.name} at $${market.price}`">
            <img :src="market.icon" alt="" />
            <span>
              <span class="ticker-name">{{ market.name }}</span>
              <span class="ticker-price">${{ market.price }}</span>
            </span>
          </a>
          <a v-for="market in markets" :key="`${market.name}-copy`" class="ticker-card" :href="market.href"
            target="_blank" rel="noopener noreferrer" tabindex="-1" aria-hidden="true">
            <img :src="market.icon" alt="" />
            <span>
              <span class="ticker-name">{{ market.name }}</span>
              <span class="ticker-price">${{ market.price }}</span>
            </span>
          </a>
        </div>
      </div>

      <div class="shot">
        <img class="art" :src="srcFor('s5jGaCyUQhvPIgTSowfVK2lBI.webp')" alt="" />
        <!-- <img class="screen" :src="srcFor('rgMexOrPsYctoC9CivybDI3BQ.png')" alt="Hyperliquid app" /> -->
      </div>

      <p class="apps-label">OTHER APPS</p>
      <ul class="apps">
        <li v-for="app in apps" :key="app.name">
          <a :href="app.href" target="_blank" rel="noopener noreferrer">
            <img class="app-icon" :src="srcFor(app.icon)" alt="" />
            <span class="app-name">{{ app.name }}</span>
            <span class="app-host">{{ app.host }}</span>
            <svg class="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </li>
        <li>
          <RouterLink class="all-apps" to="/apps">
            <span class="stack" aria-hidden="true">
              <img :src="srcFor('GkLP8pOEqpWqFPF3CXQWTdNvjBk.svg')" alt="" />
              <img :src="srcFor('Jk79h54KMwgq7qeDCxyBFUwLo.jpg')" alt="" />
              <img :src="srcFor('dbhgVnig4kxJi3s6kr5GXbMNxvU.jpg')" alt="" />
            </span>
            <span class="app-name">All apps</span>
            <span class="app-host">View all apps</span>
            <svg class="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
          </RouterLink>
        </li>
      </ul>

      <div class="builder">
        <div class="particle-frame">
          <img class="particles" :src="srcFor('9rgENqDj06UDo6fSVyTC3qeVw.gif')" alt="Builder codes particles" />
        </div>
        <p class="eyebrow">Builder codes</p>
        <h2>Integrate Hyperliquid</h2>
        <p class="body">
          Builder codes allow builders to tap into Hyperliquid’s liquidity and charge fees on a per order basis
          without developing the backend. Similar to AWS for cloud infrastructure, builders own their users, while
          Hyperliquid provides the underlying liquidity and execution.
        </p>
        <a v-if="tradeLinkAttrs.href" class="build" :href="tradeLinkAttrs.href" :target="tradeLinkAttrs.target"
          :rel="tradeLinkAttrs.rel">
          rel="noopener noreferrer">
          Start building
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
              stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { getTradeLinkAttrs } from '@/utils/tradeUrl'

const tradeLinkAttrs = getTradeLinkAttrs()
const images = import.meta.glob('../../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const metrics = [
  { unit: '$', value: '2.7B', label: '24H volume' },
  { unit: '$', value: '10.3B', label: 'Open interest' },
  { unit: '', value: '3.5M', label: 'USERS' },
  { unit: '', value: '10.7k / 200k', label: 'TPS / MAX TPS' },
]

const markets = [
  ['BTC', '59,383', 'BTC'],
  ['ETH', '1,648.5', 'ETH'],
  ['HYPE', '62.827', 'HYPE'],
  ['ZEC', '718.44', 'ZEC'],
  ['SOL', '70.755', 'SOL'],
  ['XYZ100', '26,738', 'xyz:XYZ100'],
  ['S&P500', '7,304.8', 'xyz:SP500'],
  ['NVDA', '150.03', 'xyz:NVDA'],
  ['XRP', '0.93102', 'XRP'],
  ['SKHYNIX', '851.60', 'xyz:SKHX'],
].map(([name, price, id]) => ({
  name,
  price,
  href: `https://app.hyperliquid.xyz/trade/${id}`,
  icon: `https://app.hyperliquid.xyz/coins/${id}.svg`,
}))

const apps = [
  { name: 'HyperLend', host: 'app.hyperlend.finance', href: 'https://app.hyperlend.finance', icon: '4I0JvETju4gPYnoiYLOasfEbwo.png' },
  { name: 'Kinetiq', host: 'kinetiq.xyz', href: 'https://kinetiq.xyz', icon: 'AzfuAQEUH5Ghov0i3zvA1ZXip2s.webp' },
  { name: 'Morpho', host: 'app.morpho.org', href: 'https://app.morpho.org', icon: 'pECAEg3xNjNM9wBfzgcfmn83h0.svg' },
  { name: 'Rysk', host: 'app.rysk.finance', href: 'https://app.rysk.finance', icon: 'rzZlOAIxYxnsHKzDYcvSEXzX11w.png' },
  { name: 'Trade[XYZ]', host: 'app.trade.xyz', href: 'https://app.trade.xyz', icon: 'k2TCRAAcgmStd9ft8j0j9ARCl4.svg' },
]
</script>

<style scoped>
.features {
  background: #f6f7f7;
  color: #03211c;
  padding: 0;
  scroll-margin-top: 88px;
}

.panel {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  padding: 0 150px 96px;
  border: 1px solid rgba(3, 33, 28, 0.12);
  border-bottom: 0;
}

.panel::before,
.panel::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(3, 33, 28, 0.12);
}

.panel::before { left: 150px; }
.panel::after { right: 150px; }

.metrics {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px 12px;
  padding: 28px 8px;
  border-bottom: 1px solid rgba(3, 33, 28, 0.08);
  text-align: center;
}

.value {
  font-size: 22px;
  line-height: 1.2;
}

.unit {
  color: rgba(3, 33, 28, 0.4);
}

.label {
  margin-top: 4px;
  color: rgba(3, 33, 28, 0.45);
  font-size: 11px;
  font-weight: 560;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.promo {
  max-width: 860px;
  margin: 72px auto 0;
}

.mark-wrap {
  display: grid;
  place-items: center;
  width: 64px;
  height: 64px;
  overflow: hidden;
  border-radius: 18px;
  background: #072924;
}

.mark {
  width: 78%;
  height: 78%;
  object-fit: contain;
}

.eyebrow {
  margin-top: 28px;
  color: rgba(3, 33, 28, 0.45);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

h2 {
  margin-top: 12px;
  max-width: 100%;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(28px, 4vw, 40px);
  font-weight: 500;
  line-height: 1.15;
  letter-spacing: -0.03em;
}

.trade,
.build {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  margin-top: 24px;
  padding: 0 16px;
  border-radius: 12px;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1;
  text-transform: uppercase;
}

.trade {
  background: #97fce3;
  color: #03211c;
}

.trade:hover {
  background: #74f6d4;
}

.ticker {
  margin-top: 48px;
  overflow: hidden;
  border-top: 1px solid rgba(3, 33, 28, 0.08);
  mask-image: linear-gradient(90deg, transparent, #000 4%, #000 96%, transparent);
}

.ticker-track {
  display: flex;
  width: max-content;
  animation: ticker 40s linear infinite;
}

.ticker-card {
  display: flex;
  align-items: center;
  gap: 10px;
  min-width: 148px;
  padding: 16px 18px;
}

.ticker-card img {
  width: 28px;
  height: 28px;
  border-radius: 50%;
  object-fit: cover;
}

.ticker-name,
.ticker-price {
  display: block;
}

.ticker-name {
  color: rgba(3, 33, 28, 0.55);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.ticker-price {
  font-size: 14px;
}

.shot {
  position: relative;
}

.art,
.screen {
  display: block;
  width: 100%;
}

.screen {
  position: absolute;
  top: 8%;
  left: 5%;
  width: 90%;
  height: auto;
  border-radius: 12px;
  box-shadow: 0 24px 60px rgba(3, 33, 28, 0.28);
}

.apps-label {
  margin-top: 32px;
  color: rgba(3, 33, 28, 0.4);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.08em;
  padding: 40px 0 32px 80px;
}

.apps {
  margin-top: 16px;
}

.apps a,
.all-apps {
  display: grid;
  grid-template-columns: 36px 1fr auto 16px;
  align-items: center;
  gap: 16px;
  min-height: 64px;
  padding: 16px 80px 16px 80px;
  border-top: 1px solid rgba(3, 33, 28, 0.08);
  color: #03211c;
}

.apps li:hover{
  background: #eceeee;
}

.app-icon,
.stack img {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  object-fit: cover;
}

.app-name {
  font-size: 16px;
}

.app-host {
  color: rgba(3, 33, 28, 0.4);
  font-size: 12px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.arrow {
  color: rgba(3, 33, 28, 0.35);
}

.stack {
  display: flex;
  width: 36px;
}

.stack img {
  width: 22px;
  height: 22px;
  margin-left: -8px;
  border: 1px solid #fff;
}

.stack img:first-child {
  margin-left: 0;
}

.builder {
  margin: 80px 80px 40px;
  text-align: left;
}

.particles {
  width: 224px;
  height: 224px;
  max-width: none;
  object-fit: cover;
  transform: rotate(-90deg);
}

.build {
  background: #e8eaea;
  color: #03211c;
}

.build:hover {
  background: #dcdee0;
}

.body {
  margin-top: 16px;
  max-width: 46em;
  color: rgba(3, 33, 28, 0.55);
  font-size: 15px;
  line-height: 1.5;
}

@keyframes ticker {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none;
  }
}

@media (min-width: 800px) {
  .metrics {
    grid-template-columns: repeat(4, 1fr);
    padding: 32px 0;
  }

  .value {
    font-size: 28px;
  }
}

@media (max-width: 700px) {
  .panel {
    padding: 0 0 56px;
    border-right: 0;
    border-left: 0;
  }

  .panel::before,
  .panel::after {
    display: none;
  }

  .metrics {
    gap: 0;
    margin: 0;
    padding: 0;
  }

  .metrics li {
    padding: 22px 16px 20px;
  }

  .metrics li:nth-child(odd) {
    border-right: 1px solid rgba(3, 33, 28, 0.12);
  }

  .metrics li:nth-child(-n + 2) {
    border-bottom: 1px solid rgba(3, 33, 28, 0.12);
  }

  .value {
    font-size: 26px;
  }

  .promo {
    margin: 48px 20px 0;
  }

  .mark-wrap {
    width: 56px;
    height: 56px;
    border-radius: 16px;
  }

  h2 br {
    display: none;
  }

  h2 {
    font-size: 32px;
  }

  .ticker {
    position: relative;
    z-index: 2;
    margin-top: 36px;
    margin-bottom: -42px;
    border-top: 0;
  }

  .ticker-card {
    min-width: 132px;
    padding: 12px 14px;
    background: transparent;
  }

  .apps-label {
    margin-top: 8px;
    padding: 28px 20px 4px;
  }

  .apps {
    margin-top: 8px;
  }

  .app-host {
    display: none;
  }

  .apps a,
  .all-apps {
    grid-template-columns: 40px minmax(0, 1fr) 16px;
    gap: 14px;
    min-height: 68px;
    padding: 12px 20px;
  }

  .apps a.all-apps {
    grid-template-columns: minmax(0, 1fr) 16px;
  }

  .all-apps .stack,
  .all-apps .app-name {
    display: none;
  }

  .all-apps .app-host {
    display: block;
    color: rgba(3, 33, 28, 0.45);
    font-size: 12px;
    letter-spacing: 0.08em;
  }

  .builder {
    margin: 48px 20px 0;
  }

  .particles {
    width: 180px;
    height: 180px;
    object-fit: contain;
  }

  .body {
    font-size: 16px;
  }
}
</style>
