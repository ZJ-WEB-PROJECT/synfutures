<template>
  <section class="hero">
    <div class="grid">
      <h1 class="title">Infrastructure to House All Finance</h1>
      <div class="aside">
        <p class="lede">Crypto, commodities, indices, and FX markets. Available 24/7 onchain, without intermediaries.
        </p>
        <a v-if="tradeLinkAttrs.href" class="trade" :href="tradeLinkAttrs.href" :target="tradeLinkAttrs.target"
          :rel="tradeLinkAttrs.rel">
          Trade
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
              stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </a>
        <button v-else type="button" class="trade">
          Trade
          <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
            <path d="M4.5 11.5 11.5 4.5M6.5 4.5h5v5" fill="none" stroke="currentColor" stroke-width="1.4"
              stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>
      </div>
    </div>

    <div class="strip" aria-label="Partners">
      <div class="track">
        <ul class="set">
          <li v-for="logo in logos" :key="logo.name">
            <img :src="logo.src" :alt="logo.name" />
          </li>
        </ul>
        <ul class="set" aria-hidden="true">
          <li v-for="logo in logos" :key="`${logo.name}-copy`">
            <img :src="logo.src" alt="" />
          </li>
        </ul>
      </div>
    </div>
    <div class="framer-e825yf" data-border="true" data-framer-name="Hero app preview" id="hero-image">
      <div class="framer-1pn0pj7">
        <div class="framer-1snpb7k" data-framer-name="Preview image layer">
          <div class="framer-1cn0nzj hidden-136l7mo hidden-q9nue0" data-framer-name="Animated lines wrapper">
            <div class="framer-1mxgi5i">
              <div class="framer-1lq1oyc" data-framer-name="Preview top line">
                <div class="framer-hf1v82-container">
                  <div class="framer-jLLBP framer-1cwizcn framer-v-csu93u" data-framer-name="Finish 2"
                    data-highlight="true"
                    style="background-color: rgba(255, 255, 255, 0); height: 100%; width: 100%; opacity: 1;">
                    <div class="framer-1aeak4i" data-framer-name="Drop"
                      style="background: linear-gradient(180deg, rgba(249, 252, 252, 0) 0%, var(--token-0561afd7-637a-4c1f-9bec-295a2a052f31, rgb(249, 252, 252)) 100%); opacity: 0.6; transform: none; transform-origin: 50% 50% 0px;">
                    </div>
                  </div>
                </div>
                <div class="framer-znvmcf-container" data-framer-name="Animated line" name="Animated line">
                  <div name="Animated line" class="framer-jLLBP framer-1cwizcn framer-v-1azvatu"
                    data-framer-name="Starter 5s" data-highlight="true"
                    style="background-color: rgba(255, 255, 255, 0); height: 100%; width: 100%; opacity: 1;">
                    <div class="framer-1aeak4i" data-framer-name="Drop"
                      style="background: linear-gradient(180deg, rgba(249, 252, 252, 0) 0%, var(--token-0561afd7-637a-4c1f-9bec-295a2a052f31, rgb(249, 252, 252)) 100%); opacity: 0.6; transform: none; transform-origin: 50% 50% 0px;">
                    </div>
                  </div>
                </div>
              </div>
              <div class="framer-1ujp082-container" data-framer-name="Animated line" name="Animated line">
                <div name="Animated line" class="framer-jLLBP framer-1cwizcn framer-v-1sm44nz"
                  data-framer-name="Starter 0s" data-highlight="true"
                  style="background-color: rgba(255, 255, 255, 0); height: 100%; width: 100%; opacity: 1;">
                  <div class="framer-1aeak4i" data-framer-name="Drop"
                    style="background: linear-gradient(180deg, rgba(249, 252, 252, 0) 0%, var(--token-0561afd7-637a-4c1f-9bec-295a2a052f31, rgb(249, 252, 252)) 100%); opacity: 0.6; transform: none; transform-origin: 50% 50% 0px;">
                  </div>
                </div>
              </div>
              <div class="framer-1xs392y-container">
                <div class="framer-jLLBP framer-1cwizcn framer-v-1sm44nz" data-framer-name="Starter 0s"
                  data-highlight="true"
                  style="background-color: rgba(255, 255, 255, 0); height: 100%; width: 100%; opacity: 1;">
                  <div class="framer-1aeak4i" data-framer-name="Drop"
                    style="background: linear-gradient(180deg, rgba(249, 252, 252, 0) 0%, var(--token-0561afd7-637a-4c1f-9bec-295a2a052f31, rgb(249, 252, 252)) 100%); opacity: 0.6; transform: none; transform-origin: 50% 50% 0px;">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="framer-16lhclm" data-framer-appear-id="16lhclm" data-framer-name="Video wrapper"
        style="opacity: 1; transform: none; will-change: transform;">
        <div class="framer-17dm7gv-container" data-framer-name="Hero video" name="Hero video"><video ref="heroVideo"
            :src="heroVideoSrc" :poster="heroPoster" loop muted playsinline autoplay preload="auto"
            style="cursor: auto; width: 100%; height: 100%; border-radius: 0px; display: block; object-fit: cover; background-color: rgba(0, 0, 0, 0); object-position: 50% 50%;"></video>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { getTradeLinkAttrs } from '@/utils/tradeUrl'
