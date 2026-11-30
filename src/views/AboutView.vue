<template>
  <section class="about">
    <div class="columns">
      <div class="hero">
        <p class="kicker">About</p>
        <h1>The global community behind Hyperliquid.</h1>
      </div>

      <nav class="marks" aria-label="About">
        <a v-for="item in marks" :key="item.href" :href="item.href">
          <img :src="srcFor(item.icon)" :alt="item.name" />
        </a>
      </nav>

      <img class="hero-photo" :src="srcFor('xdW8Syt1r9PdLdfm8vcz1Vfw1wo.webp')"
        alt="Hyperliquid artwork display in front of large windows and greenery" />

      <article id="local-communities" class="block-1">
        <p class="num">01</p>
        <div class="content-1">
          <h2>Local communities</h2>
          <div class="copy">
            <p>
              Hyperliquid’s grassroots community organizes events across the world, led primarily by
              <a href="https://www.hypurr.co/" target="_blank" rel="noopener noreferrer">Hypurr Collective</a>
              and
              <a href="https://hlglobal.xyz/" target="_blank" rel="noopener noreferrer">HL Global</a>.
              Local meetups, conferences, and developer gatherings have taken place in 20+ countries.
            </p>
          </div>
        </div>
      </article>

      <div class="bento">
        <div class="row">
          <img :src="srcFor('RyhqBVpA8jtSXGXXXJjKmDQrctU.webp')"
            alt="Attendees working together on laptops at a Hyperliquid event" />
          <img :src="srcFor('V53jvn9o9MbCk3IiSHAgbFJ5S8E.jpeg')"
            alt="Trading panel on stage at a Hyperliquid Day event" />
        </div>
        <div class="row flip">
          <img :src="srcFor('3NpBhkwS1CswpIX7hdFh2xQa4ws.webp')"
            alt="Attendees viewing Hyperliquid artwork at an exhibition booth" />
          <img :src="srcFor('O3SY3EAARKp0P6psdNlPI0JiEDk.webp')"
            alt="Crowd of attendees networking at a Hyperliquid event" />
        </div>
      </div>

      <article v-for="section in sections" :id="section.id" :key="section.id" class="block">
        <div class="header">
          <p class="num">{{ section.n }}</p>
          <h2>
            <template v-for="(line, index) in section.title" :key="line">
              <br v-if="index" />{{ line }}
            </template>
          </h2>
        </div>
        <div class="copy">
          <p v-for="(parts, index) in section.paragraphs" :key="index">
            <template v-for="(part, partIndex) in parts" :key="partIndex">
              <a v-if="part.href" :href="part.href" target="_blank" rel="noopener noreferrer">{{ part.text }}</a>
              <template v-else>{{ part.text }}</template>
            </template>
          </p>
          <div v-if="section.news" class="news">
            <p class="label">{{ section.news.label }}</p>
            <a :href="section.news.href" target="_blank" rel="noopener noreferrer">
              <span>
                <strong>{{ section.news.source }}</strong>
                <time :datetime="section.news.datetime">{{ section.news.date }}</time>
              </span>
              <span class="title">{{ section.news.title }}</span>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
                  stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
          </div>
          <a v-if="section.pill" class="pill" :href="section.pill.href" target="_blank" rel="noopener noreferrer">
            {{ section.pill.label }}
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
                stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </a>
          <div v-if="section.apps" class="apps">
            <p class="label">Open-source contributions</p>
            <a v-for="item in contributions" :key="item.name" :href="item.href" target="_blank"
              rel="noopener noreferrer">
              <img :src="srcFor(item.icon)" :alt="item.name + ' logo'" />
              <span>{{ item.name }}</span>
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
                  stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </a>
            <RouterLink class="all" to="/apps">
              <span class="stack">
                <img v-for="file in appIcons" :key="file" :src="srcFor(file)" alt="" />
              </span>
              <span class="all-desktop">All apps</span>
              <span class="all-mobile">View all apps</span>
              <svg class="arrow" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.4"
                  stroke-linecap="round" stroke-linejoin="round" />
              </svg>
            </RouterLink>
          </div>
        </div>
      </article>

      <div id="hypurrpaw" class="paw" aria-hidden="true">
        <div ref="pawEl" class="paw-anim"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import lottie from 'lottie-web/build/player/lottie_light'
