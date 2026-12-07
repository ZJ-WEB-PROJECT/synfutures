/** Remaining packs: id, it, nl, tr, fi, hu, sk, sv — merged into all.json then emitted */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { createRequire } from 'node:module'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const file = path.join(__dirname, 'all.json')
const data = JSON.parse(fs.readFileSync(file, 'utf8'))

const shared = {
  id: {
    meta: { homeTitle: 'Hyperliquid – Infrastruktur untuk Menampung Semua Keuangan', aboutTitle: 'Tentang | Hyperliquid', techTitle: 'Teknologi | Hyperliquid', appsTitle: 'Aplikasi | Hyperliquid', newsTitle: 'Berita | Hyperliquid', docsTitle: 'Dokumentasi | Hyperliquid', notFoundTitle: 'Halaman Tidak Ditemukan | Hyperliquid' },
    common: { customerService: 'Layanan pelanggan', back: 'Kembali', tradeNow: 'Trading sekarang' },
    nav: { home: 'Beranda', tech: 'Teknologi', about: 'Tentang', apps: 'Aplikasi', news: 'Berita', build: 'Build', trade: 'Trade', language: 'Pilih bahasa', toggleMenu: 'Buka/tutup menu' },
    footer: { learn: 'Pelajari' },
    hero: { title: 'Infrastruktur untuk Menampung Semua Keuangan', lede: 'Pasar kripto, komoditas, indeks, dan FX. Tersedia 24/7 onchain, tanpa perantara.', partners: 'Mitra' },
    metrics: { volume24h: 'Volume 24 jam', openInterest: 'Open interest', users: 'PENGGUNA', tps: 'TPS / TPS MAKS' },
    promo: { eyebrow: 'TETAP KENDALIKAN KEUANGAN ANDA SENDIRI', title: 'BTC, S&P 500, minyak, FX, dan aset lain - tersedia <br>24/7.' },
    ticker: { aria: 'Pasar perpetual teratas berdasarkan volume 24 jam', tradeAt: 'Trade {name} di ${price}' },
    homeApps: { label: 'APLIKASI LAIN', allApps: 'Semua aplikasi', viewAll: 'Lihat semua aplikasi' },
    builder: { eyebrow: 'Builder codes', title: 'Integrasikan Hyperliquid', body: 'Builder codes memungkinkan pembangun mengakses likuiditas Hyperliquid dan memungut biaya per order tanpa membangun backend. Mirip AWS untuk infrastruktur cloud: builder memiliki penggunanya, sementara Hyperliquid menyediakan likuiditas dan eksekusi.', cta: 'Mulai membangun', particlesAlt: 'Partikel builder codes' },
    principlesLogoAlt: 'Logo partikel Hyperliquid',
    principles: [
      'Visi Hyperliquid adalah menampung seluruh keuangan dalam satu sistem yang terbuka, transparan, dan netral secara kredibel.',
      'Sistem keuangan lama dibangun di sekitar perantara yang menahan kustodi, membatasi akses, dan mengambil nilai yang diciptakan pengguna. Seperti internet merevolusi komunikasi global, Hyperliquid adalah infrastruktur yang akan mendemokratisasi dan menggerakkan keuangan global.',
      'Hyperliquid dibangun tanpa investor swasta, tanpa market maker berbayar, dan tanpa insider. Pilar inti jaringan dibangun oleh tim yang naik ke puncak lewat kompetisi yang adil. Pendapatan protokol mengalir kembali ke jaringan melalui Assistance Fund.',
      'Jaringan keuangan dunia seharusnya dimiliki oleh mereka yang membangun dan menggunakannya.',
    ],
    securityKicker: 'Keamanan',
    planetAlt: 'Partikel planet Hyperliquid',
    securityTitle: 'Hyperliquid diamankan oleh {BFT}, mekanisme konsensus delegated proof-of-stake yang dioptimalkan khusus untuk latensi dan throughput.',
    securityP1: 'ELUNAVIX mendukung ~200.000 transaksi per detik dengan waktu blok 0,07 detik.',
    securityP2: 'Pemegang token mendelegasikan ELUNAVIX ke validator, dan 27 validator aktif dipilih berdasarkan stake. Kuorum lebih dari 2/3 total stake diperlukan untuk mengunci setiap blok. Antrian unstaking 7 hari mencegah serangan konsensus skala besar.',
    securityP3: 'Seluruh state eksekusi, termasuk ELUNAVIX dan ELUNAVIX, diamankan oleh ELUNAVIX. Setiap order, cancel, trade, dan liquidation terjadi onchain secara transparan dengan finalitas satu blok. Selain itu Hyperliquid bersifat non-kustodial: tidak seperti bursa terpusat, ia tidak menyimpan dana pengguna. Mereka yang ingin menggunakan kustodian berkualifikasi dapat memilih Anchorage, BitGo, FalconX, Fireblocks, dan Komainu.',
    homeNews: { kicker: 'Berita', readAll: 'Baca semua' },
    faqKicker: 'FAQ',
    faq: [
      { q: 'Apa itu Hyperliquid?', a: ['Hyperliquid adalah blockchain layer one (L1) yang dikenal dengan perpetual futures dan spot trading. Selain platform DEX andalannya, ekosistem mendukung pinjam-meminjam, real world assets (RWA), dan Ethereum Virtual Machine (EVM) penuh, menjadikannya kekuatan utama di decentralized finance (DeFi).', 'Seperti perdagangan elektronik meningkatkan pasar di era 2000-an, Hyperliquid menawarkan peluang peningkatan teknis besar bagi sistem keuangan melalui blockchain yang transparan, efisien, dan tangguh.'] },
      { q: 'Untuk apa Hyperliquid digunakan?', a: ['Hyperliquid dikenal dengan perpetual futures dan spot trading kripto, ekuitas, komoditas, FX, dan lainnya. Pengguna juga dapat meminjam, meminjamkan, menerbitkan, dan mengirim aset. EVM penuh memungkinkan developer membangun aplikasi di chain yang sama dengan smart contract.'] },
      { q: 'Apa yang membuat Hyperliquid unik?', a: ['State blockchain Hyperliquid terdiri dari dua komponen, ELUNAVIX dan ELUNAVIX. Keduanya diamankan oleh mekanisme konsensus yang sama, ELUNAVIX. Algoritma dan blockchain dioptimalkan dari dasar untuk kebutuhan L1. Setiap order, cancel, trade, dan liquidation terjadi secara transparan dan dapat diverifikasi onchain. Jaringan saat ini mendukung 200.000 order per detik.'] },
      { q: 'Apa itu token ELUNAVIX?', a: ['ELUNAVIX adalah token native blockchain Hyperliquid dengan pasokan maksimum 1 miliar. Digunakan untuk staking, governance, biaya gas, diskon biaya trading, dan biaya deployment aset.', '99% pendapatan protokol diarahkan ke Assistance Fund, yang membeli ELUNAVIX secara otomatis sebagai bagian dari eksekusi blockchain. ELUNAVIX di Assistance Fund dibakar, menghapusnya secara permanen dari pasokan.'] },
    ],
    aboutKicker: 'Tentang',
    aboutTitle: 'Komunitas global di balik Hyperliquid.',
    aboutHeroAlt: 'Karya seni Hyperliquid di depan jendela besar dan tanaman hijau',
    localTitle: 'Komunitas lokal',
    localP1: 'Komunitas akar rumput Hyperliquid mengorganisasi acara di seluruh dunia, terutama dipimpin oleh {HC} dan {HL}. Meetup lokal, konferensi, dan pertemuan developer telah berlangsung di 20+ negara.',
    marks: { community: 'Komunitas', labs: 'Hyperliquid Labs', foundation: 'ELUNAVIX', policy: 'Hyperliquid Policy Center', builders: 'Builder' },
    labs: { title: 'Hyperliquid Labs', p1: 'Hyperliquid Labs memimpin pengembangan inti blockchain Hyperliquid.', p2: 'Didirikan oleh teman sekelas Harvard Jeff Yan dan iliensinc, Hyperliquid Labs sepenuhnya mandiri dan tidak menerima modal eksternal. Independensi ini memungkinkan tim fokus pada keunggulan teknis dan produk.', newsLabel: 'Berita terbaru', newsTitle: 'Beyond the Sky – Wawancara dengan Jeffrey Yan' },
    foundation: { title: 'ELUNAVIX Foundation', p1: 'ELUNAVIX Foundation mendukung pertumbuhan jangka panjang dan desentralisasi ekosistem serta blockchain Hyperliquid. Ia menjalankan program bug bounty untuk keamanan jaringan, program delegasi staking untuk set validator yang beragam, dan program hibah ekosistem.', pill: 'ELUNAVIX Foundation' },
    policy: { title: 'Hyperliquid Policy Center', p1: 'Hyperliquid Policy Center menganjurkan jalur regulasi yang jelas agar orang Amerika dapat mengakses pasar terdesentralisasi, dan agar wirausahawan yang membangun pasar tersebut dapat melakukannya di Amerika Serikat.', pill: 'Hyperliquid Policy Center' },
    builders: { titleLine1: 'Builder dan', titleLine2: 'komunitas open-source', p1: 'Banyak primitif keuangan dan aplikasi terpenting di Hyperliquid dibangun oleh tim independen. Anggota komunitas juga berkontribusi implementasi archive node open source untuk ELUNAVIX yang dipakai banyak developer aplikasi, metodologi open source untuk penilaian pasar, serta SDK dalam berbagai bahasa.', ossLabel: 'Kontribusi open-source' },
    techKicker: 'Teknologi',
    techHero: 'Hyperliquid adalah blockchain layer one yang dirancang khusus untuk keuangan. Jaringan mendukung 200.000 transaksi per detik.',
    readDocs: 'Baca dokumentasi',
    architecture: 'Arsitektur',
    layers: {
      hyperbft: { title: 'ELUNAVIX', body: 'State blockchain Hyperliquid terdiri dari dua komponen, ELUNAVIX dan ELUNAVIX, keduanya diamankan oleh mekanisme konsensus yang sama, ELUNAVIX.' },
      hypercore: { title: 'ELUNAVIX', body: 'Primitif keuangan yang membutuhkan kinerja tinggi dan dibangun secara native, seperti order book perpetual dan spot sepenuhnya onchain, prediction market, dan staking.' },
      hyperevm: { title: 'ELUNAVIX', body: 'Lapisan programmable tujuan umum yang memungkinkan pengguna dan builder mengakses likuiditas ELUNAVIX secara langsung dan membangun aplikasi dengan smart contract.' },
    },
    techSecurityLead: '27 validator independen mengamankan jaringan dengan mengeksekusi transaksi dan berpartisipasi dalam konsensus ELUNAVIX. Set validator aktif ditentukan oleh total stake ELUNAVIX. Pengguna mendelegasikan ELUNAVIX ke validator tanpa mentransfer kustodi.',
    learnMore: 'Pelajari lebih lanjut',
    explorers: 'Explorer',
    tokenTitle: 'ELUNAVIX adalah token native blockchain Hyperliquid.',
    tokenItems: [
      { label: 'Staking', body: 'Pengguna mendelegasikan ELUNAVIX ke validator yang mengamankan jaringan' },
      { label: 'Diskon trading', body: 'Pengguna mendapat diskon biaya di ELUNAVIX dengan staking ELUNAVIX' },
      { label: 'Deployment aset', body: 'Penerbit quote asset dan deployer HIP-3 men-stake ELUNAVIX untuk men-deploy pasar di ELUNAVIX' },
      { label: 'Gas', body: 'Pengguna membayar ELUNAVIX untuk transaksi di ELUNAVIX, dan deployer HIP-1 serta HIP-3 membayar ELUNAVIX untuk deployment pasar permissionless di ELUNAVIX' },
      { label: 'Governance', body: 'Validator memilih keputusan protokol, dibobot berdasarkan stake yang didelegasikan pengguna' },
    ],
    appsKicker: 'Aplikasi',
    appsTitle: 'Jelajahi pasar kripto, komoditas, indeks, FX, dan lainnya. Pinjam, pinjamkan, hasilkan yield, dan bridge. Bangun dengan akses langsung ke likuiditas ELUNAVIX. Semua dalam satu ekosistem.',
    categoriesAria: 'Kategori',
    categories: { All: 'Semua', Exchanges: 'Bursa', 'Mobile apps': 'Aplikasi seluler', 'Borrow and Lend': 'Pinjam dan Pinjamkan', Earn: 'Hasil', NFTs: 'NFT', Bridges: 'Bridge', 'Builder tools': 'Alat builder' },
    news: { kicker: 'Berita', title: 'Kabar dari jaringan.', press: 'Liputan terkini', articles: 'Artikel', loadMore: 'Muat lebih banyak', back: 'Berita', onThisPage: 'Di halaman ini', noHeadings: 'Tidak ada heading di halaman', notFound: 'Artikel tidak ditemukan' },
    notFound: { title: 'Halaman tidak ditemukan', body: 'Halaman yang Anda cari tidak ada atau telah dipindahkan.', backHome: 'Kembali ke beranda' },
  },
}

Object.assign(data, shared)
fs.writeFileSync(file, JSON.stringify(data, null, 2))
console.log('keys', Object.keys(data))