import heroVideoSrc from '@/assets/media/HL-header-web_3-14s-mid.mp4'
import heroPoster from '@/assets/images/mhaUGIOzxAOVIszELynK2HeoB8w.png'

const tradeLinkAttrs = getTradeLinkAttrs()
const heroVideo = ref(null)

onMounted(() => {
  const video = heroVideo.value
  if (!video) return
  video.muted = true
  video.play()?.catch(() => { })
})

const images = import.meta.glob('../../assets/images/*.png', { eager: true, import: 'default' })

const files = [
  ['Valr', 'nNAri1FxEtgSUxT97r64QS2mt4.png'],
  ['Copper', 'partner-copper.png'],
  ['Coinbase', 'EqJH1hP6owmHyqVyMufTadIUXt4.png'],
  ['IMC', 'JE6WeSuSzL5K2ILqAVztC94msI.png'],
  ['Ripple', 'iy8B6BsVxX2fIMOvcV5jji9PisU.png'],
  ['Circle', 'dV5tEn7J7TelLKozssaFOLAPAo.png'],
  ['USDT0', 'V32IAf005RZl3PQePiYr41c9k.png'],
  ['Anchorage', 'xenwg8fHiVO9PTnc46ZUzwKEE8.png'],
  ['Bitgo', 'AlyPe4XkVU50HMtjSY5oDDDkGs.png'],
  ['Fireblocks', 'W0vFV85bhMrqyLUXOJABvbIpf8Y.png'],
  ['Galaxy', 'Hrl1RQAjhaRpEjQL3Q9pDaZNPY.png'],
  ['MetaMask', '14bm6zT59hinLeqzlX1WPKDalcQ.png'],
  ['Ledger', 'wGiwkyRss70gHLRmKRwcc1Xp0.png'],
  ['Phantom', 'hh9JNBIrkXZ6rPuRbKeBY5wAYI8.png'],
  ['Grayscale', 'LnKlioyeWiMbQo2uvCQM7zM1RE.png'],
  ['Bitwise', 'HxHf6V3wM7SonOeWev4bGy5MkQ.png'],
  ['21shares', 'MA99GdUTjjKpae43v2cehfvs.png'],
  ['Komainu', 'y9oCkhXHyVip9wGyTlH3DPMxSaE.png'],
  ['FalconX', '3zUJGOLcV16I26hg4eP0pEusb0.png'],
  ['Trust', 'cGyUBTnmmek7o3egFdV4HKyxtk.png'],
  ['Alchemy', '9l7WI1M1prxOhKofiEytrW4VTc.png'],
  ['Talos', '9wceMy8h5QBcnifKpg9sRnPzks.png'],
  ['Elliptic', 'vE4SpgGZgxDA1mBbQ3vYzNAek.png'],
  ['TRM', '8vlmKlqaUzV1xuxw627RXL6DPE.png'],
  ['Chainalysis', 'partner-chainalysis.png'],
  ['Flowdesk', 'C0mUD7qK7yA68Xh59D8tSaww.png'],
  ['Quicknode', 'XsXdB9CRHfEC90njy6UD2yXTgcE.png'],
  ['Rabby', '7B9OsfPiLBta9ktO8ubTLwKchQ.png'],
  ['Figment', 'SZBUp6ONfxQEXDMdMooWxsOrT5E.png'],
  ['DefiLlama', '6FqPZYTgwORhLzkH3WgY9h43EI4.png'],
  ['Artemis', '3yAcUOGSnalhE7Ebj2SosVsyQ0.png'],
  ['Morpho', 'JDWl0SLovCAZB57q6yFO3by8UM.png'],
  ['SAFE', 'KPTupAkYfXha3gwBaDkvxiGk7k.png'],
  ['Fordefi', 'sBoc1I5vw5YdX0G7WbQmnIjdo.png'],
  ['Unit', '0vOs6PZULU57MyiCtJ5scNyndi0.png'],
  ['Xyz', '69mhIVu9z1s3lvlxUEyp8k82Zk.png'],
  ['Velo', 'IiGxvtitFsveD7PEnAF7RDGchOc.png'],
  ['Allium', '1sC0hhcrZfjDQMRuj0hmiKsWbk.png'],
  ['Blockaid', '0DOZv4O05fRsYuQz4wk62NGfwQ.png'],
  ['Paribu', 'MA99GdUTjjKpae43v2cehfvs.png'],
]

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith(`/${file}`))
  return hit?.[1]
}