import pawData from '@/assets/files/NP4xcA9izm5Kn9RQt5txvTFKUvk.json'

const images = import.meta.glob('../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const marks = [
  { name: 'Community', href: '#local-communities', icon: 'yd9V4EzfiVH7hG8k4TzUsOSuQ.png' },
  { name: 'Hyperliquid Labs', href: '#hyperliquid-labs', icon: '17qzEfB1neWTeQjES9eik5BNUs.png' },
  { name: 'Hyper Foundation', href: '#hyperfoundation', icon: 'iwuYHrwTStvZ8WStodkHKe6Y.png' },
  { name: 'Hyperliquid Policy Center', href: '#hyperliquid-policy-center', icon: 'sNeulQwrtQHMeIZENIfHj3jJB4.png' },
  { name: 'Builders', href: '#builders', icon: 'uh1oe3e0tVGcscKX9vKsYiJ8ho.png' },
]

const sections = [
  {
    id: 'hyperliquid-labs',
    n: '02',
    title: ['Hyperliquid Labs'],
    paragraphs: [
      [{ text: 'Hyperliquid Labs leads core development of the Hyperliquid blockchain.' }],
      [{ text: 'Founded by Harvard classmates Jeff Yan and iliensinc, Hyperliquid Labs is entirely self-funded and has not taken any external capital. This independence allows the team to focus on technical and product excellence.' }],
    ],
    news: {
      label: 'Latest news',
      href: 'https://colossus.com/article/beyond-the-sky-jeffrey-yan-hyperliquid/',
      source: 'Colossus',
      date: 'Apr 1, 2026',
      datetime: '2026-04-01',
      title: 'Beyond the Sky – Interview with Jeffrey Yan',
    },
  },
  {
    id: 'hyperfoundation',
    n: '03',
    title: ['Hyper Foundation'],
    paragraphs: [[
      { text: 'Hyper Foundation supports the long-term growth and decentralization of the Hyperliquid ecosystem and blockchain. It runs a bug bounty program to enhance network security, staking delegation program to support a diverse validator set, and ecosystem grants program.' },
    ]],
    pill: { href: 'https://hyperfoundation.org/', label: 'Hyper Foundation' },
  },
  {
    id: 'hyperliquid-policy-center',
    n: '04',
    title: ['Hyperliquid Policy Center'],
    paragraphs: [[
      { text: 'The ' },
      { text: 'Hyperliquid Policy Center', href: 'https://hyperliquidpolicy.org/' },
      { text: ' advocates for a clear regulatory path for Americans to access decentralized markets and for the entrepreneurs building those markets to do so in the United States.' },
    ]],
    pill: { href: 'https://hyperliquidpolicy.org/', label: 'Hyperliquid Policy Center' },
  },
  {
    id: 'builders',
    n: '05',
    title: ['Builders and', 'open-source community'],
    paragraphs: [[
      { text: 'Many of the most important financial primitives and applications on Hyperliquid are built by independent teams. Community members have also contributed open source archive node implementation for HyperEVM used by many application developers, open source methodology for market assessment, and SDKs in various languages.' },
    ]],
    apps: true,
  },
]

const contributions = [
  { name: 'Nanoreth', href: 'https://github.com/hl-archive-node/nanoreth', icon: 'D9FMZU83iYmSNhwoWmICZ2ZaIPo.png' },
  { name: 'Hydromancer', href: 'https://docs.hydromancer.xyz/reservoir', icon: 'gZYjDNjQ045sPgdE80madsfPx2g.png' },
  { name: 'Allium', href: 'https://docs.allium.so/historical-data/supported-blockchains/hyperliquid/overview', icon: 'BJs3Ke4rnKGAvuAIdvL4OSIODAg.png' },
  { name: 'Quicknode', href: 'https://www.quicknode.com/docs/hyperliquid', icon: 'AHaTFa67OLxFZAfDtO4wIdwrlk.png' },
]

const appIcons = [
  'dbhgVnig4kxJi3s6kr5GXbMNxvU.jpg',
  'Jk79h54KMwgq7qeDCxyBFUwLo.jpg',
  'GkLP8pOEqpWqFPF3CXQWTdNvjBk.svg',
]

