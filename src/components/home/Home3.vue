<template>
  <section id="how-it-works" class="how">
    <div class="column">
      <img class="mark" :src="srcFor('KMNiL2IHjZu9oNuqVMiMlPsQ4.gif')" alt="Hyperliquid particle logo" />
      <ol>
        <li v-for="(item, index) in principles" :key="item.n" :ref="(el) => setRow(el, index)"
          :class="{ active: index <= active }">
          <span class="num">{{ item.n }}</span>
          <p>{{ item.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const images = import.meta.glob('../../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })

function srcFor(file) {
  const hit = Object.entries(images).find(([key]) => key.endsWith('/' + file))
  return hit?.[1]
}

const principles = [
  {
    n: '01',
    text: 'Hyperliquid’s vision is to house all of finance on one open, transparent, credibly neutral system.',
  },
  {
    n: '02',
    text: 'The legacy financial system was built around intermediaries that hold custody, gatekeep access, and extract the value users create. Just as the internet revolutionized global communication, Hyperliquid is the infrastructure that will democratize and power global finance.',
  },
  {
    n: '03',
    text: 'Hyperliquid was built with no private investors, no paid market makers, and no insiders. Core pillars of the network are built by teams who rise to the top in fair competition. Protocol revenue flows back to the network through the Assistance Fund.',
  },
  {
    n: '04',
    text: 'The world’s financial network should be owned by those who build and use it.',
  },
]

const active = ref(-1)
const rows = []

function setRow(el, index) {
  if (el) rows[index] = el
}

function updateActive() {
  const line = window.innerHeight * 0.46
  let current = -1
  rows.forEach((el, index) => {
    if (el && el.getBoundingClientRect().top <= line) current = index
  })
  active.value = current
}

onMounted(() => {
  updateActive()
  window.addEventListener('scroll', updateActive, { passive: true })
  window.addEventListener('resize', updateActive)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', updateActive)
  window.removeEventListener('resize', updateActive)
})
</script>

<style scoped>
.how {
  color: #d7e3de;
  background:
    radial-gradient(90% 70% at 50% 8%, rgba(8, 32, 28, 0.45), transparent 68%),
    linear-gradient(180deg, #1b4c40 0%, #2d6a59 46%, #4f8d78 100%);
  padding: 0;
}

.column {
  position: relative;
  width: min(1400px, 100%);
  margin: 0 auto;
  padding: 48px 0 60px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-bottom: 0;
}

.column::before,
.column::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  width: 1px;
  background: rgba(232, 244, 239, 0.22);
}

.column::before {
  left: 150px;
}

.column::after {
  right: 150px;
}

.mark {
  display: block;
  width: 210px;
  height: 160px;
  object-fit: contain;
  mix-blend-mode: screen;
  margin: 40px 0 40px 170px;
}

ol {
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin: 0 150px;
  padding: 0;
  list-style: none;
}

li {
  position: relative;
  padding-left: 40px;
}

.num {
  position: absolute;
  top: 8px;
  left: -78px;
  display: grid;
  place-items: center;
  width: 32px;
  height: 22px;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.12);
  color: rgba(255, 255, 255, 0.5);
  font-size: 12px;
  font-weight: 560;
  letter-spacing: -0.01em;
  line-height: 1;
}

li.active .num {
  background: #97fce3;
  color: #03211c;
}

p {
  padding-right: 50px;
  color: rgba(255, 255, 255, 0.34);
  font-family: "Iowan Old Style", "Palatino Linotype", Palatino, Georgia, serif;
  font-size: 32px;
  font-style: normal;
  font-weight: 300;
  line-height: 1.15;
  letter-spacing: -0.03em;
  text-align: start;
  transition: color 0.35s ease;
}

li.active p {
  color: #fff;
}

@media (max-width: 700px) {
  .how {
    padding: 0;
  }

  .column {
    padding: 28px 0 36px;
    border-right: 0;
    border-left: 0;
  }

  .column::before,
  .column::after {
    display: none;
  }

  .mark {
    width: 148px;
    height: 112px;
    margin: 8px 0 28px 20px;
  }

  ol {
    gap: 36px;
    margin: 0 20px;
  }

  li {
    display: grid;
    grid-template-columns: 36px minmax(0, 1fr);
    gap: 14px;
    padding-left: 0;
  }

  .num {
    position: static;
    margin-top: 6px;
  }

  p {
    max-width: none;
    padding-right: 0;
    font-size: 26px;
  }
}

@media (prefers-reduced-motion: reduce) {
  p {
    transition: none;
  }
}
</style>
