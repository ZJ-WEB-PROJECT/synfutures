/**
 * Overwrites incomplete locale files with full translations (no English body leftovers).
 * Run: node scripts/fill-full-locales.mjs
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '../src/i18n/locales')

function dump(obj, indent = 0) {
  const pad = '  '.repeat(indent)
  if (Array.isArray(obj)) {
    if (!obj.length) return '[]'
    return `[\n${obj.map((item) => `${pad}  ${dump(item, indent + 1)}`).join(',\n')},\n${pad}]`
  }
  if (obj && typeof obj === 'object') {
    return `{\n${Object.entries(obj).map(([k, v]) => {
      const key = /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k)
      return `${pad}  ${key}: ${dump(v, indent + 1)}`
    }).join(',\n')},\n${pad}}`
  }
  return JSON.stringify(obj)
}

function write(code, data) {
  fs.writeFileSync(path.join(dir, `${code}.js`), `export default ${dump(data)}\n`)
  console.log('wrote', code)
}

const linkHC = '<a target="_blank" rel="noopener noreferrer">Hypurr Collective</a>'
const linkHL = '<a href="https://hlglobal.xyz/" target="_blank" rel="noopener noreferrer">HL Global</a>'
const linkBFT = '<a class="term" href="./tech#diagram">ELUNAVIX</a>'

const locales = {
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
      principles: {
        logoAlt: 'Logo partikel Hyperliquid',
        items: [
          'Visi Hyperliquid adalah menampung seluruh keuangan dalam satu sistem yang terbuka, transparan, dan netral secara kredibel.',
          'Sistem keuangan lama dibangun di sekitar perantara yang menahan kustodi, membatasi akses, dan mengambil nilai yang diciptakan pengguna. Seperti internet merevolusi komunikasi global, Hyperliquid adalah infrastruktur yang akan mendemokratisasi dan menggerakkan keuangan global.',
          'Hyperliquid dibangun tanpa investor swasta, tanpa market maker berbayar, dan tanpa insider. Pilar inti jaringan dibangun oleh tim yang naik ke puncak lewat kompetisi yang adil. Pendapatan protokol mengalir kembali ke jaringan melalui Assistance Fund.',
          'Jaringan keuangan dunia seharusnya dimiliki oleh mereka yang membangun dan menggunakannya.',
        ],
      },
      security: {
        kicker: 'Keamanan',
        planetAlt: 'Partikel planet Hyperliquid',
        title: `Hyperliquid diamankan oleh ${linkBFT}, mekanisme konsensus delegated proof-of-stake yang dioptimalkan khusus untuk latensi dan throughput.`,
        p1: 'ELUNAVIX mendukung ~200.000 transaksi per detik dengan waktu blok 0,07 detik.',
        p2: 'Pemegang token mendelegasikan ELUNAVIX ke validator, dan 27 validator aktif dipilih berdasarkan stake. Kuorum lebih dari 2/3 total stake diperlukan untuk mengunci setiap blok. Antrian unstaking 7 hari mencegah serangan konsensus skala besar.',
        p3: 'Seluruh state eksekusi, termasuk ELUNAVIX dan ELUNAVIX, diamankan oleh ELUNAVIX. Setiap order, cancel, trade, dan liquidation terjadi onchain secara transparan dengan finalitas satu blok. Selain itu Hyperliquid bersifat non-kustodial: tidak seperti bursa terpusat, ia tidak menyimpan dana pengguna. Mereka yang ingin menggunakan kustodian yang berkualifikasi dapat memilih Anchorage, BitGo, FalconX, Fireblocks, dan Komainu.',
      },
      news: { kicker: 'Berita', readAll: 'Baca semua' },
      faq: {
        kicker: 'FAQ',
        items: [
          { q: 'Apa itu Hyperliquid?', a: ['Hyperliquid adalah blockchain layer one (L1) yang dikenal dengan perpetual futures dan spot trading. Selain platform DEX andalannya, ekosistem mendukung pinjam-meminjam, real world assets (RWA), dan Ethereum Virtual Machine (EVM) penuh, menjadikannya kekuatan utama di decentralized finance (DeFi).', 'Seperti perdagangan elektronik meningkatkan pasar di era 2000-an, Hyperliquid menawarkan peluang peningkatan teknis besar bagi sistem keuangan melalui blockchain yang transparan, efisien, dan tangguh.'] },
          { q: 'Untuk apa Hyperliquid digunakan?', a: ['Hyperliquid dikenal dengan perpetual futures dan spot trading kripto, ekuitas, komoditas, FX, dan lainnya. Pengguna juga dapat meminjam, meminjamkan, menerbitkan, dan mengirim aset. EVM penuh memungkinkan developer membangun aplikasi di chain yang sama dengan smart contract.'] },
          { q: 'Apa yang membuat Hyperliquid unik?', a: ['State blockchain Hyperliquid terdiri dari dua komponen, ELUNAVIX dan ELUNAVIX. Keduanya diamankan oleh mekanisme konsensus yang sama, ELUNAVIX. Algoritma dan blockchain dioptimalkan dari dasar untuk kebutuhan L1. Setiap order, cancel, trade, dan liquidation terjadi secara transparan dan dapat diverifikasi onchain. Jaringan saat ini mendukung 200.000 order per detik.'] },
          { q: 'Apa itu token ELUNAVIX?', a: ['ELUNAVIX adalah token native blockchain Hyperliquid dengan pasokan maksimum 1 miliar. Digunakan untuk staking, governance, biaya gas, diskon biaya trading, dan biaya deployment aset.', '99% pendapatan protokol diarahkan ke Assistance Fund, yang membeli ELUNAVIX secara otomatis sebagai bagian dari eksekusi blockchain. ELUNAVIX di Assistance Fund dibakar, menghapusnya secara permanen dari pasokan.'] },
        ],
      },
    },
    about: {
      kicker: 'Tentang', title: 'Komunitas global di balik Hyperliquid.', navAria: 'Tentang',
      heroAlt: 'Karya seni Hyperliquid di depan jendela besar dan tanaman hijau',
      localCommunities: { title: 'Komunitas lokal', p1: `Komunitas akar rumput Hyperliquid mengorganisasi acara di seluruh dunia, terutama dipimpin oleh ${linkHC} dan ${linkHL}. Meetup lokal, konferensi, dan pertemuan developer telah berlangsung di 20+ negara.` },
      marks: { community: 'Komunitas', labs: 'Hyperliquid Labs', foundation: 'ELUNAVIX Foundation', policy: 'Hyperliquid Policy Center', builders: 'Builder' },
      labs: { title: 'Hyperliquid Labs', p1: 'Hyperliquid Labs memimpin pengembangan inti blockchain Hyperliquid.', p2: 'Didirikan oleh teman sekelas Harvard Jeff Yan dan iliensinc, Hyperliquid Labs sepenuhnya mandiri dan tidak menerima modal eksternal. Independensi ini memungkinkan tim fokus pada keunggulan teknis dan produk.', newsLabel: 'Berita terbaru', newsTitle: 'Beyond the Sky – Wawancara dengan Jeffrey Yan' },
      foundation: { title: 'ELUNAVIX Foundation', p1: 'ELUNAVIX Foundation mendukung pertumbuhan jangka panjang dan desentralisasi ekosistem serta blockchain Hyperliquid. Ia menjalankan program bug bounty untuk keamanan jaringan, program delegasi staking untuk set validator yang beragam, dan program hibah ekosistem.', pill: 'ELUNAVIX Foundation' },
      policy: { title: 'Hyperliquid Policy Center', p1: 'Hyperliquid Policy Center menganjurkan jalur regulasi yang jelas agar orang Amerika dapat mengakses pasar terdesentralisasi, dan agar wirausahawan yang membangun pasar tersebut dapat melakukannya di Amerika Serikat.', pill: 'Hyperliquid Policy Center' },
      builders: { titleLine1: 'Builder dan', titleLine2: 'komunitas open-source', p1: 'Banyak primitif keuangan dan aplikasi terpenting di Hyperliquid dibangun oleh tim independen. Anggota komunitas juga berkontribusi implementasi archive node open source untuk ELUNAVIX yang dipakai banyak developer aplikasi, metodologi open source untuk penilaian pasar, serta SDK dalam berbagai bahasa.', ossLabel: 'Kontribusi open-source' },
    },
    tech: {
      kicker: 'Teknologi',
      hero: 'Hyperliquid adalah blockchain layer one yang dirancang khusus untuk keuangan. Jaringan mendukung 200.000 transaksi per detik.',
      readDocs: 'Baca dokumentasi', architecture: 'Arsitektur',
      layers: {
        hyperbft: { title: 'ELUNAVIX', body: 'State blockchain Hyperliquid terdiri dari dua komponen, ELUNAVIX dan ELUNAVIX, keduanya diamankan oleh mekanisme konsensus yang sama, ELUNAVIX.' },
        hypercore: { title: 'ELUNAVIX', body: 'Primitif keuangan yang membutuhkan kinerja tinggi dan dibangun secara native, seperti order book perpetual dan spot sepenuhnya onchain, prediction market, dan staking.' },
        hyperevm: { title: 'ELUNAVIX', body: 'Lapisan programmable tujuan umum yang memungkinkan pengguna dan builder mengakses likuiditas ELUNAVIX secara langsung dan membangun aplikasi dengan smart contract.' },
      },
      security: { kicker: 'Keamanan', lead: '27 validator independen mengamankan jaringan dengan mengeksekusi transaksi dan berpartisipasi dalam konsensus ELUNAVIX. Set validator aktif ditentukan oleh total stake ELUNAVIX. Pengguna mendelegasikan ELUNAVIX ke validator tanpa mentransfer kustodi.', learnMore: 'Pelajari lebih lanjut' },
      explorers: 'Explorer',
      token: {
        title: 'ELUNAVIX adalah token native blockchain Hyperliquid.',
        items: [
          { label: 'Staking', body: 'Pengguna mendelegasikan ELUNAVIX ke validator yang mengamankan jaringan' },
          { label: 'Diskon trading', body: 'Pengguna mendapat diskon biaya di ELUNAVIX dengan staking ELUNAVIX' },
          { label: 'Deployment aset', body: 'Penerbit quote asset dan deployer HIP-3 men-stake ELUNAVIX untuk men-deploy pasar di ELUNAVIX' },
          { label: 'Gas', body: 'Pengguna membayar ELUNAVIX untuk transaksi di ELUNAVIX, dan deployer HIP-1 serta HIP-3 membayar ELUNAVIX untuk deployment pasar permissionless di ELUNAVIX' },
          { label: 'Governance', body: 'Validator memilih keputusan protokol, dibobot berdasarkan stake yang didelegasikan pengguna' },
        ],
      },
    },
    apps: {
      kicker: 'Aplikasi',
      title: 'Jelajahi pasar kripto, komoditas, indeks, FX, dan lainnya. Pinjam, pinjamkan, hasilkan yield, dan bridge. Bangun dengan akses langsung ke likuiditas ELUNAVIX. Semua dalam satu ekosistem.',
      categoriesAria: 'Kategori',
      categories: { All: 'Semua', Exchanges: 'Bursa', 'Mobile apps': 'Aplikasi seluler', 'Borrow and Lend': 'Pinjam dan Pinjamkan', Earn: 'Hasil', NFTs: 'NFT', Bridges: 'Bridge', 'Builder tools': 'Alat builder' },
    },
    news: { kicker: 'Berita', title: 'Kabar dari jaringan.', press: 'Liputan terkini', articles: 'Artikel', loadMore: 'Muat lebih banyak', back: 'Berita', onThisPage: 'Di halaman ini', noHeadings: 'Tidak ada heading di halaman', notFound: 'Artikel tidak ditemukan' },
    notFound: { title: 'Halaman tidak ditemukan', body: 'Halaman yang Anda cari tidak ada atau telah dipindahkan.', backHome: 'Kembali ke beranda' },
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
      builder: { eyebrow: 'Builder codes', title: 'Hyperliquid integrieren', body: 'Mit Builder codes greifen Builder auf die Liquidität von Hyperliquid zu und erheben Gebühren pro Order – ohne eigenes Backend. Ähnlich wie AWS für Cloud-Infrastruktur: Builder besitzen ihre Nutzer, Hyperliquid liefert Liquidität und Ausführung.', cta: 'Jetzt bauen', particlesAlt: 'Builder-codes-Partikel' },
      principles: {
        logoAlt: 'Hyperliquid-Partikel-Logo',
        items: [
          'Die Vision von Hyperliquid ist es, die gesamte Finanzwelt in einem offenen, transparenten und glaubwürdig neutralen System zu vereinen.',
          'Das traditionelle Finanzsystem wurde um Intermediäre herum gebaut, die Verwahrung halten, Zugang kontrollieren und den von Nutzern geschaffenen Wert abschöpfen. So wie das Internet die globale Kommunikation revolutionierte, ist Hyperliquid die Infrastruktur, die globales Finanzwesen demokratisieren und antreiben wird.',
          'Hyperliquid wurde ohne Private Investoren, ohne bezahlte Market Maker und ohne Insider gebaut. Kernpfeiler des Netzwerks entstehen durch Teams, die sich im fairen Wettbewerb nach oben arbeiten. Protokolleinnahmen fließen über den Assistance Fund zurück ins Netzwerk.',
          'Das Finanznetzwerk der Welt sollte denen gehören, die es bauen und nutzen.',
        ],
      },
      security: {
        kicker: 'Sicherheit',
        planetAlt: 'Hyperliquid-Planetenpartikel',
        title: `Hyperliquid wird durch ${linkBFT} gesichert – einen Delegated-Proof-of-Stake-Konsens, der speziell für Latenz und Durchsatz optimiert ist.`,
        p1: 'ELUNAVIX unterstützt ~200.000 Transaktionen pro Sekunde bei einer Blockzeit von 0,07 Sekunden.',
        p2: 'Token-Inhaber delegieren ELUNAVIX an Validatoren; basierend auf dem Stake wird ein aktives Set von 27 Validatoren ausgewählt. Für jeden Block ist ein Quorum von mehr als 2/3 des Gesamtstakes nötig. Eine 7-tägige Unstaking-Warteschlange erschwert großangelegte Konsensangriffe.',
        p3: 'Der gesamte Ausführungszustand inklusive ELUNAVIX und ELUNAVIX wird durch ELUNAVIX gesichert. Jede Order, Cancel, Trade und Liquidation erfolgt onchain, transparent und mit One-Block-Finalität. Außerdem ist Hyperliquid non-kustodial: Anders als zentralisierte Börsen verwahrt es keine Nutzerfonds. Wer einen qualifizierten Custodian bevorzugt, kann unter anderem Anchorage, BitGo, FalconX, Fireblocks und Komainu wählen.',
      },
      news: { kicker: 'News', readAll: 'Alle lesen' },
      faq: {
        kicker: 'FAQ',
        items: [
          { q: 'Was ist Hyperliquid?', a: ['Hyperliquid ist eine Layer-1-(L1)-Blockchain, bekannt für Perpetual Futures und Spot-Handel. Neben der Flagship-DEX unterstützt das Ökosystem Kreditaufnahme und -vergabe, Real World Assets (RWAs) und eine vollständige Ethereum Virtual Machine (EVM) – und zählt damit zu den führenden Kräften im dezentralen Finanzwesen (DeFi).', 'So wie elektronischer Handel die Märkte in den 2000ern stark verbesserte, bietet Hyperliquid die Chance auf ein großes technisches Upgrade des bestehenden Finanzsystems durch eine transparente, effiziente und widerstandsfähige Blockchain.'] },
          { q: 'Wofür wird Hyperliquid genutzt?', a: ['Hyperliquid ist bekannt für Perpetual Futures und Spot-Handel von Krypto, Aktien, Rohstoffen, FX und mehr. Nutzer können auch ausleihen, verleihen, emittieren und Assets senden. Eine vollständige EVM ermöglicht es Entwicklern, Apps direkt auf derselben Chain mit Smart Contracts zu bauen.'] },
          { q: 'Was macht Hyperliquid einzigartig?', a: ['Der Blockchain-Zustand von Hyperliquid besteht aus ELUNAVIX und ELUNAVIX. Beide werden durch denselben Konsensmechanismus ELUNAVIX gesichert. Algorithmus und Blockchain sind von Grund auf für die Anforderungen einer L1 optimiert. Jede Order, Cancel, Trade und Liquidation erfolgt transparent und ist onchain verifizierbar. Das Netzwerk unterstützt derzeit 200.000 Orders pro Sekunde.'] },
          { q: 'Was ist der ELUNAVIX-Token?', a: ['ELUNAVIX ist der native Token der Hyperliquid-Blockchain mit einer Maximalmenge von 1 Milliarde. Er wird für Staking, Governance, Gasgebühren, Handelsgebühr-Rabatte und Asset-Deployment-Gebühren verwendet.', '99 % der Protokolleinnahmen fließen in den Assistance Fund, der ELUNAVIX vollautomatisch als Teil der Blockchain-Ausführung kauft. ELUNAVIX im Assistance Fund wird verbrannt und dauerhaft aus dem Angebot entfernt.'] },
        ],
      },
    },
    about: {
      kicker: 'Über uns', title: 'Die globale Community hinter Hyperliquid.', navAria: 'Über uns',
      heroAlt: 'Hyperliquid-Kunstwerk vor großen Fenstern und Grün',
      localCommunities: { title: 'Lokale Communities', p1: `Die Grassroots-Community von Hyperliquid organisiert weltweit Events, vor allem unter Führung von ${linkHC} und ${linkHL}. Lokale Meetups, Konferenzen und Entwicklertreffen fanden in über 20 Ländern statt.` },
      marks: { community: 'Community', labs: 'Hyperliquid Labs', foundation: 'ELUNAVIX Foundation', policy: 'Hyperliquid Policy Center', builders: 'Builder' },
      labs: { title: 'Hyperliquid Labs', p1: 'Hyperliquid Labs leitet die Kernentwicklung der Hyperliquid-Blockchain.', p2: 'Gegründet von den Harvard-Kommilitonen Jeff Yan und iliensinc, ist Hyperliquid Labs vollständig selbstfinanziert und hat kein externes Kapital aufgenommen. Diese Unabhängigkeit ermöglicht Fokus auf technische und produktseitige Exzellenz.', newsLabel: 'Neueste News', newsTitle: 'Beyond the Sky – Interview mit Jeffrey Yan' },
      foundation: { title: 'ELUNAVIX Foundation', p1: 'Die ELUNAVIX Foundation unterstützt langfristiges Wachstum und Dezentralisierung des Hyperliquid-Ökosystems und der Blockchain. Sie betreibt ein Bug-Bounty-Programm für Netzwerksicherheit, ein Staking-Delegationsprogramm für ein diverses Validator-Set sowie Ecosystem-Grants.', pill: 'ELUNAVIX Foundation' },
      policy: { title: 'Hyperliquid Policy Center', p1: 'Das Hyperliquid Policy Center setzt sich für einen klaren regulatorischen Weg ein, damit Amerikaner dezentrale Märkte nutzen und Unternehmer diese Märkte in den Vereinigten Staaten aufbauen können.', pill: 'Hyperliquid Policy Center' },
      builders: { titleLine1: 'Builder und', titleLine2: 'Open-Source-Community', p1: 'Viele der wichtigsten Finanzprimitiven und Anwendungen auf Hyperliquid werden von unabhängigen Teams gebaut. Community-Mitglieder haben außerdem eine Open-Source-Archive-Node-Implementierung für ELUNAVIX, Open-Source-Methoden zur Marktbewertung und SDKs in verschiedenen Sprachen beigetragen.', ossLabel: 'Open-Source-Beiträge' },
    },
    tech: {
      kicker: 'Tech',
      hero: 'Hyperliquid ist eine Layer-1-Blockchain, die speziell für Finanzen gebaut wurde. Das Netzwerk unterstützt 200.000 Transaktionen pro Sekunde.',
      readDocs: 'Dokumentation lesen', architecture: 'Architektur',
      layers: {
        hyperbft: { title: 'ELUNAVIX', body: 'Der Blockchain-Zustand von Hyperliquid besteht aus ELUNAVIX und ELUNAVIX; beide werden durch denselben Konsensmechanismus ELUNAVIX gesichert.' },
        hypercore: { title: 'ELUNAVIX', body: 'Finanzprimitive, die hohe Leistung brauchen und nativ gebaut sind – etwa vollständig onchain Perpetual- und Spot-Orderbücher, Prediction Markets und Staking.' },
        hyperevm: { title: 'ELUNAVIX', body: 'Eine allgemein programmierbare Schicht, mit der Nutzer und Builder direkt auf ELUNAVIX-Liquidität zugreifen und Apps mit Smart Contracts bauen können.' },
      },
      security: { kicker: 'Sicherheit', lead: '27 unabhängige Validatoren sichern das Netzwerk, indem sie Transaktionen ausführen und am ELUNAVIX-Konsens teilnehmen. Das aktive Validator-Set wird durch den gesamten ELUNAVIX-Stake bestimmt. Nutzer delegieren ELUNAVIX an Validatoren, ohne die Verwahrung zu übertragen.', learnMore: 'Mehr erfahren' },
      explorers: 'Explorer',
      token: {
        title: 'ELUNAVIX ist der native Token der Hyperliquid-Blockchain.',
        items: [
          { label: 'Staking', body: 'Nutzer delegieren ELUNAVIX an Validatoren, die das Netzwerk sichern' },
          { label: 'Handelsrabatte', body: 'Nutzer erhalten Gebührenrabatte auf ELUNAVIX durch das Staken von ELUNAVIX' },
          { label: 'Asset-Deployment', body: 'Quote-Asset-Emittenten und HIP-3-Deployer staken ELUNAVIX, um Märkte auf ELUNAVIX zu deployen' },
          { label: 'Gas', body: 'Nutzer zahlen ELUNAVIX für Transaktionen auf dem ELUNAVIX; HIP-1- und HIP-3-Deployer zahlen ELUNAVIX für permissionless Market-Deployment auf ELUNAVIX' },
          { label: 'Governance', body: 'Validatoren stimmen über Protokollentscheidungen ab, gewichtet nach user-delegiertem Stake' },
        ],
      },
    },
    apps: {
      kicker: 'Apps',
      title: 'Entdecken Sie Märkte für Krypto, Rohstoffe, Indizes, FX und mehr. Leihen, verleihen, Ertrag erzielen und bridgen. Bauen Sie mit direktem Zugang zur ELUNAVIX-Liquidität. Alles in einem Ökosystem.',
      categoriesAria: 'Kategorien',
      categories: { All: 'Alle', Exchanges: 'Börsen', 'Mobile apps': 'Mobile Apps', 'Borrow and Lend': 'Kredit', Earn: 'Ertrag', NFTs: 'NFTs', Bridges: 'Bridges', 'Builder tools': 'Builder-Tools' },
    },
    news: { kicker: 'News', title: 'Depeschen aus dem Netzwerk.', press: 'Aktuelle Presse', articles: 'Artikel', loadMore: 'Mehr laden', back: 'News', onThisPage: 'Auf dieser Seite', noHeadings: 'Keine Überschriften auf der Seite', notFound: 'Artikel nicht gefunden' },
    notFound: { title: 'Seite nicht gefunden', body: 'Die gesuchte Seite existiert nicht oder wurde verschoben.', backHome: 'Zur Startseite' },
  },
}

// Remaining languages share the same full structure – continue in same file via imports of translation blobs.
export { locales, write, dump, linkHC, linkHL, linkBFT }