const pawEl = ref(null)
let anim
let observer

onMounted(() => {
  if (!pawEl.value) return
  anim = lottie.loadAnimation({
    container: pawEl.value,
    renderer: 'svg',
    loop: true,
    autoplay: false,
    animationData: pawData,
  })
  observer = new IntersectionObserver(([entry]) => {
    if (!anim) return
    if (entry.isIntersecting) anim.play()
    else anim.pause()
  }, { threshold: 0.2 })
  observer.observe(pawEl.value)
})

onUnmounted(() => {
  observer?.disconnect()
  anim?.destroy()
})
</script>

<style scoped>
.about {
  --line: rgba(3, 33, 28, 0.12);
  color: #03211c;
}

.columns {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  border: 1px solid var(--line);
  border-top: none;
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

.kicker,
.num,
.label,
.news time,
.pill {
  color: rgba(3, 33, 28, 0.45);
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
  min-height: 196px;
  padding: 72px 180px 64px 0;
}

.hero .kicker {
  padding-left: 28px;
}

h1,
h2 {
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-weight: 400;
  letter-spacing: -0.03em;
}

h1 {
  font-size: clamp(40px, 4.4vw, 64px);
  line-height: 1.05;
}

.marks {
  display: flex;
  align-items: center;
  gap: 50px;
  height: 88px;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
  padding: 0 30px;
}

.marks img {
  height: 32px;
  width: auto;
  object-fit: contain;
  filter: grayscale(1);
  opacity: 0.55;
}

.marks a:hover img {
  opacity: 0.85;
  filter: grayscale(0);
}

.hero-photo {
  position: relative;
  z-index: 2;
  width: 100%;
  height: clamp(380px, 46vw, 640px);
  object-fit: cover;
  object-position: center 62%;
}

.block {
  display: grid;
  grid-template-columns: 2fr 2fr;
  padding: 0px 150px 80px 0;
  scroll-margin-top: 88px;
}

.block-1 {
  padding: 30px 150px 80px 30px;
}

.block .header {
  padding: 28px 0 0 28px;
}

.content-1 {
  display: grid;
  grid-template-columns: 2fr 2fr;
}

.block+.block,
.bento+.block {
  border-top: 1px solid var(--line);
}

.num {}

h2 {
  padding-top: 64px;
  font-size: clamp(32px, 3vw, 44px);
  line-height: 1.15;
}

.copy {
  display: flex;
  flex-direction: column;
  padding-top: 72px;
}

.copy p+p {
  margin-top: 18px;
}

.copy p,
.apps a,
.news a {
  font-size: 15px;
  line-height: 1.5;
}

.copy a {
  padding: 0 2px;
  border-radius: 2px;
  background-color: rgba(68, 114, 89, 0.12);
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
  color: #447259;
  text-decoration: none;
}

.copy a:hover {
  background-color: rgba(151, 252, 227, 0.55);
}

.bento {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 0 20px 72px;
  background: #f8f9f9;
}

.bento .row {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 12px;
  height: 280px;
}

.bento .flip {
  grid-template-columns: 1fr 1.55fr;
  height: 230px;
}

.bento img {
  width: 100%;
  height: 280px;
  border-radius: 16px;
  object-fit: cover;
}

.news {
  margin-top: 56px;
}

.label {
  padding: 18px 0;
  /* border-top: 1px solid var(--line); */
}

.news a,
.apps a {
  display: grid;
  align-items: center;
  gap: 16px;
  padding: 20px 0;
  border-top: 1px solid var(--line);
  background: none;
  color: #03211c;
  text-decoration: none;
}

.news a {
  grid-template-columns: 150px minmax(0, 1fr) 16px;
}

.apps a {
  grid-template-columns: 46px minmax(0, 1fr) 16px;
}

.apps a:last-child {
  border-bottom: 1px solid var(--line);
}

.news strong {
  display: block;
  color: #03211c;
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.06em;
}

.news time {
  display: block;
  margin-top: 8px;
}

.news .title {
  font-size: 20px;
  font-weight: 500;
  letter-spacing: -0.02em;
  line-height: 1.25;
}

.news svg,
.apps svg {
  justify-self: end;
  opacity: 0.35;
}

.copy .pill {
  display: inline-flex;
  align-self: flex-start;
  align-items: center;
  gap: 8px;
  height: 36px;
  margin-top: 28px;
  padding: 0 14px;
  border-radius: 10px;
  background: #e8eaea;
  color: #03211c;
  text-decoration: none;
}

.pill:hover {
  background: #dcdee0;
}

.pill svg {
  color: #03211c;
  opacity: 1;
}

.apps {
  margin-top: 48px;
}

.apps img,
.stack img {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  object-fit: cover;
}

.stack {
  position: relative;
  width: 46px;
  height: 32px;
}

.stack img {
  position: absolute;
  top: 4px;
  width: 24px;
  height: 24px;
  border: 2px solid #f8f9f9;
}

.stack img:nth-child(1) {
  left: 0;
}

.stack img:nth-child(2) {
  left: 10px;
}

.stack img:nth-child(3) {
  left: 20px;
}

.paw {
  position: relative;
  z-index: 2;
  height: 420px;
  overflow: hidden;
  background: #f8f9f9;
  scroll-margin-top: 88px;
}

.paw-anim {
  position: absolute;
  top: 50%;
  right: 0;
  width: min(640px, 78%);
  transform: translateY(-50%);
}

.all-mobile {
  display: none;
}

@media (max-width: 900px) {

  .hero,
  .block {
    grid-template-columns: 1fr;
    padding-right: 20px;
    padding-left: 20px;
  }

  .hero .kicker,
  .num {
    padding-left: 0;
  }

  h2,
  .copy {
    padding-top: 16px;
  }

  .marks {
    height: auto;
    margin: 0 20px;
    padding: 16px 0;
    overflow-x: auto;
  }

  .bento .row,
  .bento .flip {
    grid-template-columns: 1fr 1fr;
    height: 180px;
  }

  .block .header {
    padding: 28px 0 0 0;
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
    min-height: 0;
    padding: 28px 20px 20px;
  }

  h1 {
    font-size: 40px;
  }

  .marks {
    display: none;
  }

  .hero-photo {
    height: 250px;
    object-position: center;
  }

  .block,
  .block-1 {
    display: block;
    padding: 28px 20px 36px;
  }

  .content-1 {
    display: block;
  }

  .num {
    display: block;
    margin-bottom: 22px;
  }

  h2 {
    padding-top: 0;
    font-size: 32px;
  }

  .copy {
    padding-top: 14px;
  }

  .copy p,
  .apps a,
  .news a {
    font-size: 16px;
  }

  .bento {
    gap: 12px;
    padding: 0 16px 40px;
  }

  .bento .row,
  .bento .flip {
    display: flex;
    flex-direction: column;
    height: auto;
  }

  .bento img {
    height: 230px;
    border-radius: 18px;
  }

  .news {
    margin-top: 36px;
  }

  .news a {
    grid-template-columns: minmax(0, 1fr) 16px;
    align-items: start;
    gap: 8px 12px;
    padding: 16px 0;
  }

  .news .title {
    grid-column: 1;
    grid-row: 1;
    font-size: 18px;
  }

  .news svg {
    grid-column: 2;
    grid-row: 1;
    width: 14px;
    height: 14px;
    max-width: none;
    margin-top: 4px;
  }

  .news a>span:first-child {
    grid-column: 1 / -1;
    grid-row: 2;
  }

  .copy .pill {
    height: 44px;
    margin-top: 22px;
    padding: 0 16px;
    border-radius: 14px;
  }

  .apps {
    margin-top: 32px;
  }

  .apps a {
    grid-template-columns: 40px minmax(0, 1fr) 16px;
    min-height: 64px;
    padding: 12px 0;
  }

  .apps svg {
    width: 14px;
    height: 14px;
    max-width: none;
  }

  .apps a.all {
    grid-template-columns: minmax(0, 1fr) 16px;
  }

  .apps a.all .stack,
  .all-desktop {
    display: none;
  }

  .all-mobile {
    display: block;
    color: rgba(3, 33, 28, 0.45);
    font-size: 12px;
    font-weight: 560;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  .paw {
    height: 220px;
  }

  .paw-anim {
    width: 100%;
  }
}
</style>
