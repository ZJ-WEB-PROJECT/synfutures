<template>
  <section class="apps">
    <div class="columns">
      <div class="hero">
        <p class="kicker">Apps</p>
        <h1>
          Explore markets for crypto, commodities, indices, FX, and more. Borrow, lend, earn yield, and bridge. Build
          with direct access to HyperCore liquidity. All in one ecosystem.
        </h1>
      </div>

      <div class="filters" role="tablist" aria-label="Categories">
        <button v-for="cat in categories" :key="cat" type="button" role="tab" :aria-selected="active === cat"
          :class="{ on: active === cat }" @click="active = cat">
          {{ cat }}
        </button>
      </div>

      <div ref="cloudEl" class="cloud">
        <a v-for="app in apps" :key="app.name" ref="nodes" :href="app.href" :data-category="app.category"
          target="_blank" rel="noopener noreferrer">
          <img :src="srcFor(app.icon)" :alt="app.name" />
          <span>
            <strong>{{ app.name }}</strong>
            <small>{{ app.category }}</small>
          </span>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref, watch } from 'vue'

const images = import.meta.glob('../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const categories = ['All', 'Exchanges', 'Mobile apps', 'Borrow and Lend', 'Earn', 'NFTs', 'Bridges', 'Builder tools']
const active = ref('All')

const apps = [
  { name: 'Infinex', href: 'https://infinex.xyz/', icon: 'hSeMuwaTm3frq1zCwXObNWKz1zU.svg', category: 'Mobile apps' },
  { name: 'USDT0', href: 'https://usdt0.to/', icon: 'uNueG39qBFzY90q76KaCjQZBizY.png', category: 'Bridges' },
  { name: 'HypeRPC', href: 'https://hyperpc.app/', icon: 'qdKHBLraCVjy0swYVka9B6CZRw0.png', category: 'Builder tools' },
  { name: 'Trade.xyz', href: 'https://app.trade.xyz/', icon: '0TV2egV78i9ocHsdg3QSLBDR6M.png', category: 'Exchanges' },
  { name: 'Based', href: 'https://app.based.one/', icon: 'pZdu0Yxv6kOdBaGAu5jrzgVZUY.png', category: 'Mobile apps' },
  { name: 'Artemis', href: 'https://about.artemis.ai/', icon: 'CYYTjEpHRirFkBJojt27zXAIdOg.png', category: 'Builder tools' },
  { name: 'deBridge', href: 'https://app.debridge.com/', icon: 'LOLZg0PvauOTTuHiSFcasTPSA4.svg', category: 'Bridges' },
  { name: 'Valantis', href: 'https://www.valantis.xyz/', icon: 'RxvLPG44pGy5xV1btG6xsrl39s.jpg', category: 'Earn' },
  { name: 'fomo', href: 'https://fomo.family/', icon: '9VkSg9xBtgDy0QuHIpVqfQKkQ.png', category: 'Mobile apps' },
  { name: 'Dexari', href: 'https://dexari.com/', icon: 'rylKBm7ihjGC8bQWnZrsnOWB7E.png', category: 'Mobile apps' },
  { name: 'Kinetiq', href: 'https://kinetiq.xyz/', icon: 'xIxMHJcJkLK0k5ypk9lYUuBtKPA.webp', category: 'Earn' },
  { name: 'Allium', href: 'https://www.allium.so/', icon: 'BJs3Ke4rnKGAvuAIdvL4OSIODAg.png', category: 'Builder tools' },
  { name: 'Hydromancer', href: 'https://hydromancer.xyz/', icon: 'gZYjDNjQ045sPgdE80madsfPx2g.png', category: 'Builder tools' },
  { name: 'Chainstack', href: 'https://chainstack.com/build-better-with-hyperliquid/', icon: 'mCjHcWgoDvnMWKiAHK6pCrPXXE.jpeg', category: 'Builder tools' },
  { name: 'LayerZero', href: 'https://layerzero.network/', icon: 'UEC1ccoRZyzvx1oUintuPAy76tY.jpg', category: 'Bridges' },
  { name: 'Quicknode', href: 'https://www.quicknode.com/', icon: 'AHaTFa67OLxFZAfDtO4wIdwrlk.png', category: 'Builder tools' },
  { name: 'DefiLlama', href: 'https://defillama.com/protocol/hyperliquid', icon: 'MrJ7ED3gPZH7nj6J97qWR17cLw.png', category: 'Builder tools' },
  { name: 'Morpho', href: 'https://morpho.org/', icon: 'pECAEg3xNjNM9wBfzgcfmn83h0.svg', category: 'Borrow and Lend' },
  { name: 'Unit', href: 'https://hyperunit.xyz/', icon: '2HzI4wxH9JxB27muPIF6ciCZx6g.jpg', category: 'Bridges' },
  { name: 'Felix', href: 'https://www.usefelix.xyz/', icon: 'TOcFJ4iBicRbOgz6bQIzLPJD9ns.jpg', category: 'Borrow and Lend' },
  { name: 'Hypurr', href: 'https://opensea.io/collection/hypurr-hyperevm', icon: 'uNKKSpbdYWm5tQq5RYRSG9GhVYs.png', category: 'NFTs' },
  { name: 'Across', href: 'https://across.to/?from=solana&to=hypercore&inputToken=USDC&outputToken=USDC-SPOT', icon: 'r2P0AtNHy9UGy8uau2p7nMY9Ab8.jpg', category: 'Bridges' },
  { name: 'Nanoreth', href: 'https://github.com/hl-archive-node/nanoreth', icon: 'v4HWLxfY3HugTSXfXeyoB7HQa08.svg', category: 'Builder tools' },
  { name: 'OpenSea', href: 'https://opensea.io/', icon: 'DYjuMYYDQq3eNpuddw3Rrt3e9jA.svg', category: 'NFTs' },
  { name: 'MetaMask', href: 'https://metamask.io/', icon: 'yVYxCnz1fJHKbdYGU9t19yDBlqo.jpg', category: 'Mobile apps' },
  { name: 'VALR', href: 'https://www.valr.com/', icon: 'mZ6f07ZgVcYkitAYmoHOLO0XE.png', category: 'Exchanges' },
  { name: 'HyperLend', href: 'https://app.hyperlend.finance/dashboard', icon: '4I0JvETju4gPYnoiYLOasfEbwo.png', category: 'Borrow and Lend' },
  { name: 'Rysk', href: 'https://app.rysk.finance/', icon: 'rzZlOAIxYxnsHKzDYcvSEXzX11w.png', category: 'Exchanges' },
  { name: 'Dreamcash', href: 'https://dreamcash.xyz/', icon: '3tHHwrJwlSFokSmOk9edDQT4qwY.png', category: 'Mobile apps' },
  { name: 'Alchemy', href: 'https://www.alchemy.com/', icon: '7umG4TZxIGKcA0TZ7B1vPzhRvo.png', category: 'Builder tools' },
  { name: 'Phantom', href: 'https://phantom.com/', icon: 'pfRnfbSYeT82PKpNBCTP68OAEKc.jpg', category: 'Mobile apps' },
  { name: 'Trust Wallet', href: 'https://trustwallet.com/', icon: 'H9E3J8XlbUuAwS6UhxVHKD9R0r8.png', category: 'Mobile apps' },
  { name: 'Hyperbeat', href: 'https://hyperbeat.org', icon: 'gQQutBFyzGrNyG3A8IcaFvVlaA.jpeg', category: 'Earn' },
  { name: 'Rabby', href: 'https://rabby.io/', icon: 'DEWdtXQAjeglxRsycKcWahcYRI.png', category: 'Mobile apps' },
]

const cloudEl = ref(null)
const nodes = ref([])
const points = fibonacci(apps.length)
let angle = 0.4
let baseSpin = 0.004
let frame = 0

function fibonacci(count) {
  const golden = Math.PI * (3 - Math.sqrt(5))
  return Array.from({ length: count }, (_, i) => {
    const y = count === 1 ? 0 : 1 - (i / (count - 1)) * 2
    const radius = Math.sqrt(1 - y * y)
    const theta = golden * i
    return { x: Math.cos(theta) * radius, y, z: Math.sin(theta) * radius }
  })
}

function render() {
  const list = nodes.value
  const tilt = angle * 0.45
  list.forEach((el, i) => {
    const shown = active.value === 'All' || el.dataset.category === active.value
    const p = points[i]
    const x1 = p.x * Math.cos(angle) + p.z * Math.sin(angle)
    const z1 = -p.x * Math.sin(angle) + p.z * Math.cos(angle)
    const y2 = p.y * Math.cos(tilt) - z1 * Math.sin(tilt)
    const z2 = p.y * Math.sin(tilt) + z1 * Math.cos(tilt)
    const roll = angle * 0.35
    const x3 = x1 * Math.cos(roll) - y2 * Math.sin(roll)
    const y3 = x1 * Math.sin(roll) + y2 * Math.cos(roll)
    const box = cloudEl.value
    const width = box?.clientWidth || 1400
    const height = box?.clientHeight || 980
    const narrow = width <= 700
    const rx = narrow ? width * 0.56 : Math.min(560, (width - 180) / 2)
    const ry = narrow ? Math.min(190, height * 0.38) : Math.min(380, (height - 200) / 2)
    const depth = (z2 + 1) / 2
    el.style.setProperty('--x', `${x3 * rx}px`)
    el.style.setProperty('--y', `${y3 * ry}px`)
    el.style.setProperty('--scale', (0.52 + depth * 0.72).toFixed(3))
    el.style.setProperty('--fade', (0.14 + depth * 0.86).toFixed(3))
    el.style.zIndex = String(Math.round(depth * 100))
    el.style.pointerEvents = shown && depth > 0.42 ? 'auto' : 'none'
    el.classList.toggle('is-front', shown && depth > 0.78)
    el.classList.toggle('is-dim', !shown)
  })
}

function tick() {
  angle += baseSpin
  render()
  frame = requestAnimationFrame(tick)
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) baseSpin = 0
  render()
  frame = requestAnimationFrame(tick)
})

