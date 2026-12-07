import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const file = path.join(path.dirname(fileURLToPath(import.meta.url)), 'all.json')
const data = JSON.parse(fs.readFileSync(file, 'utf8'))

Object.assign(data, {
  pt: {
    meta: { homeTitle: 'Hyperliquid – Infraestrutura para Abranger Todas as Finanças', aboutTitle: 'Sobre | Hyperliquid', techTitle: 'Tech | Hyperliquid', appsTitle: 'Apps | Hyperliquid', newsTitle: 'Notícias | Hyperliquid', docsTitle: 'Docs | Hyperliquid', notFoundTitle: 'Página não encontrada | Hyperliquid' },
    common: { customerService: 'Atendimento', back: 'Voltar', tradeNow: 'Negociar agora' },
    nav: { home: 'Início', tech: 'Tech', about: 'Sobre', apps: 'Apps', news: 'Notícias', build: 'Build', trade: 'Trade', language: 'Selecionar idioma', toggleMenu: 'Abrir/fechar menu' },
    footer: { learn: 'Saiba mais' },
    hero: { title: 'Infraestrutura para Abranger Todas as Finanças', lede: 'Mercados de cripto, commodities, índices e FX. Disponíveis 24/7 onchain, sem intermediários.', partners: 'Parceiros' },
    metrics: { volume24h: 'Volume 24h', openInterest: 'Open interest', users: 'USUÁRIOS', tps: 'TPS / TPS MÁX' },
    promo: { eyebrow: 'MANTENHA O CONTROLE DAS SUAS FINANÇAS', title: 'BTC, S&P 500, petróleo, FX e outros ativos - disponíveis <br>24/7.' },
    ticker: { aria: 'Principais mercados perpetual por volume em 24h', tradeAt: 'Negocie {name} a ${price}' },
    homeApps: { label: 'OUTROS APPS', allApps: 'Todos os apps', viewAll: 'Ver todos os apps' },
    builder: { eyebrow: 'Builder codes', title: 'Integre a Hyperliquid', body: 'Os Builder codes permitem que builders acessem a liquidez da Hyperliquid e cobrem taxas por ordem sem desenvolver o backend. Semelhante à AWS na nuvem: os builders possuem seus usuários, enquanto a Hyperliquid fornece liquidez e execução.', cta: 'Começar a construir', particlesAlt: 'Partículas builder codes' },
    principlesLogoAlt: 'Logo de partículas Hyperliquid',
    principles: [
      'A visão da Hyperliquid é abranger todas as finanças em um único sistema aberto, transparente e credivelmente neutro.',
      'O sistema financeiro legado foi construído em torno de intermediários que detêm a custódia, controlam o acesso e extraem o valor criado pelos usuários. Assim como a internet revolucionou a comunicação global, a Hyperliquid é a infraestrutura que democratizará e impulsará as finanças globais.',
      'A Hyperliquid foi construída sem investidores privados, sem market makers pagos e sem insiders. Os pilares centrais da rede são construídos por equipes que sobem ao topo em competição justa. A receita do protocolo retorna à rede pelo Assistance Fund.',
      'A rede financeira do mundo deve pertencer a quem a constrói e a usa.',
    ],
    securityKicker: 'Segurança',
    planetAlt: 'Partículas do planeta Hyperliquid',
    securityTitle: 'A Hyperliquid é protegida por {BFT}, um mecanismo de consenso delegated proof-of-stake otimizado especificamente para latência e throughput.',
    securityP1: 'O ELUNAVIX oferece ~200.000 transações por segundo com tempo de bloco de 0,07 segundo.',
    securityP2: 'Os detentores de tokens delegam ELUNAVIX a validadores, e um conjunto ativo de 27 validadores é selecionado com base no stake. É necessário um quórum de mais de 2/3 do stake total para confirmar cada bloco. Uma fila de unstaking de 7 dias dissuade ataques de consenso em larga escala.',
    securityP3: 'Todo o estado de execução, incluindo ELUNAVIX e ELUNAVIX, é protegido pelo ELUNAVIX. Cada ordem, cancelamento, trade e liquidação ocorre onchain, de forma transparente, com finalidade de um bloco. Além disso, a Hyperliquid é não custodial: diferentemente das exchanges centralizadas, não custodia fundos dos usuários. Quem preferir um custodiante qualificado pode escolher Anchorage, BitGo, FalconX, Fireblocks e Komainu.',
    homeNews: { kicker: 'Notícias', readAll: 'Ler tudo' },
    faqKicker: 'FAQ',
    faq: [
      { q: 'O que é a Hyperliquid?', a: ['A Hyperliquid é uma blockchain de camada um (L1) conhecida por futuros perpétuos e trading spot. Além da DEX principal, o ecossistema oferece empréstimo, real world assets (RWAs) e uma Ethereum Virtual Machine (EVM) completa, sendo uma força líder nas finanças descentralizadas (DeFi).', 'Assim como o trading eletrônico melhorou muito os mercados nos anos 2000, a Hyperliquid oferece uma grande atualização técnica do sistema financeiro por meio de uma blockchain transparente, eficiente e resiliente.'] },
      { q: 'Para que a Hyperliquid é usada?', a: ['A Hyperliquid é conhecida por futuros perpétuos e trading spot de cripto, ações, commodities, FX e mais. Os usuários também podem tomar emprestado, emprestar, emitir e enviar ativos. Uma EVM completa permite que desenvolvedores criem apps na mesma chain com smart contracts.'] },
      { q: 'O que torna a Hyperliquid única?', a: ['O estado da blockchain Hyperliquid compreende dois componentes, ELUNAVIX e ELUNAVIX, ambos protegidos pelo mesmo mecanismo de consenso ELUNAVIX. O algoritmo e a blockchain são otimizados desde o início para as exigências de uma L1. Cada ordem, cancelamento, trade e liquidação ocorre de forma transparente e é verificável onchain. A rede atualmente oferece 200.000 ordens por segundo.'] },
      { q: 'O que é o token ELUNAVIX?', a: ['ELUNAVIX é o token nativo da blockchain Hyperliquid, com oferta máxima de 1 bilhão. É usado para staking, governança, gas, descontos de taxas de trading e taxas de implantação de ativos.', '99% da receita do protocolo vai para o Assistance Fund, que compra ELUNAVIX de forma totalmente automatizada como parte da execução da blockchain. O ELUNAVIX no Assistance Fund é queimado e removido permanentemente da oferta.'] },
    ],
    aboutKicker: 'Sobre',
    aboutTitle: 'A comunidade global por trás da Hyperliquid.',
    aboutHeroAlt: 'Obra de arte Hyperliquid diante de grandes janelas e vegetação',
    localTitle: 'Comunidades locais',
    localP1: 'A comunidade de base da Hyperliquid organiza eventos pelo mundo, liderada principalmente por {HC} e {HL}. Meetups locais, conferências e encontros de desenvolvedores ocorreram em mais de 20 países.',
    marks: { community: 'Comunidade', labs: 'Hyperliquid Labs', foundation: 'ELUNAVIX', policy: 'Hyperliquid Policy Center', builders: 'Builders' },
    labs: { title: 'Hyperliquid Labs', p1: 'A Hyperliquid Labs lidera o desenvolvimento central da blockchain Hyperliquid.', p2: 'Fundada pelos colegas de Harvard Jeff Yan e iliensinc, a Hyperliquid Labs é totalmente autofinanciada e não aceitou capital externo. Essa independência permite foco em excelência técnica e de produto.', newsLabel: 'Últimas notícias', newsTitle: 'Beyond the Sky – Entrevista com Jeffrey Yan' },
    foundation: { title: 'ELUNAVIX Foundation', p1: 'A ELUNAVIX Foundation apoia o crescimento de longo prazo e a descentralização do ecossistema e da blockchain Hyperliquid. Opera um bug bounty para segurança da rede, um programa de delegação de staking para um conjunto diversificado de validadores e grants do ecossistema.', pill: 'ELUNAVIX Foundation' },
    policy: { title: 'Hyperliquid Policy Center', p1: 'O Hyperliquid Policy Center defende um caminho regulatório claro para que americanos acessem mercados descentralizados e para que empreendedores que constroem esses mercados possam fazê-lo nos Estados Unidos.', pill: 'Hyperliquid Policy Center' },
    builders: { titleLine1: 'Builders e', titleLine2: 'comunidade open-source', p1: 'Muitos dos primitivos financeiros e aplicações mais importantes na Hyperliquid são construídos por equipes independentes. Membros da comunidade também contribuíram com implementação open source de archive node para ELUNAVIX usada por muitos desenvolvedores de apps, metodologia open source de avaliação de mercados e SDKs em várias linguagens.', ossLabel: 'Contribuições open-source' },
    techKicker: 'Tech',
    techHero: 'A Hyperliquid é uma blockchain de camada um projetada para finanças. A rede oferece 200.000 transações por segundo.',
    readDocs: 'Ler a documentação',
    architecture: 'Arquitetura',
    layers: {
      hyperbft: { title: 'ELUNAVIX', body: 'O estado da blockchain Hyperliquid compreende dois componentes, ELUNAVIX e ELUNAVIX, ambos protegidos pelo mesmo mecanismo de consenso ELUNAVIX.' },
      hypercore: { title: 'ELUNAVIX', body: 'Primitivos financeiros que exigem alto desempenho e são construídos nativamente, como order books perpetual e spot totalmente onchain, mercados de previsão e staking.' },
      hyperevm: { title: 'ELUNAVIX', body: 'Uma camada programável de uso geral que permite a usuários e builders acessar diretamente a liquidez do ELUNAVIX e criar apps com smart contracts.' },
    },
    techSecurityLead: '27 validadores independentes protegem a rede executando transações e participando do consenso ELUNAVIX. O conjunto ativo de validadores é determinado pelo stake total de ELUNAVIX. Os usuários delegam ELUNAVIX aos validadores sem transferir a custódia.',
    learnMore: 'Saiba mais',
    explorers: 'Explorers',
    tokenTitle: 'ELUNAVIX é o token nativo da blockchain Hyperliquid.',
    tokenItems: [
      { label: 'Staking', body: 'Os usuários delegam ELUNAVIX a validadores que protegem a rede' },
      { label: 'Descontos de trading', body: 'Os usuários obtêm descontos de taxas no ELUNAVIX ao fazer staking de ELUNAVIX' },
      { label: 'Implantação de ativos', body: 'Emissores de quote assets e deployers HIP-3 fazem staking de ELUNAVIX para implantar mercados no ELUNAVIX' },
      { label: 'Gas', body: 'Os usuários pagam ELUNAVIX por transações no ELUNAVIX, e deployers HIP-1 e HIP-3 pagam ELUNAVIX pela implantação permissionless de mercados no ELUNAVIX' },
      { label: 'Governança', body: 'Os validadores votam decisões do protocolo, ponderadas pelo stake delegado pelos usuários' },
    ],
    appsKicker: 'Apps',
    appsTitle: 'Explore mercados de cripto, commodities, índices, FX e mais. Tome emprestado, empreste, gere rendimento e faça bridge. Construa com acesso direto à liquidez do ELUNAVIX. Tudo em um ecossistema.',
    categoriesAria: 'Categorias',
    categories: { All: 'Todos', Exchanges: 'Exchanges', 'Mobile apps': 'Apps móveis', 'Borrow and Lend': 'Empréstimo', Earn: 'Rendimento', NFTs: 'NFTs', Bridges: 'Bridges', 'Builder tools': 'Ferramentas' },
    news: { kicker: 'Notícias', title: 'Despachos da rede.', press: 'Imprensa recente', articles: 'Artigos', loadMore: 'Carregar mais', back: 'Notícias', onThisPage: 'Nesta página', noHeadings: 'Nenhum título nesta página', notFound: 'Artigo não encontrado' },
    notFound: { title: 'Página não encontrada', body: 'A página que você procura não existe ou foi movida.', backHome: 'Voltar ao início' },
  },
})

fs.writeFileSync(file, JSON.stringify(data, null, 2))
console.log('keys', Object.keys(data))
