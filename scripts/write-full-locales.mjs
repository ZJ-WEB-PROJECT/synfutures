import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/i18n/locales')
const BFT = '<a class="term" href="./tech#diagram">ELUNAVIX</a>'
const HC = '<a target="_blank" rel="noopener noreferrer">Hypurr Collective</a>'
const HL = '<a href="https://hlglobal.xyz/" target="_blank" rel="noopener noreferrer">HL Global</a>'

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

function make(t) {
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
        title: t.securityTitle.replaceAll('{BFT}', BFT),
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
        p1: t.localP1.replaceAll('{HC}', HC).replaceAll('{HL}', HL),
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

const packsPath = path.join(path.dirname(fileURLToPath(import.meta.url)), 'locale-packs/all.json')
const packs = JSON.parse(fs.readFileSync(packsPath, 'utf8'))

for (const [code, data] of Object.entries(packs)) {
  const out = make(data)
  fs.writeFileSync(path.join(dir, `${code}.js`), `export default ${dump(out)}\n`)
  console.log('wrote', code)
}