onUnmounted(() => {
  cancelAnimationFrame(frame)
})

watch(active, render)
</script>

<style scoped>
.apps {
  margin-top: -72px;
  padding-top: 72px;
  background: #072923;
  color: #fff;
}

.columns {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  border-right: 1px solid rgba(232, 244, 239, 0.18);
  border-left: 1px solid rgba(232, 244, 239, 0.18);
}

.column::before,
.column::after {
  content: "";
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(232, 244, 239, 0.18);
  pointer-events: none;
}

.column::before {
  left: 150px;
}

.column::after {
  right: 150px;
}

.hero {
  display: grid;
  grid-template-columns: 150px minmax(0, 1fr);
  align-items: start;
  padding: 72px 160px 28px 0;
}

.kicker {
  padding: 18px 0 0 28px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.06em;
  line-height: 1;
  text-transform: uppercase;
}

h1 {
  max-width: 920px;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(34px, 3.6vw, 52px);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.08;
}

.filters {
  display: flex;
  gap: 6px;
  padding: 30px;
  border-top: 1px solid rgba(232, 244, 239, 0.18);
  overflow-x: auto;
}

.filters button {
  height: 34px;
  padding: 0 12px;
  border-radius: 10px;
  background: #0f3933;
  color: rgba(255, 255, 255, 0.62);
  font-size: 11px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1;
  text-transform: uppercase;
  white-space: nowrap;
}