const logos = files
  .map(([name, file]) => ({ name, src: srcFor(file) }))
  .filter((logo) => logo.src)
</script>

<style scoped>
.hero {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  color: #03211c;
  padding-top: 120px;
}

.grid {
  display: grid;
  gap: 28px;
  align-items: end;
  padding: 0 20px 48px;
}

.title {
  max-width: 8.6em;
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: clamp(40px, 6vw, 80px);
  font-weight: 400;
  line-height: 1.05;
  letter-spacing: -0.03em;
}

.aside {
  max-width: 400px;
}

.lede {
  font-size: 15px;
  line-height: 1.45;
}

.trade {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  margin-top: 18px;
  padding: 0 16px;
  border-radius: 12px;
  background: #97fce3;
  color: #03211c;
  font-family: var(--font-display);
  font-size: 13px;
  font-weight: 560;
  letter-spacing: 0.04em;
  line-height: 1;
  text-transform: uppercase;
}

.trade:hover {
  background: #74f6d4;
}

.strip {
  overflow: hidden;
  padding: 28px 0 32px;
  mask-image: linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent);
}

.track {
  display: flex;
  width: max-content;
  animation: ticker 80s linear infinite;
}

.set {
  display: flex;
  align-items: center;
  gap: 72px;
  padding-right: 72px;
}

.set img {
  display: block;
  height: 28px;
  width: auto;
  max-width: 148px;
  object-fit: contain;
  filter: grayscale(1) brightness(0) invert(0.55);
}

@keyframes ticker {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(-50%);
  }
}

@media (max-width: 700px) {
  .hero {
    padding-top: 12px;
  }

  .grid {
    gap: 18px;
    padding: 0 20px 24px;
  }

  .title {
    max-width: none;
    font-size: 44px;
  }

  .aside {
    max-width: 320px;
  }

  .lede {
    font-size: 16px;
    line-height: 1.45;
  }

  .strip {
    padding: 8px 0 20px;
  }

  #hero-image,
  .framer-16lhclm,
  .framer-17dm7gv-container {
    height: 210px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .track {
    animation: none;
  }
}


@media (min-width: 900px) {
  .grid {
    width: 100%;
    grid-template-columns: minmax(0, 1fr) 400px;
    column-gap: 80px;
    justify-content: space-between;
    padding: 0 48px 64px;
  }

  .set img {
    height: 32px;
    max-width: 168px;
  }
}
</style>
