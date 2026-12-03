export const newsArticles = [
  {
    slug: 'hip-3',
    title: 'HIP-3',
    tag: 'Product Update',
    date: 'Jun 2026',
    datetime: '2026-06-23',
    image: 'BgTJj5fLOjwyvaB2ZzAwDMR69A.png',
    sections: [
      {
        id: 'hip-3-spec',
        title: 'HIP-3 spec',
        paragraphs: [
          'Hyperliquid Improvement Proposal 3 (HIP-3) enables builders to deploy their own perpetual markets. Any deployer that stakes 500k HYPE can deploy a perp DEX, define the markets, oracles, and contract specifications, and operate them onchain. HIP-3 DEXs inherit the full HyperCore stack, including its high-performance margining and order books. Each DEX features independent margining, order books, and deployer settings, while the trading API remains unified with all other HyperCore actions. Any quote asset can serve as collateral.',
          'In exchange, deployers take on responsibility for market operation: in the event of malicious operation, validators have the authority to slash the deployer\'s stake by stake-weighted vote. The guiding principle is that slashing exists to prevent behavior that jeopardizes protocol correctness, uptime, or performance. Each HIP-3 DEX is also backed by its own fully onchain backstop liquidator, which absorbs undercollateralized positions on cross-margined assets and reduces the need for ADL.',
        ],
      },
      {
        id: 'adoption-to-date',
        title: 'Adoption to date',
        paragraphs: [
          'Since their mainnet launch in October 2025, HIP-3 markets have been the fastest-growing segment of Hyperliquid. Trade[XYZ], the largest HIP-3 deployer, has listed over 100 markets across equities, indices, commodities, FX, and pre-IPO companies. Trade[XYZ] markets now average ~$3-4B in 24h volume.',
          'HIP-3 markets have also drawn institutional recognition. In March 2026, S&P Dow Jones Indices licensed the S&P 500 to Trade[XYZ] for its first officially licensed perpetual contract. 24/7 oil perps trading on Hyperliquid has been covered by the <a href="https://www.wsj.com/finance/commodities-futures/oil-futures-perpetual-contracts-d5496e5a" target="_blank" rel="noopener noreferrer">Wall Street Journal</a> and <a href="https://www.bloomberg.com/news/articles/2026-03-09/oil-trades-are-booming-on-24-7-crypto-exchange-hyperliquid" target="_blank" rel="noopener noreferrer">Bloomberg</a>.',
        ],
      },
      {
        id: 'hyperliquid-as-infrastructure',
        title: 'Hyperliquid as infrastructure',
        paragraphs: [
          'HIP-3 separates functions that have traditionally been bundled inside a single exchange. Deployers design and launch markets; the protocol provides neutral matching, clearing, and settlement. Trading infrastructure that was historically built and licensed at a premium becomes a public utility. Deployers, interfaces, and even registered exchanges can plug into the protocol and inherit institutional-grade execution and liquidity from day one.',
          'The result is permissionless market creation without sacrificing quality. Deployers compete on market design and distribution rather than rebuilding infrastructure. Users access every market through one unified account and API. Assets and hours that traditional market structure has left unserved trade transparently onchain. Similar to builder codes, HIP-3 markets show how Hyperliquid serves as the infrastructure to house all finance.',
        ],
      },
    ],
  },
  {
    slug: 'valr',
    title: 'Centralized exchange VALR uses Hyperliquid as infrastructure layer',
    tag: 'Ecosystem',
    date: 'Jul 2026',
    datetime: '2026-07-02',
    image: 'aFT7zmRA4yZCAQFAQUoLtUt79p4.png',
    sections: [
      {
        id: 'valr-integrates-hyperliquid',
        title: 'VALR integrates Hyperliquid',
        paragraphs: [
          'VALR, Africa’s largest crypto exchange by trading volume, is using Hyperliquid as the onchain infrastructure layer to bring perpetuals to its users.',
          'This marks the first time a centralized exchange has integrated Hyperliquid directly. VALR previously offered perps trading on its own backend. It replaced that infrastructure entirely with Hyperliquid, because it believed doing so would create a better experience for its users. By building on Hyperliquid, VALR can focus on the interface and experience its users trust. Users benefit from Hyperliquid’s deep liquidity and onchain transparency without ever leaving the VALR platform.',
        ],
      },
      {
        id: 'powered-by-builder-codes',
        title: 'Powered by builder codes',
        paragraphs: [
          'The integration is made possible by builder codes. Builder codes allow any application to tap into Hyperliquid’s liquidity and charge fees on a per order basis without developing the backend. Similar to AWS for cloud infrastructure, builders own their users, while Hyperliquid provides the underlying liquidity and execution.',
          'By using builder codes, builders compete on distribution and user experience instead of technical infrastructure, while liquidity concentrates in one transparent onchain venue.',
          'See below an interview with VALR’s CEO on the integration:',
        ],
      },
    ],
    media: {
      type: 'youtube',
      id: '7FxR2AfQESI',
      badge: 'Podcast',
      title: 'The VALR Podcast',
      subtitle: 'with Farzam Ehsani & Jeff Yan',
    },
  },
  {
    slug: 'portfolio-margin',
    title: 'Portfolio margin',
    tag: 'Product Update',
    date: 'Dec 2025',
    datetime: '2025-12-23',
    image: 'e1VQOaswkqDbvvAUZip6JUbSI.png',
    sections: [],
    paragraphs: [
      'Portfolio margin unifies all trading into a single account balance for capital efficiency. Users can trade without selling their collateral, and all borrowable assets not actively used for trading automatically earn yield.',
      'Users can use BTC and HYPE as collateral to borrow USDC and USDT to trade spot, perps, and outcomes. For example, a user could hold only HYPE and buy ETH on the ETH/USDC book. On the supply side, users can supply eligible quote assets (USDC and USDT) for others to borrow and earn yield. Borrowers pay and idle suppliers earn hourly according to the same utilization rate.',
      'Portfolio margin unlocks functionality such as the carry trade where a spot balance is offset by a short perps position, collateralized by the spot balance. Spot and perp pnl offset each other, protecting against liquidation on the perp position. The result is a wider hedged price range with no trading cost to rebalance.',
    ],
  },
  {
    slug: 'aqav2',
    title: 'Aligned Quote Assets v2 (AQAv2)',
    tag: 'Product Update',
    date: 'May 2026',
    datetime: '2026-05-14',
    image: '6eOA0YljXxqMAmYzuzoHBX6OC8s.png',
    sections: [
      {
        id: 'aqav2-spec',
        title: 'AQAv2 spec',
        paragraphs: [
          'Based on user and deployer feedback, the Aligned Quote Asset v2 (AQAv2) spec extends the designation of “aligned quote asset” to stablecoins that are not exclusive to Hyperliquid. Under AQAv2, stablecoin deployers share the vast majority of reserve yield revenue on their Hyperliquid supply with the protocol.',
          'AQAv2 introduces two roles: a technical deployer and a treasury deployer. The treasury deployer designates a treasury address that shares 100% of the AQA rate, the cost-adjusted onchain reference rate oracle, with the protocol. This is twice the revenue share of the original AQA spec. The treasury deployer stakes 500k HYPE, which is slashable if the treasury address does not maintain sufficient balance for onchain revenue to be deducted. The technical deployer also stakes 500k HYPE and is responsible for reliable mint, redemption, and cross-chain transfer infrastructure for the aligned quote asset. The linked HyperEVM contract that connects to HyperCore rebalances with the treasury address. The HyperEVM balance corresponding to minted HyperCore tokens is held in a 9:1 ratio between the treasury address and the technical deployer’s linked EVM contract address.',
        ],
      },
      {
        id: 'usdc',
        title: 'USDC',
        paragraphs: [
          'Coinbase activated AQAv2 on USDC as the treasury deployer, with Circle serving as the technical deployer responsible for CCTP and native cross-chain infrastructure. Both staked 500k HYPE to activate AQAv2. With Coinbase sharing the vast majority of reserve yield revenue with the protocol, USDC will become the most aligned stablecoin on Hyperliquid. User and builder feedback has been consistent: fragmentation leads to a degraded experience. The community no longer needs to choose between liquidity and protocol alignment.',
        ],
      },
    ],
  },
]

export function getNewsArticle(slug) {
  return newsArticles.find((item) => item.slug === slug) || null
}