.filters button.on,
.filters button:hover {
  background: #97fce3;
  color: #03211c;
}

.cloud {
  position: relative;
  z-index: 2;
  height: 980px;
  overflow: hidden;
  touch-action: none;
}

.cloud a {
  position: absolute;
  left: 50%;
  top: 48%;
  width: 100px;
  height: 100px;
  margin: -74px 0 0 -74px;
  opacity: var(--fade, 0);
  transform: translate3d(var(--x, 0), var(--y, 0), 0) scale(var(--scale, 0.6));
}

.cloud img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
}

.cloud span {
  position: absolute;
  top: calc(100% + 10px);
  left: 50%;
  display: grid;
  gap: 4px;
  justify-items: center;
  opacity: 0;
  transform: translateX(-50%);
  white-space: nowrap;
  pointer-events: none;
}

.cloud a.is-front span,
.cloud a:hover span,
.cloud a:focus-visible span {
  opacity: 1;
}

.cloud a.is-dim {
  filter: brightness(0.2);
}

.cloud a.is-dim span {
  opacity: 0;
}

.cloud strong {
  font-size: 14px;
  font-weight: 560;
}

.cloud small {
  color: rgba(255, 255, 255, 0.55);
  font-size: 11px;
  font-weight: 560;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

@media (min-width: 640px) {
  .apps {
    margin-top: -84px;
    padding-top: 84px;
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

  .hero {
    display: block;
    margin: 0;
    padding: 32px 20px 28px;
  }

  .kicker {
    padding: 0 0 20px;
  }

  h1 {
    max-width: none;
    font-size: 32px;
    line-height: 1.16;
  }

  .filters {
    margin: 0;
    gap: 8px;
    padding: 16px 20px;
  }

  .cloud {
    height: 500px;
  }

  .cloud a {
    width: 72px;
    height: 72px;
    margin: -36px 0 0 -36px;
  }
}
</style>
