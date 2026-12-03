<template>
  <section class="story">
    <div class="columns">
      <div class="hero">
        <p class="kicker">Tech</p>
        <div class="hero-copy">
          <h1>
            Hyperliquid is a layer one blockchain purpose-built for finance. The network supports 200,000 transactions
            per
            second.
          </h1>
          <a v-if="docsLinkAttrs.href" class="pill" :href="docsLinkAttrs.href" :target="docsLinkAttrs.target"
            :rel="docsLinkAttrs.rel">
            rel="noopener noreferrer">
            Read the docs
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div id="diagram" class="arch">
        <div class="arch-copy">
          <p class="kicker">Architecture</p>
          <div class="layers">
            <article v-for="item in layers" :key="item.n">
              <header>
                <h2>{{ item.title }}</h2>
                <span>{{ item.n }}</span>
              </header>
              <p>{{ item.body }}</p>
            </article>
          </div>
        </div>
        <div class="diagram" aria-hidden="true">
          <img v-for="file in diagram" :key="file" :src="srcFor(file)" alt="" />
        </div>
      </div>

      <div class="security column">
        <img class="planet" :src="srcFor('bbQMeedee7wKRzcBOulZefgSE7I.gif')" alt="" />
        <div>
          <p class="kicker">Security</p>
          <p class="lead">
            27 independent validators secure the network by executing transactions and participating in HyperBFT
            consensus. The active validator set is determined by total HYPE stake. Users delegate HYPE to validators
            without transferring custody.
          </p>
          <a class="pill" href="/#security">
            Learn more
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"
                stroke-linejoin="round" />
            </svg>
          </a>
        </div>
      </div>

      <div class="explorers column">
        <p class="kicker">Explorers</p>
        <a v-for="item in explorers" :key="item.name" :href="item.href" target="_blank" rel="noopener noreferrer">
          <img :src="srcFor(item.icon)" alt="" />
          <span class="name">{{ item.name }}</span>
          <span class="host">{{ item.host }}</span>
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
import { getDocsLinkAttrs } from '@/utils/docsUrl'

const docsLinkAttrs = getDocsLinkAttrs()
const images = import.meta.glob('../../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const layers = [
  {
    n: '01',
    title: 'HyperBFT',
    body: 'The Hyperliquid blockchain state comprises two components, HyperCore and HyperEVM, both secured by the same underlying consensus mechanism, HyperBFT.',
  },
  {
    n: '02',
    title: 'HyperCore',
    body: 'Financial primitives that require high performance and are built natively, such as fully onchain perpetuals and spot order books, prediction markets, and staking.',
  },
  {
    n: '03',
    title: 'HyperEVM',
    body: 'A general-purpose programmable layer that enables users and builders to access HyperCore liquidity directly and build apps using smart contracts.',
  },
]

const diagram = [
  'tKthBPk2kWOyP8CZO5AdKxSf5JI.png',
  'RpzSbMI2zcF2WIBt3CPWMfSfeq4.png',
  'qZxswi8qrgoxOzfh3bSm2W7omr0.png',
]

const explorers = [
  { name: 'HyperEVMScan', host: 'hyperevmscan.io', href: 'https://hyperevmscan.io', icon: '1DJxwlmX3TimuHz2n3oBhJjs.png' },
  { name: 'HypurrScan', host: 'hypurrscan.io', href: 'https://hypurrscan.io', icon: '97qqkWR7Zx1V3KY9byErHzes.png' },
  { name: 'Hyperliquid', host: 'app.hyperliquid.xyz', href: 'https://app.hyperliquid.xyz/explorer', icon: 'k9HurldKHRjr9z0ZtDFwN1jHIc.png' },
]
</script>

<style scoped>
.story {
  color: #03211c;
}

.columns {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  border: 1px solid rgba(3, 33, 28, 0.12);
  border-top: none;
  border-bottom: 0;
}

.column {
  position: relative;
}

.column::before,
.column::after {
  content: "";
  position: absolute;
  z-index: 1;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(3, 33, 28, 0.12);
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
  align-items: start;
  padding: 88px 150px 72px 0;
  border-bottom: 1px solid rgba(3, 33, 28, 0.12);
}

.hero .kicker {
  padding: 16px 16px 0 28px;
}

.hero-copy .pill {
  margin: 22px 0 0;
}

h1 {
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(34px, 3.5vw, 52px);
  font-weight: 300;
  letter-spacing: -0.03em;
  line-height: 1.08;
}

.pill {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  margin-left: 10px;
  padding: 0 12px;
  border-radius: 10px;
  background: #e8eaea;
  color: #03211c;
  font-family: var(--font-display);
  font-size: 11px;
  font-weight: 560;
  letter-spacing: 0.06em;
  line-height: 1;
  text-transform: uppercase;
  vertical-align: 6px;
  white-space: nowrap;
}

