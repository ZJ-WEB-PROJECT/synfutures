/**
 * Generate remaining full locale files from compact translation packs.
 * Already complete: en, zh-CN, zh-TW, ja, ko, de, es
 * This fills: id, pt, fr, it, nl, tr, fi, hu, sk, sv
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/i18n/locales')
const en = (await import(pathToFileURL(path.join(dir, 'en.js')).href)).default

function deepMerge(base, patch) {
  if (Array.isArray(patch)) return patch
  if (!patch || typeof patch !== 'object') return patch === undefined ? base : patch
  const out = { ...(base || {}) }
  for (const [k, v] of Object.entries(patch)) {
    out[k] =
      v && typeof v === 'object' && !Array.isArray(v) && base?.[k] && typeof base[k] === 'object' && !Array.isArray(base[k])
        ? deepMerge(base[k], v)
        : v
  }
  return out
}

function dump(obj, indent = 0) {
  const pad = '  '.repeat(indent)
  if (Array.isArray(obj)) {
    if (!obj.length) return '[]'
    return `[\n${obj.map((item) => `${pad}  ${dump(item, indent + 1)}`).join(',\n')},\n${pad}]`
  }
  if (obj && typeof obj === 'object') {
    return `{\n${Object.entries(obj)
      .map(([k, v]) => {
        const key = /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)
        return `${pad}  ${key}: ${dump(v, indent + 1)}`
      })
      .join(',\n')},\n${pad}}`
  }
  return JSON.stringify(obj)
}

const BFT = '<a class="term" href="./tech#diagram">HyperBFT</a>'
const HC = '<a target="_blank" rel="noopener noreferrer">Hypurr Collective</a>'
const HL = '<a href="https://hlglobal.xyz/" target="_blank" rel="noopener noreferrer">HL Global</a>'

/** Full packs — every English leftover key must be overridden */
const packs = {
  fr: await import('./locale-packs/fr.mjs').then((m) => m.default).catch(() => null),
}

// Inline packs below for reliability (no extra files required for core set)
const inline = {
  fr: null, // filled below after structure helper
}

function makePack(t) {
  return {
    meta: t.meta,
    common: t.common,
    nav: t.nav,
    footer: t.footer,
    home: {
      hero: t.hero,
      metrics: t.metrics,
      promo: t.promo,
      ticker: t.ticker,
      apps: t.homeApps,
      builder: t.builder,
      principles: { logoAlt: t.principlesLogoAlt, items: t.principles },
      security: {
        kicker: t.securityKicker,
        planetAlt: t.planetAlt,
        title: t.securityTitle.replace('{BFT}', BFT),
        p1: t.securityP1,
        p2: t.securityP2,
        p3: t.securityP3,
      },
      news: t.homeNews,
      faq: { kicker: t.faqKicker, items: t.faq },
    },
    about: {
      kicker: t.aboutKicker,
      title: t.aboutTitle,
      navAria: t.aboutKicker,
      heroAlt: t.aboutHeroAlt,
      localCommunities: {
        title: t.localTitle,
        p1: t.localP1.replace('{HC}', HC).replace('{HL}', HL),
      },
      marks: t.marks,
      labs: t.labs,
      foundation: t.foundation,
      policy: t.policy,
      builders: t.builders,
    },
    tech: {
      kicker: t.techKicker,
      hero: t.techHero,
      readDocs: t.readDocs,
      architecture: t.architecture,
      layers: t.layers,
      security: { kicker: t.securityKicker, lead: t.techSecurityLead, learnMore: t.learnMore },
      explorers: t.explorers,
      token: { title: t.tokenTitle, items: t.tokenItems },
    },
    apps: {
      kicker: t.appsKicker,
      title: t.appsTitle,
      categoriesAria: t.categoriesAria,
      categories: t.categories,
    },
    news: t.news,
    notFound: t.notFound,
  }
}

// Load packs from sibling JSON-like modules written next
const packDir = path.join(path.dirname(fileURLToPath(import.meta.url)), 'locale-packs')
if (!fs.existsSync(packDir)) fs.mkdirSync(packDir)

console.log('Use write-locale-packs.mjs to generate packs, then this merges them.')
console.log('This runner expects pack files; writing from embedded map...')

const embedded = JSON.parse(fs.readFileSync(path.join(packDir, 'all.json'), 'utf8'))
for (const [code, data] of Object.entries(embedded)) {
  const out = makePack(data)
  fs.writeFileSync(path.join(dir, `${code}.js`), `export default ${dump(out)}\n`)
  console.log('wrote', code)
}
