<template>
  <footer class="footer" :class="{ 'is-apps': onApps }">
    <div class="wordmark">
      <div class="wordmark-column column">
        <svg viewBox="0 0 1000 128" role="img" aria-label="ELUNAVIX">
          <path fill="#0f3933"
            d="M0 126.23L0 0L97.66 0L97.66 23.55L29.96 23.55L29.96 50.91L77.23 50.91L77.23 73.07L29.96 73.07L29.96 102.51L98.01 102.51L98.01 126.23ZM113.94 126.23L113.94 0L143.9 0L143.9 102.51L204.68 102.51L204.68 126.23ZM275.67 127.97Q262.68 127.97 252.03 124.76Q241.39 121.56 233.77 115.32Q226.15 109.09 222.08 99.91Q218.01 90.74 218.01 78.61L218.01 0L247.97 0L247.97 80.87Q247.97 87.97 251.08 93.25Q254.2 98.53 260.35 101.39Q266.49 104.24 275.67 104.24Q285.02 104.24 291.17 101.39Q297.32 98.53 300.35 93.25Q303.38 87.97 303.38 80.87L303.38 0L333.51 0L333.51 78.61Q333.51 94.72 326.32 105.63Q319.13 116.54 306.15 122.25Q293.16 127.97 275.67 127.97ZM351.34 126.23L351.34 0L390.82 0L435.32 77.92L438.44 85.02L439.65 85.02L439.65 0L468.74 0L468.74 126.23L430.13 126.23L384.07 46.58L381.3 40L380.09 40L380.09 126.23ZM482.6 126.23L527.27 0L567.97 0L612.64 126.23L582.16 126.23L573.51 100.78L521.21 100.78L512.55 126.23ZM565.89 78.79L551.52 36.88L548.05 21.82L546.49 21.82L543.2 36.88L528.83 78.79ZM666.15 126.23L621.3 0L653.33 0L683.12 89.7L685.54 102.34L687.45 102.34L689.7 89.87L719.48 0L751.52 0L706.32 126.23ZM762.08 126.23L762.08 102.51L794.46 102.51L794.46 23.72L762.08 23.72L762.08 0L856.45 0L856.45 23.72L824.42 23.72L824.42 102.51L856.45 102.51L856.45 126.23ZM867.19 126.23L913.77 60.26L870.48 0L905.97 0L933.16 41.9L934.72 41.9L961.9 0L996.36 0L953.77 60.09L1000 126.23L964.33 126.23L933.85 80.52L932.29 80.52L901.65 126.23Z" />
        </svg>
      </div>
    </div>

    <div class="bar">
      <div class="column">
        <RouterLink class="logo" to="/" aria-label="ELUNAVIX">
          <img v-if="!onApps" class="logo" :src="srcFor('a0j6ey3g5tCiaXgIElavjeyF6Sw.gif')" alt="" />
          <svg v-else class="bowtie" viewBox="18 42 140 116" aria-hidden="true">
            <path fill="#03211c" d="M152.75393,98.33694c0,49.53839-30.41458,65.4366-46.54323,51.38164-13.13338-11.52047-17.05043-35.94411-36.86579-38.47859-25.11487-2.99537-27.419,30.41426-44.00855,30.41426-19.35459,0-23.04117-27.87978-23.04117-42.39574,0-14.74629,4.14741-34.7921,20.50659-34.7921,19.12413,0,20.27625,28.80147,44.23899,27.18856,23.7324-1.61291,24.19319-31.56639,39.86116-44.23897,13.59385-11.29016,45.852.69123,45.852,50.92094Z" />
          </svg>
        </RouterLink>
        <div class="groups">
          <div>
            <p>{{ $t('footer.learn') }}</p>
            <RouterLink to="/tech">{{ $t('nav.tech') }}</RouterLink>
            <RouterLink to="/about-us">{{ $t('nav.about') }}</RouterLink>
            <RouterLink to="/apps">{{ $t('nav.apps') }}</RouterLink>
            <RouterLink to="/news">{{ $t('nav.news') }}</RouterLink>
          </div>
          <!-- <div>
            <p>Socials</p>
            <a :href="links.twitter" target="_blank" rel="noopener noreferrer">X/Twitter</a>
            <a :href="links.discord" target="_blank" rel="noopener noreferrer">Discord</a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a :href="links.telegram" target="_blank" rel="noopener noreferrer">Telegram</a>
          </div> -->
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { links } from '@/data/content'

const route = useRoute()
const onApps = computed(() => route.path === '/apps')
const images = import.meta.glob('../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}
</script>

<style scoped>


.column {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
}

.wordmark-column {
  border-left: 1px solid rgba(3, 33, 28, 0.12);
  border-right: 1px solid rgba(3, 33, 28, 0.12);
}

.logo {
  display: block;
  width: 120px;
  object-fit: contain;
  mix-blend-mode: screen;
}

.bowtie {
  display: block;
  width: 78px;
  height: 64px;
  margin-top: 12px;
}


.footer.is-apps {
  background: #072923;
}

.footer.is-apps .wordmark path {
  fill: #97fce3;
}

.footer.is-apps .wordmark-column {
  border-color: rgba(232, 244, 239, 0.18);
}

.footer.is-apps .bar {
  background: #97fce3;
  color: #03211c;
}

.footer.is-apps .groups p {
  color: rgba(3, 33, 28, 0.45);
}

.footer.is-apps .groups a {
  color: #03211c;
}

.footer.is-apps .groups a:hover {
  color: #0b4b40;
}

/* .column::before,
.column::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(3, 33, 28, 0.12);
  pointer-events: none;
} */

.column::before {
  left: 150px;
}

.column::after {
  right: 150px;
}

.wordmark .column {
  padding: 128px 30px 0;
}


.wordmark svg {
  display: block;
  width: 100%;
  height: auto;
}

.bar {
  background: #0f3933;
  color: #fff;
  margin-top: -6px;
}

.bar .column {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 32px;
  min-height: 220px;
  padding: 36px 190px 22px 20px;
  border-color: rgba(232, 244, 239, 0.22);
}

.bar .column::before,
.bar .column::after {
  background: rgba(232, 244, 239, 0.22);
}

.mark {
  display: block;
  margin-top: 8px;
}

.groups {
  display: flex;
  gap: 200px;
}

.groups p,
.groups a {
  display: block;
  font-size: 12px;
  font-weight: 560;
  letter-spacing: 0.06em;
  line-height: 1;
  text-transform: uppercase;
}

.groups p {
  margin-bottom: 16px;
  color: rgba(255, 255, 255, 0.45);
}

.groups a {
  margin-top: 12px;
  color: #fff;
}

.groups a:hover {
  color: #97fce3;
}

@media (max-width: 700px) {
  .column::before {
    left: 52px;
  }

  .column::after {
    right: 0;
  }

  .wordmark-column {
    border-right: 0;
    border-left: 0;
  }

  .wordmark .column {
    padding: 200px 8px 0;
  }

  .bar .logo {
    display: none;
  }

  .bar .column {
    padding: 28px 20px 40px;
  }

  .groups {
    width: 100%;
    gap: 64px;
  }
}
</style>