.pill:hover {
  background: #dcdee0;
}

.arch {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(480px, 1fr);
  align-items: stretch;
  border-bottom: 1px solid rgba(3, 33, 28, 0.12);
}

.arch-copy {
  padding: 36px 0 12px 0;
  background: #fff;
}


.arch .kicker {
  padding: 10px 0 100px 40px;
}

.layers article {
  padding: 28px 36px 32px 40px;
  border-top: 1px solid rgba(3, 33, 28, 0.12);
}

.layers article:hover {
  background: #eceeee;
  cursor: pointer;
}

.layers header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

h2 {
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: 34px;
  font-style: italic;
  font-weight: 400;
  letter-spacing: -0.03em;
}

.layers span {
  display: grid;
  place-items: center;
  width: 32px;
  height: 28px;
  border-radius: 8px;
  background: #97fce3;
  color: #03211c;
  font-size: 12px;
  font-weight: 560;
}

.layers p {
  max-width: 460px;
  margin-top: 12px;
  color: rgba(3, 33, 28, 0.72);
  font-size: 14px;
  line-height: 1.45;
}

.diagram {
  position: relative;
  z-index: 2;
  min-height: 100%;
  background: #072923;
}

.diagram img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.security {
  position: relative;
  display: grid;
  padding: 28px 150px 80px 230px;
  /* border-bottom: 1px solid rgba(3, 33, 28, 0.12); */
}

.planet {
  width: 180px;
  height: 180px;
  object-fit: contain;
}

.security .kicker {
  margin-top: 42px;
}

.lead {
  max-width: 80%;
  margin-top: 18px;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(26px, 3vw, 36px);
  font-weight: 400;
  letter-spacing: -0.03em;
  line-height: 1.2;
}

.security .pill {
  margin: 58px 0 0;
}

.explorers {
  padding: 56px 150px 120px;
}

.explorers .kicker {
  margin-bottom: 28px;
  padding: 0 0 0 80px;

}

.explorers a {
  display: grid;
  grid-template-columns: 36px minmax(160px, 1fr) minmax(160px, 1fr) 16px;
  align-items: center;
  gap: 18px;
  padding: 18px 80px 18px 80px;
  border-top: 1px solid rgba(3, 33, 28, 0.12);
  color: #03211c;
}

.explorers a:hover {
  background: #eceeee;
  cursor: pointer;
}

.explorers a:last-child {
  border-bottom: 1px solid rgba(3, 33, 28, 0.12);
}

.explorers img {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  object-fit: cover;
}

.name {
  font-size: 16px;
  font-weight: 560;
}

.host {
  color: rgba(3, 33, 28, 0.45);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.06em;
  text-align: center;
  text-transform: uppercase;
}

.explorers svg {
  justify-self: end;
  opacity: 0.35;
}

@media (max-width: 900px) {
  .arch {
    grid-template-columns: 1fr;
  }

  .arch-copy {
    padding: 28px 16px 8px;
  }

  .diagram {
    min-height: 420px;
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
    grid-template-columns: 1fr;
    padding: 28px 20px 36px;
  }

  .hero .kicker {
    padding: 0 0 18px;
    margin: 0;
  }

  h1 {
    font-size: 36px;
  }

  .hero-copy .pill,
  .security .pill {
    height: 44px;
    margin: 24px 0 0;
    padding: 0 16px;
    border-radius: 14px;
    font-size: 12px;
  }

  .arch {
    display: flex;
    flex-direction: column;
    padding: 0;
  }

  .diagram {
    order: -1;
    min-height: 340px;
  }

  .arch-copy {
    padding: 0;
  }

  .arch .kicker {
    display: none;
  }

  .layers article {
    padding: 26px 20px 28px;
  }

  .layers header {
    align-items: flex-start;
  }

  h2 {
    font-size: 32px;
  }

  .layers p {
    max-width: none;
    font-size: 16px;
  }

  .security {
    padding: 8px 20px 28px;
  }

  .planet {
    width: 150px;
    height: 120px;
    margin: 0;
    object-position: left center;
  }

  .security .kicker {
    margin-top: 4px;
  }

  .lead {
    max-width: none;
    margin-top: 14px;
    font-size: 28px;
  }

  .explorers {
    padding: 8px 0 56px;
  }

  .explorers .kicker {
    margin-bottom: 8px;
    padding: 0 20px;
  }

  .explorers a {
    grid-template-columns: 40px minmax(0, 1fr) 16px;
    gap: 14px;
    padding: 16px 20px;
  }

  .explorers svg {
    width: 14px;
    height: 14px;
    max-width: none;
  }

  .host {
    display: none;
  }
}
</style>
