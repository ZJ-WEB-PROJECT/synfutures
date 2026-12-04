/**
 * Generates remaining site locale files (id, ko, pt, es, de, fr, fi, hu, sk, sv, it, tr, nl)
 * from en.js + chrome/category patches. Body copy falls back to English where not patched.
 * Run: node scripts/gen-site-locales.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const localesDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/i18n/locales')
const enMod = await import(pathToFileURL(path.join(localesDir, 'en.js')).href)
const en = enMod.default

function deepMerge(base, patch) {
  if (Array.isArray(patch)) return patch
  if (!patch || typeof patch !== 'object') return patch === undefined ? base : patch
  const out = Array.isArray(base) ? [...base] : { ...(base || {}) }
  for (const [k, v] of Object.entries(patch)) {
    if (v && typeof v === 'object' && !Array.isArray(v) && base?.[k] && typeof base[k] === 'object' && !Array.isArray(base[k])) {
      out[k] = deepMerge(base[k], v)
    } else {
      out[k] = v
    }
  }
  return out
}

function dump(obj, indent = 0) {
  const pad = '  '.repeat(indent)
  if (Array.isArray(obj)) {
    if (!obj.length) return '[]'
    const items = obj.map((item) => `${pad}  ${dump(item, indent + 1)}`)
    return `[\n${items.join(',\n')},\n${pad}]`
  }
  if (obj && typeof obj === 'object') {
    const entries = Object.entries(obj)
    return `{\n${entries.map(([k, v]) => {
      const key = /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)
      return `${pad}  ${key}: ${dump(v, indent + 1)}`
    }).join(',\n')},\n${pad}}`
  }
  return JSON.stringify(obj)
}

function writeLocale(code, data) {
  fs.writeFileSync(path.join(localesDir, `${code}.js`), `export default ${dump(data)}\n`)
  console.log('wrote', code)
}

const categorySets = {
  id: { All: 'Semua', Exchanges: 'Bursa', 'Mobile apps': 'Aplikasi seluler', 'Borrow and Lend': 'Pinjam dan Pinjamkan', Earn: 'Hasil', NFTs: 'NFT', Bridges: 'Bridge', 'Builder tools': 'Alat builder' },
  ko: { All: '전체', Exchanges: '거래소', 'Mobile apps': '모바일 앱', 'Borrow and Lend': '대출', Earn: '수익', NFTs: 'NFT', Bridges: '브릿지', 'Builder tools': '빌더 도구' },
  pt: { All: 'Todos', Exchanges: 'Exchanges', 'Mobile apps': 'Apps móveis', 'Borrow and Lend': 'Empréstimo', Earn: 'Rendimento', NFTs: 'NFTs', Bridges: 'Bridges', 'Builder tools': 'Ferramentas' },
  es: { All: 'Todos', Exchanges: 'Exchanges', 'Mobile apps': 'Apps móviles', 'Borrow and Lend': 'Préstamos', Earn: 'Rendimiento', NFTs: 'NFTs', Bridges: 'Bridges', 'Builder tools': 'Herramientas' },
  de: { All: 'Alle', Exchanges: 'Börsen', 'Mobile apps': 'Mobile Apps', 'Borrow and Lend': 'Kredit', Earn: 'Ertrag', NFTs: 'NFTs', Bridges: 'Bridges', 'Builder tools': 'Builder-Tools' },
  fr: { All: 'Tous', Exchanges: 'Exchanges', 'Mobile apps': 'Apps mobiles', 'Borrow and Lend': 'Emprunt', Earn: 'Rendement', NFTs: 'NFTs', Bridges: 'Bridges', 'Builder tools': 'Outils builder' },
  fi: { All: 'Kaikki', Exchanges: 'Pörssit', 'Mobile apps': 'Mobiilisovellukset', 'Borrow and Lend': 'Lainaus', Earn: 'Tuotto', NFTs: 'NFT:t', Bridges: 'Bridges', 'Builder tools': 'Builder-työkalut' },
  hu: { All: 'Összes', Exchanges: 'Tőzsdék', 'Mobile apps': 'Mobil appok', 'Borrow and Lend': 'Kölcsönzés', Earn: 'Hozam', NFTs: 'NFT-k', Bridges: 'Bridges', 'Builder tools': 'Builder eszközök' },
  sk: { All: 'Všetko', Exchanges: 'Burzy', 'Mobile apps': 'Mobilné appky', 'Borrow and Lend': 'Požičiavanie', Earn: 'Výnos', NFTs: 'NFT', Bridges: 'Bridges', 'Builder tools': 'Builder nástroje' },
  sv: { All: 'Alla', Exchanges: 'Börser', 'Mobile apps': 'Mobilappar', 'Borrow and Lend': 'Låna', Earn: 'Avkastning', NFTs: 'NFT:er', Bridges: 'Bridges', 'Builder tools': 'Builder-verktyg' },
  it: { All: 'Tutti', Exchanges: 'Exchange', 'Mobile apps': 'App mobili', 'Borrow and Lend': 'Prestiti', Earn: 'Rendimento', NFTs: 'NFT', Bridges: 'Bridge', 'Builder tools': 'Strumenti builder' },
  tr: { All: 'Tümü', Exchanges: 'Borsalar', 'Mobile apps': 'Mobil uygulamalar', 'Borrow and Lend': 'Borçlanma', Earn: 'Getiri', NFTs: 'NFT', Bridges: 'Köprüler', 'Builder tools': 'Builder araçları' },
  nl: { All: 'Alles', Exchanges: 'Beurzen', 'Mobile apps': 'Mobiele apps', 'Borrow and Lend': 'Lenen', Earn: 'Rendement', NFTs: 'NFT’s', Bridges: 'Bridges', 'Builder tools': 'Builder-tools' },
}

const langs = {
  id: {
    meta: { homeTitle: 'Hyperliquid – Infrastruktur untuk Menampung Semua Keuangan', aboutTitle: 'Tentang | Hyperliquid', techTitle: 'Teknologi | Hyperliquid', appsTitle: 'Aplikasi | Hyperliquid', newsTitle: 'Berita | Hyperliquid', docsTitle: 'Dokumentasi | Hyperliquid', notFoundTitle: 'Halaman Tidak Ditemukan | Hyperliquid' },
    common: { customerService: 'Layanan pelanggan', back: 'Kembali', tradeNow: 'Trading sekarang' },
    nav: { home: 'Beranda', tech: 'Teknologi', about: 'Tentang', apps: 'Aplikasi', news: 'Berita', build: 'Build', trade: 'Trade', language: 'Pilih bahasa', toggleMenu: 'Buka/tutup menu' },
    footer: { learn: 'Pelajari' },
    home: {
      hero: { title: 'Infrastruktur untuk Menampung Semua Keuangan', lede: 'Pasar kripto, komoditas, indeks, dan FX. Tersedia 24/7 onchain, tanpa perantara.', partners: 'Mitra' },
      metrics: { volume24h: 'Volume 24 jam', openInterest: 'Open interest', users: 'PENGGUNA', tps: 'TPS / TPS MAKS' },
      promo: { eyebrow: 'TETAP KENDALIKAN KEUANGAN ANDA SENDIRI', title: 'BTC, S&P 500, minyak, FX, dan aset lain - tersedia <br>24/7.' },
      ticker: { aria: 'Pasar perpetual teratas berdasarkan volume 24 jam', tradeAt: 'Trade {name} di ${price}' },
      apps: { label: 'APLIKASI LAIN', allApps: 'Semua aplikasi', viewAll: 'Lihat semua aplikasi' },
      builder: { eyebrow: 'Builder codes', title: 'Integrasikan Hyperliquid', body: 'Builder codes memungkinkan pembangun mengakses likuiditas Hyperliquid dan memungut biaya per order tanpa membangun backend. Mirip AWS untuk infrastruktur cloud: builder memiliki penggunanya, sementara Hyperliquid menyediakan likuiditas dan eksekusi.', cta: 'Mulai membangun', particlesAlt: 'Partikel builder codes' },
      principles: { logoAlt: 'Logo partikel Hyperliquid' },
      security: { kicker: 'Keamanan', planetAlt: 'Partikel planet Hyperliquid' },
      news: { kicker: 'Berita', readAll: 'Baca semua' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'Tentang', title: 'Komunitas global di balik Hyperliquid.', navAria: 'Tentang', localCommunities: { title: 'Komunitas lokal' }, marks: { community: 'Komunitas', builders: 'Builder' }, labs: { newsLabel: 'Berita terbaru' }, builders: { titleLine1: 'Builder dan', titleLine2: 'komunitas open-source', ossLabel: 'Kontribusi open-source' } },
    tech: { kicker: 'Teknologi', readDocs: 'Baca dokumentasi', architecture: 'Arsitektur', security: { kicker: 'Keamanan', learnMore: 'Pelajari lebih lanjut' }, explorers: 'Explorer' },
    apps: { kicker: 'Aplikasi', categoriesAria: 'Kategori', categories: categorySets.id },
    news: { kicker: 'Berita', title: 'Kabar dari jaringan.', press: 'Liputan terkini', articles: 'Artikel', loadMore: 'Muat lebih banyak', back: 'Berita', onThisPage: 'Di halaman ini', noHeadings: 'Tidak ada heading di halaman', notFound: 'Artikel tidak ditemukan' },
    notFound: { title: 'Halaman tidak ditemukan', body: 'Halaman yang Anda cari tidak ada atau telah dipindahkan.', backHome: 'Kembali ke beranda' },
  },
  ko: {
    meta: { homeTitle: 'Hyperliquid – 모든 금융을 담는 인프라', aboutTitle: '소개 | Hyperliquid', techTitle: '기술 | Hyperliquid', appsTitle: '앱 | Hyperliquid', newsTitle: '뉴스 | Hyperliquid', docsTitle: '문서 | Hyperliquid', notFoundTitle: '페이지를 찾을 수 없음 | Hyperliquid' },
    common: { customerService: '고객 서비스', back: '뒤로', tradeNow: '지금 거래' },
    nav: { home: '홈', tech: '기술', about: '소개', apps: '앱', news: '뉴스', build: '빌드', trade: '거래', language: '언어 선택', toggleMenu: '메뉴 열기/닫기' },
    footer: { learn: '알아보기' },
    home: {
      hero: { title: '모든 금융을 담는 인프라', lede: '암호화폐, 원자재, 지수, FX 시장. 중개자 없이 온체인에서 24/7 이용 가능.', partners: '파트너' },
      metrics: { volume24h: '24시간 거래량', openInterest: '미결제약정', users: '사용자', tps: 'TPS / 최대 TPS' },
      promo: { eyebrow: '내 금융을 내가 통제하세요', title: 'BTC, S&P 500, 원유, FX 및 기타 자산 - <br>24/7 이용 가능.' },
      ticker: { aria: '24시간 거래량 기준 상위 퍼페추얼 시장', tradeAt: '{name}을(를) ${price}에 거래' },
      apps: { label: '기타 앱', allApps: '모든 앱', viewAll: '모든 앱 보기' },
      builder: { eyebrow: 'Builder codes', title: 'Hyperliquid 연동', body: 'Builder codes를 사용하면 백엔드를 직접 개발하지 않고도 Hyperliquid 유동성에 접속하고 주문당 수수료를 받을 수 있습니다. 클라우드의 AWS처럼 빌더가 사용자를 소유하고 Hyperliquid가 유동성과 체결을 제공합니다.', cta: '구축 시작', particlesAlt: 'Builder codes 파티클' },
      principles: { logoAlt: 'Hyperliquid 파티클 로고' },
      security: { kicker: '보안', planetAlt: 'Hyperliquid 행성 파티클' },
      news: { kicker: '뉴스', readAll: '전체 보기' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: '소개', title: 'Hyperliquid를 支える 글로벌 커뮤니티.', navAria: '소개', localCommunities: { title: '로컬 커뮤니티' }, marks: { community: '커뮤니티', builders: '빌더' }, labs: { newsLabel: '최신 뉴스' }, builders: { titleLine1: '빌더와', titleLine2: '오픈소스 커뮤니티', ossLabel: '오픈소스 기여' } },
    tech: { kicker: '기술', readDocs: '문서 읽기', architecture: '아키텍처', security: { kicker: '보안', learnMore: '더 알아보기' }, explorers: '익스플로러' },
    apps: { kicker: '앱', categoriesAria: '카테고리', categories: categorySets.ko },
    news: { kicker: '뉴스', title: '네트워크에서 온 소식.', press: '최근 보도', articles: '아티클', loadMore: '더 보기', back: '뉴스', onThisPage: '이 페이지에서', noHeadings: '페이지에 제목 없음', notFound: '기사를 찾을 수 없음' },
    notFound: { title: '페이지를 찾을 수 없음', body: '찾으시는 페이지가 없거나 이동되었습니다.', backHome: '홈으로' },
  },
  pt: {
    meta: { homeTitle: 'Hyperliquid – Infraestrutura para Abranger Todas as Finanças', aboutTitle: 'Sobre | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Apps | Hyperliquid', newsTitle: 'Notícias | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Página não encontrada | Hyperliquid' },
    common: { customerService: 'Atendimento', back: 'Voltar', tradeNow: 'Negociar agora' },
    nav: { home: 'Início', tech: 'Tech', about: 'Sobre', apps: 'Apps', news: 'Notícias', build: 'Build', trade: 'Trade', language: 'Selecionar idioma', toggleMenu: 'Abrir/fechar menu' },
    footer: { learn: 'Saiba mais' },
    home: {
      hero: { title: 'Infraestrutura para Abranger Todas as Finanças', lede: 'Mercados de cripto, commodities, índices e FX. Disponíveis 24/7 onchain, sem intermediários.', partners: 'Parceiros' },
      metrics: { volume24h: 'Volume 24h', openInterest: 'Open interest', users: 'USUÁRIOS', tps: 'TPS / TPS MÁX' },
      promo: { eyebrow: 'MANTENHA O CONTROLE DAS SUAS FINANÇAS', title: 'BTC, S&P 500, petróleo, FX e outros ativos - disponíveis <br>24/7.' },
      ticker: { aria: 'Principais mercados perpetual por volume em 24h', tradeAt: 'Negocie {name} a ${price}' },
      apps: { label: 'OUTROS APPS', allApps: 'Todos os apps', viewAll: 'Ver todos os apps' },
      builder: { eyebrow: 'Builder codes', title: 'Integre a Hyperliquid', cta: 'Começar a construir', particlesAlt: 'Partículas builder codes' },
      principles: { logoAlt: 'Logo de partículas Hyperliquid' },
      security: { kicker: 'Segurança', planetAlt: 'Partículas do planeta Hyperliquid' },
      news: { kicker: 'Notícias', readAll: 'Ler tudo' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'Sobre', title: 'A comunidade global por trás da Hyperliquid.', navAria: 'Sobre', localCommunities: { title: 'Comunidades locais' }, marks: { community: 'Comunidade', builders: 'Builders' }, labs: { newsLabel: 'Últimas notícias' }, builders: { titleLine1: 'Builders e', titleLine2: 'comunidade open-source', ossLabel: 'Contribuições open-source' } },
    tech: { kicker: 'Tech', readDocs: 'Ler a documentação', architecture: 'Arquitetura', security: { kicker: 'Segurança', learnMore: 'Saiba mais' }, explorers: 'Explorers' },
    apps: { kicker: 'Apps', categoriesAria: 'Categorias', categories: categorySets.pt },
    news: { kicker: 'Notícias', title: 'Despachos da rede.', press: 'Imprensa recente', articles: 'Artigos', loadMore: 'Carregar mais', back: 'Notícias', onThisPage: 'Nesta página', noHeadings: 'Nenhum título nesta página', notFound: 'Artigo não encontrado' },
    notFound: { title: 'Página não encontrada', body: 'A página que você procura não existe ou foi movida.', backHome: 'Voltar ao início' },
  },
  es: {
    meta: { homeTitle: 'Hyperliquid – Infraestructura para Albergar Todas las Finanzas', aboutTitle: 'Acerca de | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Apps | Hyperliquid', newsTitle: 'Noticias | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Página no encontrada | Hyperliquid' },
    common: { customerService: 'Atención al cliente', back: 'Volver', tradeNow: 'Operar ahora' },
    nav: { home: 'Inicio', tech: 'Tech', about: 'Acerca de', apps: 'Apps', news: 'Noticias', build: 'Build', trade: 'Trade', language: 'Seleccionar idioma', toggleMenu: 'Abrir/cerrar menú' },
    footer: { learn: 'Aprender' },
    home: {
      hero: { title: 'Infraestructura para Albergar Todas las Finanzas', lede: 'Mercados de cripto, commodities, índices y FX. Disponibles 24/7 onchain, sin intermediarios.', partners: 'Partners' },
      metrics: { volume24h: 'Volumen 24h', openInterest: 'Open interest', users: 'USUARIOS', tps: 'TPS / TPS MÁX' },
      promo: { eyebrow: 'MANTÉN EL CONTROL DE TUS FINANZAS', title: 'BTC, S&P 500, petróleo, FX y otros activos - disponibles <br>24/7.' },
      ticker: { aria: 'Principales mercados perpetual por volumen en 24h', tradeAt: 'Opera {name} a ${price}' },
      apps: { label: 'OTRAS APPS', allApps: 'Todas las apps', viewAll: 'Ver todas las apps' },
      builder: { eyebrow: 'Builder codes', title: 'Integra Hyperliquid', cta: 'Empezar a construir', particlesAlt: 'Partículas builder codes' },
      principles: { logoAlt: 'Logo de partículas Hyperliquid' },
      security: { kicker: 'Seguridad', planetAlt: 'Partículas del planeta Hyperliquid' },
      news: { kicker: 'Noticias', readAll: 'Ver todo' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'Acerca de', title: 'La comunidad global detrás de Hyperliquid.', navAria: 'Acerca de', localCommunities: { title: 'Comunidades locales' }, marks: { community: 'Comunidad', builders: 'Builders' }, labs: { newsLabel: 'Últimas noticias' }, builders: { titleLine1: 'Builders y', titleLine2: 'comunidad open-source', ossLabel: 'Contribuciones open-source' } },
    tech: { kicker: 'Tech', readDocs: 'Leer la documentación', architecture: 'Arquitectura', security: { kicker: 'Seguridad', learnMore: 'Saber más' }, explorers: 'Explorers' },
    apps: { kicker: 'Apps', categoriesAria: 'Categorías', categories: categorySets.es },
    news: { kicker: 'Noticias', title: 'Despachos de la red.', press: 'Prensa reciente', articles: 'Artículos', loadMore: 'Cargar más', back: 'Noticias', onThisPage: 'En esta página', noHeadings: 'No hay encabezados en la página', notFound: 'Artículo no encontrado' },
    notFound: { title: 'Página no encontrada', body: 'La página que buscas no existe o se ha movido.', backHome: 'Volver al inicio' },
  },
  de: {
    meta: { homeTitle: 'Hyperliquid – Infrastruktur für die gesamte Finanzwelt', aboutTitle: 'Über uns | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Apps | Hyperliquid', newsTitle: 'News | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Seite nicht gefunden | Hyperliquid' },
    common: { customerService: 'Kundenservice', back: 'Zurück', tradeNow: 'Jetzt handeln' },
    nav: { home: 'Start', tech: 'Tech', about: 'Über uns', apps: 'Apps', news: 'News', build: 'Build', trade: 'Trade', language: 'Sprache wählen', toggleMenu: 'Menü öffnen/schließen' },
    footer: { learn: 'Mehr erfahren' },
    home: {
      hero: { title: 'Infrastruktur für die gesamte Finanzwelt', lede: 'Krypto-, Rohstoff-, Index- und FX-Märkte. 24/7 onchain verfügbar, ohne Intermediäre.', partners: 'Partner' },
      metrics: { volume24h: '24H-Volumen', openInterest: 'Open Interest', users: 'NUTZER', tps: 'TPS / MAX TPS' },
      promo: { eyebrow: 'BEHALTEN SIE DIE KONTROLLE ÜBER IHRE FINANZEN', title: 'BTC, S&P 500, Öl, FX und andere Assets - verfügbar <br>24/7.' },
      ticker: { aria: 'Top-Perpetual-Märkte nach 24-Stunden-Volumen', tradeAt: '{name} zu ${price} handeln' },
      apps: { label: 'WEITERE APPS', allApps: 'Alle Apps', viewAll: 'Alle Apps ansehen' },
      builder: { eyebrow: 'Builder codes', title: 'Hyperliquid integrieren', cta: 'Jetzt bauen', particlesAlt: 'Builder-codes-Partikel' },
      principles: { logoAlt: 'Hyperliquid-Partikel-Logo' },
      security: { kicker: 'Sicherheit', planetAlt: 'Hyperliquid-Planetenpartikel' },
      news: { kicker: 'News', readAll: 'Alle lesen' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'Über uns', title: 'Die globale Community hinter Hyperliquid.', navAria: 'Über uns', localCommunities: { title: 'Lokale Communities' }, marks: { community: 'Community', builders: 'Builder' }, labs: { newsLabel: 'Neueste News' }, builders: { titleLine1: 'Builder und', titleLine2: 'Open-Source-Community', ossLabel: 'Open-Source-Beiträge' } },
    tech: { kicker: 'Tech', readDocs: 'Dokumentation lesen', architecture: 'Architektur', security: { kicker: 'Sicherheit', learnMore: 'Mehr erfahren' }, explorers: 'Explorer' },
    apps: { kicker: 'Apps', categoriesAria: 'Kategorien', categories: categorySets.de },
    news: { kicker: 'News', title: 'Depeschen aus dem Netzwerk.', press: 'Aktuelle Presse', articles: 'Artikel', loadMore: 'Mehr laden', back: 'News', onThisPage: 'Auf dieser Seite', noHeadings: 'Keine Überschriften auf der Seite', notFound: 'Artikel nicht gefunden' },
    notFound: { title: 'Seite nicht gefunden', body: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', backHome: 'Zur Startseite' },
  },
  fr: {
    meta: { homeTitle: 'Hyperliquid – Infrastructure pour abriter toute la finance', aboutTitle: 'À propos | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Apps | Hyperliquid', newsTitle: 'Actualités | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Page introuvable | Hyperliquid' },
    common: { customerService: 'Service client', back: 'Retour', tradeNow: 'Trader maintenant' },
    nav: { home: 'Accueil', tech: 'Tech', about: 'À propos', apps: 'Apps', news: 'Actualités', build: 'Build', trade: 'Trade', language: 'Choisir la langue', toggleMenu: 'Ouvrir/fermer le menu' },
    footer: { learn: 'En savoir plus' },
    home: {
      hero: { title: 'Infrastructure pour abriter toute la finance', lede: 'Marchés crypto, matières premières, indices et FX. Disponibles 24/7 onchain, sans intermédiaires.', partners: 'Partenaires' },
      metrics: { volume24h: 'Volume 24h', openInterest: 'Open interest', users: 'UTILISATEURS', tps: 'TPS / TPS MAX' },
      promo: { eyebrow: 'GARDEZ LE CONTRÔLE DE VOS FINANCES', title: 'BTC, S&P 500, pétrole, FX et autres actifs - disponibles <br>24/7.' },
      ticker: { aria: 'Principaux marchés perpetual par volume sur 24h', tradeAt: 'Trader {name} à ${price}' },
      apps: { label: 'AUTRES APPS', allApps: 'Toutes les apps', viewAll: 'Voir toutes les apps' },
      builder: { eyebrow: 'Builder codes', title: 'Intégrer Hyperliquid', cta: 'Commencer à construire', particlesAlt: 'Particules builder codes' },
      principles: { logoAlt: 'Logo particules Hyperliquid' },
      security: { kicker: 'Sécurité', planetAlt: 'Particules planète Hyperliquid' },
      news: { kicker: 'Actualités', readAll: 'Tout lire' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'À propos', title: 'La communauté mondiale derrière Hyperliquid.', navAria: 'À propos', localCommunities: { title: 'Communautés locales' }, marks: { community: 'Communauté', builders: 'Builders' }, labs: { newsLabel: 'Dernières actualités' }, builders: { titleLine1: 'Builders et', titleLine2: 'communauté open source', ossLabel: 'Contributions open source' } },
    tech: { kicker: 'Tech', readDocs: 'Lire la documentation', architecture: 'Architecture', security: { kicker: 'Sécurité', learnMore: 'En savoir plus' }, explorers: 'Explorers' },
    apps: { kicker: 'Apps', categoriesAria: 'Catégories', categories: categorySets.fr },
    news: { kicker: 'Actualités', title: 'Dépêches du réseau.', press: 'Presse récente', articles: 'Articles', loadMore: 'Charger plus', back: 'Actualités', onThisPage: 'Sur cette page', noHeadings: 'Aucun titre sur la page', notFound: 'Article introuvable' },
    notFound: { title: 'Page introuvable', body: 'La page que vous cherchez n’existe pas ou a été déplacée.', backHome: 'Retour à l’accueil' },
  },
  fi: {
    meta: { homeTitle: 'Hyperliquid – Infrastruktuuri koko rahoitukselle', aboutTitle: 'Tietoa | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Sovellukset | Hyperliquid', newsTitle: 'Uutiset | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Sivua ei löytynyt | Hyperliquid' },
    common: { customerService: 'Asiakaspalvelu', back: 'Takaisin', tradeNow: 'Kauppaa nyt' },
    nav: { home: 'Koti', tech: 'Tech', about: 'Tietoa', apps: 'Sovellukset', news: 'Uutiset', build: 'Build', trade: 'Trade', language: 'Valitse kieli', toggleMenu: 'Avaa/sulje valikko' },
    footer: { learn: 'Opi' },
    home: {
      hero: { title: 'Infrastruktuuri koko rahoitukselle', lede: 'Krypto-, hyödyke-, indeksi- ja FX-markkinat. Saatavilla 24/7 onchain, ilman välikäsiä.', partners: 'Kumppanit' },
      metrics: { volume24h: '24h volyymi', openInterest: 'Open interest', users: 'KÄYTTÄJÄT', tps: 'TPS / MAX TPS' },
      promo: { eyebrow: 'PIDÄ OMAT RAHOITUKSESI HALLINNASSA', title: 'BTC, S&P 500, öljy, FX ja muut varat - saatavilla <br>24/7.' },
      ticker: { aria: 'Perpetual-markkinat 24h volyymin mukaan', tradeAt: 'Kauppaa {name} hintaan ${price}' },
      apps: { label: 'MUUT SOVELLUKSET', allApps: 'Kaikki sovellukset', viewAll: 'Näytä kaikki sovellukset' },
      builder: { eyebrow: 'Builder codes', title: 'Integroi Hyperliquid', cta: 'Aloita rakentaminen', particlesAlt: 'Builder codes -partikkelit' },
      principles: { logoAlt: 'Hyperliquid-partikkelilogo' },
      security: { kicker: 'Turvallisuus', planetAlt: 'Hyperliquid-planeettapartikkelit' },
      news: { kicker: 'Uutiset', readAll: 'Lue kaikki' },
      faq: { kicker: 'UKK' },
    },
    about: { kicker: 'Tietoa', title: 'Globaali yhteisö Hyperliquidin takana.', navAria: 'Tietoa', localCommunities: { title: 'Paikalliset yhteisöt' }, marks: { community: 'Yhteisö', builders: 'Builders' }, labs: { newsLabel: 'Uusimmat uutiset' }, builders: { titleLine1: 'Builders ja', titleLine2: 'avoin lähdekoodi -yhteisö', ossLabel: 'Avoimen lähdekoodin panokset' } },
    tech: { kicker: 'Tech', readDocs: 'Lue dokumentaatio', architecture: 'Arkkitehtuuri', security: { kicker: 'Turvallisuus', learnMore: 'Lue lisää' }, explorers: 'Explorers' },
    apps: { kicker: 'Sovellukset', categoriesAria: 'Kategoriat', categories: categorySets.fi },
    news: { kicker: 'Uutiset', title: 'Viestejä verkosta.', press: 'Viimeisin lehdistö', articles: 'Artikkelit', loadMore: 'Lataa lisää', back: 'Uutiset', onThisPage: 'Tällä sivulla', noHeadings: 'Ei otsikoita sivulla', notFound: 'Artikkelia ei löytynyt' },
    notFound: { title: 'Sivua ei löytynyt', body: 'Etsimääsi sivua ei ole tai se on siirretty.', backHome: 'Takaisin etusivulle' },
  },
  hu: {
    meta: { homeTitle: 'Hyperliquid – Infrastruktúra az összes pénzügyhez', aboutTitle: 'Rólunk | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Appok | Hyperliquid', newsTitle: 'Hírek | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Az oldal nem található | Hyperliquid' },
    common: { customerService: 'Ügyfélszolgálat', back: 'Vissza', tradeNow: 'Kereskedés most' },
    nav: { home: 'Kezdőlap', tech: 'Tech', about: 'Rólunk', apps: 'Appok', news: 'Hírek', build: 'Build', trade: 'Trade', language: 'Nyelv választása', toggleMenu: 'Menü megnyitása/bezárása' },
    footer: { learn: 'Tudnivalók' },
    home: {
      hero: { title: 'Infrastruktúra az összes pénzügyhez', lede: 'Kripto-, árucikk-, index- és FX-piacok. 24/7 elérhető onchain, közvetítők nélkül.', partners: 'Partnerek' },
      metrics: { volume24h: '24 órás forgalom', openInterest: 'Open interest', users: 'FELHASZNÁLÓK', tps: 'TPS / MAX TPS' },
      promo: { eyebrow: 'TARTSD KEZEDBEN A SAJÁT PÉNZÜGYEIDET', title: 'BTC, S&P 500, olaj, FX és más eszközök - elérhető <br>24/7.' },
      ticker: { aria: 'Top perpetual piacok 24 órás forgalom szerint', tradeAt: 'Kereskedj {name} áron ${price}' },
      apps: { label: 'EGYÉB APPOK', allApps: 'Összes app', viewAll: 'Összes app megtekintése' },
      builder: { eyebrow: 'Builder codes', title: 'Hyperliquid integrálása', cta: 'Kezdj építeni', particlesAlt: 'Builder codes részecskék' },
      principles: { logoAlt: 'Hyperliquid részecske logó' },
      security: { kicker: 'Biztonság', planetAlt: 'Hyperliquid bolygó részecskék' },
      news: { kicker: 'Hírek', readAll: 'Összes' },
      faq: { kicker: 'GYIK' },
    },
    about: { kicker: 'Rólunk', title: 'A Hyperliquid mögötti globális közösség.', navAria: 'Rólunk', localCommunities: { title: 'Helyi közösségek' }, marks: { community: 'Közösség', builders: 'Builderek' }, labs: { newsLabel: 'Friss hírek' }, builders: { titleLine1: 'Builderek és', titleLine2: 'nyílt forráskódú közösség', ossLabel: 'Nyílt forráskódú hozzájárulások' } },
    tech: { kicker: 'Tech', readDocs: 'Dokumentáció', architecture: 'Architektúra', security: { kicker: 'Biztonság', learnMore: 'Tudjon meg többet' }, explorers: 'Explorerek' },
    apps: { kicker: 'Appok', categoriesAria: 'Kategóriák', categories: categorySets.hu },
    news: { kicker: 'Hírek', title: 'Jelentések a hálózatról.', press: 'Friss sajtó', articles: 'Cikkek', loadMore: 'Több betöltése', back: 'Hírek', onThisPage: 'Ezen az oldalon', noHeadings: 'Nincs cím az oldalon', notFound: 'Cikk nem található' },
    notFound: { title: 'Az oldal nem található', body: 'A keresett oldal nem létezik vagy áthelyezték.', backHome: 'Vissza a kezdőlapra' },
  },
  sk: {
    meta: { homeTitle: 'Hyperliquid – Infraštruktúra pre všetky financie', aboutTitle: 'O nás | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Aplikácie | Hyperliquid', newsTitle: 'Správy | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Stránka sa nenašla | Hyperliquid' },
    common: { customerService: 'Zákaznícky servis', back: 'Späť', tradeNow: 'Obchodovať teraz' },
    nav: { home: 'Domov', tech: 'Tech', about: 'O nás', apps: 'Aplikácie', news: 'Správy', build: 'Build', trade: 'Trade', language: 'Vybrať jazyk', toggleMenu: 'Otvoriť/zatvoriť menu' },
    footer: { learn: 'Zistiť viac' },
    home: {
      hero: { title: 'Infraštruktúra pre všetky financie', lede: 'Trhy s kryptom, komoditami, indexmi a FX. Dostupné 24/7 onchain, bez sprostredkovateľov.', partners: 'Partneri' },
      metrics: { volume24h: '24h objem', openInterest: 'Open interest', users: 'POUŽÍVATELIA', tps: 'TPS / MAX TPS' },
      promo: { eyebrow: 'MAJTE SVOJE FINANCIE POD KONTROLOU', title: 'BTC, S&P 500, ropa, FX a ďalšie aktíva - dostupné <br>24/7.' },
      ticker: { aria: 'Top perpetual trhy podľa 24h objemu', tradeAt: 'Obchodujte {name} za ${price}' },
      apps: { label: 'ĎALŠIE APLIKÁCIE', allApps: 'Všetky aplikácie', viewAll: 'Zobraziť všetky aplikácie' },
      builder: { eyebrow: 'Builder codes', title: 'Integrujte Hyperliquid', cta: 'Začať stavať', particlesAlt: 'Builder codes častice' },
      principles: { logoAlt: 'Hyperliquid particle logo' },
      security: { kicker: 'Bezpečnosť', planetAlt: 'Hyperliquid planet particles' },
      news: { kicker: 'Správy', readAll: 'Čítať všetko' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'O nás', title: 'Globálna komunita za Hyperliquid.', navAria: 'O nás', localCommunities: { title: 'Lokálne komunity' }, marks: { community: 'Komunita', builders: 'Builderi' }, labs: { newsLabel: 'Najnovšie správy' }, builders: { titleLine1: 'Builderi a', titleLine2: 'open-source komunita', ossLabel: 'Open-source príspevky' } },
    tech: { kicker: 'Tech', readDocs: 'Čítať dokumentáciu', architecture: 'Architektúra', security: { kicker: 'Bezpečnosť', learnMore: 'Zistiť viac' }, explorers: 'Explorery' },
    apps: { kicker: 'Aplikácie', categoriesAria: 'Kategórie', categories: categorySets.sk },
    news: { kicker: 'Správy', title: 'Správy zo siete.', press: 'Nedávna tlač', articles: 'Články', loadMore: 'Načítať viac', back: 'Správy', onThisPage: 'Na tejto stránke', noHeadings: 'Na stránke nie sú nadpisy', notFound: 'Článok sa nenašiel' },
    notFound: { title: 'Stránka sa nenašla', body: 'Stránka, ktorú hľadáte, neexistuje alebo bola presunutá.', backHome: 'Späť na domov' },
  },
  sv: {
    meta: { homeTitle: 'Hyperliquid – Infrastruktur för all finans', aboutTitle: 'Om | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Appar | Hyperliquid', newsTitle: 'Nyheter | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Sidan hittades inte | Hyperliquid' },
    common: { customerService: 'Kundtjänst', back: 'Tillbaka', tradeNow: 'Handla nu' },
    nav: { home: 'Hem', tech: 'Tech', about: 'Om', apps: 'Appar', news: 'Nyheter', build: 'Build', trade: 'Trade', language: 'Välj språk', toggleMenu: 'Öppna/stäng meny' },
    footer: { learn: 'Lär dig mer' },
    home: {
      hero: { title: 'Infrastruktur för all finans', lede: 'Krypto-, råvaru-, index- och FX-marknader. Tillgängliga 24/7 onchain, utan mellanhänder.', partners: 'Partners' },
      metrics: { volume24h: '24h volym', openInterest: 'Open interest', users: 'ANVÄNDARE', tps: 'TPS / MAX TPS' },
      promo: { eyebrow: 'BEHÅLL KONTROLLEN ÖVER DINA EGNA FINANSER', title: 'BTC, S&P 500, olja, FX och andra tillgångar - tillgängliga <br>24/7.' },
      ticker: { aria: 'Topp perpetual-marknader efter 24-timmarsvolym', tradeAt: 'Handla {name} till ${price}' },
      apps: { label: 'ANDRA APPAR', allApps: 'Alla appar', viewAll: 'Visa alla appar' },
      builder: { eyebrow: 'Builder codes', title: 'Integrera Hyperliquid', cta: 'Börja bygga', particlesAlt: 'Builder codes-partiklar' },
      principles: { logoAlt: 'Hyperliquid partikellogo' },
      security: { kicker: 'Säkerhet', planetAlt: 'Hyperliquid planetpartiklar' },
      news: { kicker: 'Nyheter', readAll: 'Läs alla' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'Om', title: 'Den globala communityn bakom Hyperliquid.', navAria: 'Om', localCommunities: { title: 'Lokala communities' }, marks: { community: 'Community', builders: 'Builders' }, labs: { newsLabel: 'Senaste nyheterna' }, builders: { titleLine1: 'Builders och', titleLine2: 'öppen källkodscommunity', ossLabel: 'Bidrag med öppen källkod' } },
    tech: { kicker: 'Tech', readDocs: 'Läs dokumentationen', architecture: 'Arkitektur', security: { kicker: 'Säkerhet', learnMore: 'Läs mer' }, explorers: 'Explorers' },
    apps: { kicker: 'Appar', categoriesAria: 'Kategorier', categories: categorySets.sv },
    news: { kicker: 'Nyheter', title: 'Depescher från nätverket.', press: 'Senaste press', articles: 'Artiklar', loadMore: 'Ladda mer', back: 'Nyheter', onThisPage: 'På den här sidan', noHeadings: 'Inga rubriker på sidan', notFound: 'Artikeln hittades inte' },
    notFound: { title: 'Sidan hittades inte', body: 'Sidan du letar efter finns inte eller har flyttats.', backHome: 'Tillbaka till startsidan' },
  },
  it: {
    meta: { homeTitle: 'Hyperliquid – Infrastruttura per ospitare tutta la finanza', aboutTitle: 'Chi siamo | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'App | Hyperliquid', newsTitle: 'News | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Pagina non trovata | Hyperliquid' },
    common: { customerService: 'Assistenza clienti', back: 'Indietro', tradeNow: 'Fai trading ora' },
    nav: { home: 'Home', tech: 'Tech', about: 'Chi siamo', apps: 'App', news: 'News', build: 'Build', trade: 'Trade', language: 'Seleziona lingua', toggleMenu: 'Apri/chiudi menu' },
    footer: { learn: 'Scopri' },
    home: {
      hero: { title: 'Infrastruttura per ospitare tutta la finanza', lede: 'Mercati crypto, commodity, indici e FX. Disponibili 24/7 onchain, senza intermediari.', partners: 'Partner' },
      metrics: { volume24h: 'Volume 24h', openInterest: 'Open interest', users: 'UTENTI', tps: 'TPS / TPS MAX' },
      promo: { eyebrow: 'RESTA IN CONTROLLO DELLE TUE FINANZE', title: 'BTC, S&P 500, petrolio, FX e altri asset - disponibili <br>24/7.' },
      ticker: { aria: 'Principali mercati perpetual per volume 24h', tradeAt: 'Fai trading di {name} a ${price}' },
      apps: { label: 'ALTRE APP', allApps: 'Tutte le app', viewAll: 'Vedi tutte le app' },
      builder: { eyebrow: 'Builder codes', title: 'Integra Hyperliquid', cta: 'Inizia a costruire', particlesAlt: 'Particelle builder codes' },
      principles: { logoAlt: 'Logo particelle Hyperliquid' },
      security: { kicker: 'Sicurezza', planetAlt: 'Particelle pianeta Hyperliquid' },
      news: { kicker: 'News', readAll: 'Leggi tutto' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'Chi siamo', title: 'La community globale dietro Hyperliquid.', navAria: 'Chi siamo', localCommunities: { title: 'Community locali' }, marks: { community: 'Community', builders: 'Builder' }, labs: { newsLabel: 'Ultime news' }, builders: { titleLine1: 'Builder e', titleLine2: 'community open-source', ossLabel: 'Contributi open-source' } },
    tech: { kicker: 'Tech', readDocs: 'Leggi la documentazione', architecture: 'Architettura', security: { kicker: 'Sicurezza', learnMore: 'Scopri di più' }, explorers: 'Explorer' },
    apps: { kicker: 'App', categoriesAria: 'Categorie', categories: categorySets.it },
    news: { kicker: 'News', title: 'Dispacci dalla rete.', press: 'Stampa recente', articles: 'Articoli', loadMore: 'Carica altro', back: 'News', onThisPage: 'In questa pagina', noHeadings: 'Nessun titolo nella pagina', notFound: 'Articolo non trovato' },
    notFound: { title: 'Pagina non trovata', body: 'La pagina che cerchi non esiste o è stata spostata.', backHome: 'Torna alla home' },
  },
  tr: {
    meta: { homeTitle: 'Hyperliquid – Tüm finansı barındıran altyapı', aboutTitle: 'Hakkında | Hyperliquid', techTitle: 'Teknoloji | Hyperliquid', appsTitle: 'Uygulamalar | Hyperliquid', newsTitle: 'Haberler | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Sayfa bulunamadı | Hyperliquid' },
    common: { customerService: 'Müşteri hizmetleri', back: 'Geri', tradeNow: 'Şimdi işlem yap' },
    nav: { home: 'Ana sayfa', tech: 'Teknoloji', about: 'Hakkında', apps: 'Uygulamalar', news: 'Haberler', build: 'Build', trade: 'Trade', language: 'Dil seçin', toggleMenu: 'Menüyü aç/kapat' },
    footer: { learn: 'Öğren' },
    home: {
      hero: { title: 'Tüm finansı barındıran altyapı', lede: 'Kripto, emtia, endeks ve FX piyasaları. Aracısız, zincir üzerinde 7/24 erişilebilir.', partners: 'Partnerler' },
      metrics: { volume24h: '24s hacim', openInterest: 'Open interest', users: 'KULLANICILAR', tps: 'TPS / MAKS TPS' },
      promo: { eyebrow: 'KENDİ FİNANSINIZIN KONTROLÜNÜ ELİNİZDE TUTUN', title: 'BTC, S&P 500, petrol, FX ve diğer varlıklar - <br>7/24 erişilebilir.' },
      ticker: { aria: '24 saatlik hacme göre önde gelen perpetual piyasalar', tradeAt: '{name} için ${price} üzerinden işlem yap' },
      apps: { label: 'DİĞER UYGULAMALAR', allApps: 'Tüm uygulamalar', viewAll: 'Tüm uygulamaları gör' },
      builder: { eyebrow: 'Builder codes', title: 'Hyperliquid’i entegre edin', cta: 'İnşa etmeye başla', particlesAlt: 'Builder codes parçacıkları' },
      principles: { logoAlt: 'Hyperliquid parçacık logosu' },
      security: { kicker: 'Güvenlik', planetAlt: 'Hyperliquid gezegen parçacıkları' },
      news: { kicker: 'Haberler', readAll: 'Tümünü oku' },
      faq: { kicker: 'SSS' },
    },
    about: { kicker: 'Hakkında', title: 'Hyperliquid’in arkasındaki küresel topluluk.', navAria: 'Hakkında', localCommunities: { title: 'Yerel topluluklar' }, marks: { community: 'Topluluk', builders: 'Builder’lar' }, labs: { newsLabel: 'Son haberler' }, builders: { titleLine1: 'Builder’lar ve', titleLine2: 'açık kaynak topluluğu', ossLabel: 'Açık kaynak katkılar' } },
    tech: { kicker: 'Teknoloji', readDocs: 'Dokümanları oku', architecture: 'Mimari', security: { kicker: 'Güvenlik', learnMore: 'Daha fazla bilgi' }, explorers: 'Explorer’lar' },
    apps: { kicker: 'Uygulamalar', categoriesAria: 'Kategoriler', categories: categorySets.tr },
    news: { kicker: 'Haberler', title: 'Ağdan haberler.', press: 'Son basın', articles: 'Makaleler', loadMore: 'Daha fazla', back: 'Haberler', onThisPage: 'Bu sayfada', noHeadings: 'Sayfada başlık yok', notFound: 'Makale bulunamadı' },
    notFound: { title: 'Sayfa bulunamadı', body: 'Aradığınız sayfa yok veya taşınmış.', backHome: 'Ana sayfaya dön' },
  },
  nl: {
    meta: { homeTitle: 'Hyperliquid – Infrastructuur voor alle financiën', aboutTitle: 'Over | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Apps | Hyperliquid', newsTitle: 'Nieuws | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Pagina niet gevonden | Hyperliquid' },
    common: { customerService: 'Klantenservice', back: 'Terug', tradeNow: 'Nu handelen' },
    nav: { home: 'Home', tech: 'Tech', about: 'Over', apps: 'Apps', news: 'Nieuws', build: 'Build', trade: 'Trade', language: 'Taal selecteren', toggleMenu: 'Menu openen/sluiten' },
    footer: { learn: 'Meer weten' },
    home: {
      hero: { title: 'Infrastructuur voor alle financiën', lede: 'Crypto-, grondstoffen-, index- en FX-markten. 24/7 onchain beschikbaar, zonder tussenpersonen.', partners: 'Partners' },
      metrics: { volume24h: '24u volume', openInterest: 'Open interest', users: 'GEBRUIKERS', tps: 'TPS / MAX TPS' },
      promo: { eyebrow: 'BLIJF BAAS OVER JE EIGEN FINANCIËN', title: 'BTC, S&P 500, olie, FX en andere assets - beschikbaar <br>24/7.' },
      ticker: { aria: 'Top perpetual-markten op 24-uursvolume', tradeAt: 'Handel {name} tegen ${price}' },
      apps: { label: 'ANDERE APPS', allApps: 'Alle apps', viewAll: 'Bekijk alle apps' },
      builder: { eyebrow: 'Builder codes', title: 'Integreer Hyperliquid', cta: 'Begin met bouwen', particlesAlt: 'Builder codes-deeltjes' },
      principles: { logoAlt: 'Hyperliquid particle-logo' },
      security: { kicker: 'Beveiliging', planetAlt: 'Hyperliquid planeetdeeltjes' },
      news: { kicker: 'Nieuws', readAll: 'Alles lezen' },
      faq: { kicker: 'FAQ' },
    },
    about: { kicker: 'Over', title: 'De wereldwijde community achter Hyperliquid.', navAria: 'Over', localCommunities: { title: 'Lokale communities' }, marks: { community: 'Community', builders: 'Builders' }, labs: { newsLabel: 'Laatste nieuws' }, builders: { titleLine1: 'Builders en', titleLine2: 'open-source community', ossLabel: 'Open-source bijdragen' } },
    tech: { kicker: 'Tech', readDocs: 'Documentatie lezen', architecture: 'Architectuur', security: { kicker: 'Beveiliging', learnMore: 'Meer informatie' }, explorers: 'Explorers' },
    apps: { kicker: 'Apps', categoriesAria: 'Categorieën', categories: categorySets.nl },
    news: { kicker: 'Nieuws', title: 'Berichten van het netwerk.', press: 'Recente pers', articles: 'Artikelen', loadMore: 'Meer laden', back: 'Nieuws', onThisPage: 'Op deze pagina', noHeadings: 'Geen koppen op deze pagina', notFound: 'Artikel niet gevonden' },
    notFound: { title: 'Pagina niet gevonden', body: 'De pagina die je zoekt bestaat niet of is verplaatst.', backHome: 'Terug naar home' },
  },
}

for (const [code, patch] of Object.entries(langs)) {
  writeLocale(code, deepMerge(en, patch))
}
