<template>
  <div class="docs">
    <header class="top">
      <RouterLink class="brand" to="/docs">
        <span class="mark" aria-hidden="true"></span>
        Hyperliquid Docs
      </RouterLink>
      <button type="button" class="menu" @click="navOpen = !navOpen">
        {{ navOpen ? 'Close' : 'Menu' }}
      </button>
      <label class="search">
        <input v-model="query" type="search" placeholder="Search..." />
        <kbd>Ctrl K</kbd>
      </label>
    </header>

    <nav class="tabs">
      <button type="button" :class="{ on: tab === 'docs' }" @click="selectTab('docs')">Hyperliquid Docs</button>
      <button type="button" :class="{ on: tab === 'tools' }" @click="selectTab('tools')">Builder Tools</button>
      <button type="button" :class="{ on: tab === 'support' }" @click="selectTab('support')">Support</button>
    </nav>

    <div class="frame">
      <aside class="side" :class="{ open: navOpen }">
        <template v-for="(group, index) in visibleGroups" :key="gid(group)">
          <p v-if="group.section && visibleGroups[index - 1]?.section !== group.section" class="side-label">{{
            group.section }}</p>
          <section class="group">
            <div class="group-head" @click="onGroupHead(group)">
              <button type="button" class="group-title" :class="{ on: groupOn(group) }">
                {{ group.title }}
              </button>
              <button type="button" class="chevron" :aria-label="group.title">
                <i :class="{ shut: !open[gid(group)] }"></i>
              </button>
            </div>
            <div v-show="open[gid(group)] && childrenOf(group).length" class="group-links">
              <template v-for="item in childrenOf(group)" :key="item.slug">
                <div v-if="item.children" class="nested">
                  <div class="nested-head">
                    <RouterLink :to="`/docs/${item.slug}`" :class="{ on: item.slug === slug }" @click="navOpen = false">
                      {{ item.title }}
                    </RouterLink>
                    <button type="button" class="chevron" :aria-label="item.title" @click="toggle(item.slug)">
                      <i :class="{ shut: !open[item.slug] }"></i>
                    </button>
                  </div>
                  <div v-show="open[item.slug] || query.trim()" class="nested-links">
                    <RouterLink v-for="child in item.children" :key="child.slug" :to="`/docs/${child.slug}`"
                      :class="{ on: child.slug === slug }" @click="navOpen = false">
                      {{ child.title }}
                    </RouterLink>
                  </div>
                </div>
                <RouterLink v-else :to="`/docs/${item.slug}`" :class="{ on: item.slug === slug }"
                  @click="navOpen = false">
                  {{ item.title }}
                </RouterLink>
              </template>
            </div>
          </section>
        </template>
        <p v-if="!visibleGroups.length" class="empty">No matching pages.</p>
        <p class="powered">Documentation</p>
      </aside>

      <article class="sheet">
        <div class="sheet-bar">
          <p class="crumbs">
            <RouterLink to="/docs">Hyperliquid Docs</RouterLink>
            <template v-for="item in crumbs" :key="item.slug">
              <span>/</span>
              <RouterLink :to="`/docs/${item.slug}`">{{ item.title }}</RouterLink>
            </template>
          </p>
          <button type="button" @click="copyPage">{{ copied ? 'Copied' : 'Copy' }}</button>
        </div>
        <h1>{{ page.title }}</h1>
        <p v-if="page.kicker" class="kicker">{{ page.kicker }}</p>
        <div v-if="page.index" class="card-grid">
          <RouterLink v-for="card in childCards" :key="card.slug" :to="`/docs/${card.slug}`">
            <span>{{ card.title }}</span>
            <i aria-hidden="true"></i>
          </RouterLink>
        </div>
        <div class="blocks">
          <section v-for="block in page.blocks" :key="block.id" :id="block.id">
            <h2 v-if="block.heading && block.level !== 3" :class="{ 'section-label': block.toc === 'label' }">{{ block.heading }}</h2>
            <h3 v-else-if="block.heading">{{ block.heading }}</h3>
            <p v-for="(para, index) in block.paragraphs || []" :key="`p${index}`">
              <template v-for="(part, partIndex) in parts(para)" :key="partIndex">
                <code v-if="part.code">{{ part.text }}</code>
                <strong v-else-if="part.bold">{{ part.text }}</strong>
                <a v-else-if="part.href" :href="part.href" :target="part.href.startsWith('http') ? '_blank' : undefined"
                  :rel="part.href.startsWith('http') ? 'noopener' : undefined">{{ part.text }}</a>
                <template v-else>{{ part.text }}</template>
              </template>
            </p>
            <ul v-if="block.items" :class="{ plain: block.plainList }">
              <li v-for="(item, index) in block.items" :key="`i${index}`">
                <template v-for="(part, partIndex) in parts(item.text || item)" :key="partIndex">
                  <code v-if="part.code">{{ part.text }}</code>
                  <strong v-else-if="part.bold">{{ part.text }}</strong>
                  <a v-else-if="part.href" :href="part.href"
                    :target="part.href.startsWith('http') ? '_blank' : undefined"
                    :rel="part.href.startsWith('http') ? 'noopener' : undefined">{{ part.text }}</a>
                  <template v-else>{{ part.text }}</template>
                </template>
                <ul v-if="item.items">
                  <li v-for="(child, childIndex) in item.items" :key="childIndex">
                    <template v-for="(part, partIndex) in parts(child.text || child)" :key="partIndex">
                      <code v-if="part.code">{{ part.text }}</code>
                      <strong v-else-if="part.bold">{{ part.text }}</strong>
                      <a v-else-if="part.href" :href="part.href"
                        :target="part.href.startsWith('http') ? '_blank' : undefined"
                        :rel="part.href.startsWith('http') ? 'noopener' : undefined">{{ part.text }}</a>
                      <template v-else>{{ part.text }}</template>
                    </template>
                    <pre v-if="child.code" class="note-code">{{ child.code }}</pre>
                  </li>
                </ul>
              </li>
            </ul>
            <ol v-if="block.steps" :start="block.start || 1">
              <li v-for="(step, index) in block.steps" :key="`s${index}`">
                <template v-for="(part, partIndex) in parts(step.text || step)" :key="partIndex">
                  <code v-if="part.code">{{ part.text }}</code>
                  <strong v-else-if="part.bold">{{ part.text }}</strong>
                  <a v-else-if="part.href" :href="part.href"
                    :target="part.href.startsWith('http') ? '_blank' : undefined"
                    :rel="part.href.startsWith('http') ? 'noopener' : undefined">{{ part.text }}</a>
                  <template v-else>{{ part.text }}</template>
                </template>
                <ul v-if="step.items">
                  <li v-for="(item, itemIndex) in step.items" :key="itemIndex">
                    <template v-for="(part, partIndex) in parts(item)" :key="partIndex">
                      <code v-if="part.code">{{ part.text }}</code>
                      <strong v-else-if="part.bold">{{ part.text }}</strong>
                      <a v-else-if="part.href" :href="part.href"
                        :target="part.href.startsWith('http') ? '_blank' : undefined"
                        :rel="part.href.startsWith('http') ? 'noopener' : undefined">{{ part.text }}</a>
                      <template v-else>{{ part.text }}</template>
                    </template>
                  </li>
                </ul>
                <ol v-if="step.steps">
                  <li v-for="(child, childIndex) in step.steps" :key="childIndex">
                    <template v-for="(part, partIndex) in parts(child.text || child)" :key="partIndex">
                      <code v-if="part.code">{{ part.text }}</code>
                      <strong v-else-if="part.bold">{{ part.text }}</strong>
                      <a v-else-if="part.href" :href="part.href"
                        :target="part.href.startsWith('http') ? '_blank' : undefined"
                        :rel="part.href.startsWith('http') ? 'noopener' : undefined">{{ part.text }}</a>
                      <template v-else>{{ part.text }}</template>
                    </template>
                    <ol v-if="child.steps">
                      <li v-for="(leaf, leafIndex) in child.steps" :key="leafIndex">
                        <template v-for="(part, partIndex) in parts(leaf.text || leaf)" :key="partIndex">
                          <code v-if="part.code">{{ part.text }}</code>
                          <strong v-else-if="part.bold">{{ part.text }}</strong>
                          <a v-else-if="part.href" :href="part.href"
                            :target="part.href.startsWith('http') ? '_blank' : undefined"
                            :rel="part.href.startsWith('http') ? 'noopener' : undefined">{{ part.text }}</a>
                          <template v-else>{{ part.text }}</template>
                        </template>
                      </li>
                    </ol>
                  </li>
                </ol>
              </li>
            </ol>
            <div v-if="block.code" class="code-wrap">
              <button type="button" class="code-copy" @click="copyCode(block)">{{ copiedCode === block.id ? 'Copied' :
                'Copy'
                }}</button>
              <pre class="code-block"><code v-if="block.plain">{{ block.code }}</code><code v-else><span v-for="(token, tokenIndex) in highlight(block.code)" :key="tokenIndex"
              :class="token.kind">{{ token.text }}</span></code></pre>
            </div>
            <div v-if="block.fields" class="spec" :class="{ 'with-figure': block.image && docsImages[block.image] }">
              <div>
                <div v-for="field in block.fields" :key="field.label" class="spec-row">
                  <p>
                    <strong>{{ field.label }}:</strong>
                    <a v-if="field.href" :href="field.href" target="_blank" rel="noopener">{{ field.value }}</a>
                    <template v-else-if="field.value"> {{ field.value }}</template>
                  </p>
                  <ol v-if="field.items">
                    <li v-for="item in field.items" :key="item">
                      <a :href="item" target="_blank" rel="noopener">{{ item }}</a>
                    </li>
                  </ol>
                </div>
              </div>
              <img v-if="block.image && docsImages[block.image]" class="figure" :src="docsImages[block.image]" alt="" />
            </div>
            <img v-else-if="block.image && docsImages[block.image]" class="figure" :class="{ center: block.center }"
              :src="docsImages[block.image]" alt="" />
            <div v-if="block.table" class="fee-table">
              <label v-if="block.table.search" class="table-search">
                <input v-model="tableQuery[block.id]" type="search" placeholder="Search" />
              </label>
              <div class="table-scroll">
                <table :class="{ grouped: block.table.groups, spec: block.table.spec }">
                  <thead v-if="block.table.columns.some((col) => col)">
                    <tr v-if="block.table.groups">
                      <th v-for="(group, groupIndex) in block.table.groups" :key="groupIndex"
                        :class="{ blank: !group.label }" :colspan="group.span">{{ group.label }}</th>
                    </tr>
                    <tr>
                      <th v-for="(col, colIndex) in block.table.columns" :key="colIndex">{{ col }}</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr v-for="(row, rowIndex) in filteredRows(block)" :key="rowIndex">
                      <td v-for="(cell, cellIndex) in row" :key="cellIndex">{{ cell }}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
        <img v-if="page.card" class="stack-card" :src="stackImage" alt="The Hyperliquid Stack" />
        <section v-if="page.footnotes" id="footnotes" class="footnotes">
          <h2>Footnotes</h2>
          <ol>
            <li v-for="note in page.footnotes" :key="note">{{ note }}</li>
          </ol>
        </section>
        <nav v-if="prevPage || nextPage" class="pager" :class="{ single: !prevPage || !nextPage }">
          <RouterLink v-if="prevPage" class="prev" :to="`/docs/${prevPage.slug}`">
            <span>Previous</span>
            <strong>{{ prevPage.title }}</strong>
          </RouterLink>
          <RouterLink v-if="nextPage" class="next" :to="`/docs/${nextPage.slug}`">
            <span>Next</span>
            <strong>{{ nextPage.title }}</strong>
          </RouterLink>
        </nav>
        <p class="updated">Last updated December 2026</p>
      </article>

      <aside class="toc">
        <template v-if="tocBlocks.length">
          <p>On this page</p>
          <template v-for="block in tocBlocks" :key="block.id">
            <span v-if="block.toc === 'label'" class="toc-label">{{ block.heading }}</span>
            <a v-else :href="`#${block.id}`" :class="{ sub: block.level === 3 }">{{ block.heading }}</a>
          </template>
        </template>
      </aside>
    </div>
  </div>
</template>

<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const images = import.meta.glob('../assets/images/*.{png,webp,svg,gif,jpg,jpeg}', { eager: true, import: 'default' })
const stackImage = images['../assets/images/hyperliquid-stack.webp']
const docsImages = {
  'add-network': images['../assets/images/docs-add-network.png'],
  'transfer-hype': images['../assets/images/docs-transfer-hype.png'],
  'evm-transfer': images['../assets/images/docs-evm-transfer.png'],
}

const route = useRoute()
const router = useRouter()

onMounted(() => {
  document.documentElement.classList.add('docs-scroll')
})
onUnmounted(() => {
  document.documentElement.classList.remove('docs-scroll')
})
const query = ref('')
const tab = ref('docs')
const navOpen = ref(false)
const copied = ref(false)
const copiedCode = ref('')
const tableQuery = reactive({})
const slug = computed(() => route.params.slug || 'about')

const library = {
  docs: [
    {
      title: 'About Hyperliquid',
      items: [
        {
          slug: 'about',
          title: 'About Hyperliquid',
          blocks: [
            {
              id: 'what',
              heading: 'What is Hyperliquid?',
              paragraphs: [
                'Hyperliquid is a performant blockchain built with the vision of a fully onchain open financial system. Liquidity, user applications, and trading activity synergize on a unified platform that will ultimately house all of finance.',
              ],
            },
            {
              id: 'overview',
              heading: 'Technical overview',
              paragraphs: [
                'Hyperliquid is a layer one blockchain (L1) written and optimized from first principles.',
                'Hyperliquid uses a custom consensus algorithm called HyperBFT inspired by HotStuff and its successors. Both the algorithm and networking stack are optimized from the ground up to support the unique demands of the L1.',
                'Hyperliquid state execution is split into two broad components: HyperCore and the HyperEVM. HyperCore includes fully onchain perpetual futures and spot order books. Every order, cancel, trade, and liquidation happens transparently with one-block finality inherited from HyperBFT. HyperCore currently supports 200k orders / second, with throughput constantly improving as the node software is further optimized.',
                'The HyperEVM brings the familiar general-purpose smart contract platform pioneered by Ethereum to the Hyperliquid blockchain. With the HyperEVM, the performant liquidity and financial primitives of HyperCore are available as permissionless building blocks for all users and builders. See the HyperEVM documentation section for more technical details.',
              ],
            },
          ],
          card: 'The Hyperliquid Stack',
        },
        {
          slug: 'non-crypto',
          title: 'Hyperliquid 101 for non-crypto audiences',
          blocks: [
            {
              id: 'intro',
              paragraphs: [
                'Hyperliquid is a blockchain built for financial markets. A wallet is the account: it signs each action, and the chain keeps the record, so a trade does not sit in a private database.',
                'Most activity is perpetual futures and spot. A perpetual follows a reference price and does not expire, so a position does not have to be rolled into a later contract.¹ The HYPE token is used to stake with validators and can lower trading fees.',
                'Applications can sit on the same liquidity. A team can ship a wallet, a trading screen, or another market, and route orders to the chain instead of building a separate exchange. That activity also covers borrowing, lending, and new contracts, not only the main order book.²',
                'A few properties follow from recording the market on a public chain:',
              ],
              items: [
                'Transparency: orders, trades, and liquidations are on a public ledger, so anyone can check them.',
                'Open access: building an application does not require approval from a central operator.',
                'Resilience: an independent set of validators produces blocks. One operator cannot rewrite a confirmed trade.',
                'Performance: the trading layer is built to accept up to 200,000 orders per second.',
              ],
            },
            {
              id: 'development',
              paragraphs: [
                'Hyperliquid Labs leads core development, with other teams contributing to the chain and the surrounding apps. The project describes its funding as internal rather than from outside investors, so later changes are not tied to a prior set of outside obligations.',
              ],
            },
          ],
          footnotes: [
            'A perpetual is a derivative with no expiry date. Profit and loss are settled in the contract itself, so there is no physical delivery and no need to roll into the next month.',
            'Builder codes let an app attach its own fee when it routes orders. See https://www.flowscan.xyz/builders.',
          ],
        },
        {
          slug: 'contributors',
          title: 'Core contributors',
          blocks: [
            {
              id: 'team',
              paragraphs: [
                'Hyperliquid Labs is the core team behind the protocol. The work is led by Jeff and iliensinc, with other contributors who come from trading and from engineering.',
                'The group started in proprietary crypto trading and later moved into onchain markets. Earlier decentralized exchanges were difficult to use and still depended on centralized intermediaries, so the team set out to run an order book on the chain itself.',
                'Building that kind of chain takes trading experience and low-level engineering together. Questions and feedback go to the [Discord server](https://discord.gg/hyperliquid).',
                'Hyperliquid Labs is self-funded. The team can choose what to build without a commitment to outside capital.',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Onboarding',
      items: [
        {
          slug: 'onboarding',
          title: 'Onboarding',
          index: true,
          blocks: [],
        },
        {
          slug: 'start-trading',
          title: 'How to start trading',
          blocks: [
            {
              id: 'need',
              heading: 'What do I need to trade on Hyperliquid?',
              paragraphs: [
                'You can trade with a normal EVM wallet, or by signing in with an email address.',
                'A wallet setup needs two things:',
              ],
              steps: [
                {
                  text: 'An EVM wallet',
                  items: [
                    'If you do not have one yet, install [Rabby](https://rabby.io/), MetaMask, WalletConnect, or Coinbase Wallet and create a wallet.',
                    'Install the browser extension first, then create a new wallet in that extension.',
                    'The wallet shows a secret recovery phrase. Anyone with that phrase can move the funds. Write it down offline and do not share it.',
                  ],
                },
                {
                  text: 'Collateral',
                  items: [
                    'USDC and ETH can be deposited directly.',
                    'BTC, ETH, SOL, and other supported assets can be sent from their own networks and sold for USDC on Hyperliquid.',
                  ],
                },
              ],
            },
            {
              id: 'onboard',
              heading: 'How do I onboard to Hyperliquid?',
              paragraphs: [
                'You can use the web app or a wallet you already have:',
              ],
              items: [
                '[MetaMask](https://metamask.io/) (iOS, Android, browser)',
                '[Phantom](https://phantom.com/) (browser, iOS, Android)',
                '[app.hyperliquid.xyz](https://app.hyperliquid.xyz/) (web)',
              ],
            },
            {
              id: 'email',
              paragraphs: ['If you sign in with email on app.hyperliquid.xyz:'],
              steps: [
                'Press Connect, enter your email, and submit. A 6-digit code arrives in that inbox. Enter the code to finish signing in.',
                {
                  text: 'Open Deposit. From there you can fund the account.',
                  items: [
                    'Send USDC on Arbitrum, Ethereum, or Base to the deposit address, or scan the QR code. It arrives as USDC on HyperCore.',
                    'You can also send BTC on Bitcoin, ETH on Ethereum, SOL and other listed assets on Solana, AVAX on Avalanche, or ZEC on Zcash.',
                  ],
                },
              ],
            },
            {
              id: 'wallet',
              paragraphs: ['If you connect a wallet on app.hyperliquid.xyz:'],
              steps: [
                'Press Connect and approve the prompt in the wallet extension.',
                'Press Enable Trading and sign the request. This signature does not charge gas.',
                {
                  text: 'Deposit USDC from Arbitrum, BTC from Bitcoin, or another supported asset, then confirm.',
                  items: [
                    'For USDC, enter the amount and press Deposit.',
                    'For other assets, the deposit arrives as a spot balance. Sell that balance for USDC if you want to trade perpetuals.',
                  ],
                },
                'You can place a trade.',
              ],
            },
            {
              id: 'perps',
              heading: 'How do I trade perpetuals on Hyperliquid?',
              paragraphs: [
                'A perpetual uses USDC as collateral. You take a long or short position instead of buying the token on the spot market.',
              ],
              steps: [
                'Choose the token you want a position in.',
                'Choose long if you expect the price to rise, or short if you expect it to fall.',
                'Set the size. Position size is the collateral you commit multiplied by the leverage you pick.',
                'Press Place Order and confirm. The app can remember that confirmation so later orders skip the extra prompt.',
              ],
            },
            {
              id: 'get-usdc',
              heading: 'How do I get USDC onto Hyperliquid?',
              steps: [
                'Many exchanges and bridges can withdraw directly to Hyperliquid, either to HyperCore or to HyperEVM.',
                'USDC can also move from another chain with CCTP. You need USDC and that chain’s gas token on the source chain. The Hyperliquid deposit itself does not charge gas.',
                {
                  text: 'Arbitrum is a common place to receive USDC when an exchange cannot withdraw directly.',
                  items: [
                    'Bridges that can move funds onto Arbitrum include [Arbitrum](https://bridge.arbitrum.io/), [deBridge](https://app.debridge.finance/), [Mayan](https://swap.mayan.finance/), [Across](https://app.across.to/bridge/), [Router Nitro](https://routernitro.com/swap), [Jumper](https://jumper.exchange/), [Synapse](https://synapseprotocol.com/), and [Relay](https://relay.link/bridge).',
                    'You can also withdraw USDC to Arbitrum from the exchange itself.',
                    'Once ETH and USDC are on Arbitrum, deposit from the [trading app](https://app.hyperliquid.xyz/trade).',
                  ],
                },
              ],
            },
            {
              id: 'withdraw',
              heading: 'How do I withdraw USDC from Hyperliquid?',
              steps: [
                'On the [trade page](https://app.hyperliquid.xyz/trade), open Withdraw.',
                'Choose the destination chain and confirm. A small gas fee can apply.',
              ],
            },
          ],
        },
        {
          slug: 'use-hyperevm',
          title: 'How to use the HyperEVM',
          blocks: [
            { id: 'users', heading: 'For users:', toc: 'label' },
            {
              id: 'add-wallet',
              heading: 'How do I add the HyperEVM to my wallet extension?',
              paragraphs: [
                'Add the network with [Chainlist](https://chainlist.org/chain/999), or enter it yourself. In the wallet, choose Add Custom Network and use the values below.',
              ],
              fields: [
                { label: 'Chain ID', value: '999' },
                { label: 'Network name', value: 'Hyperliquid' },
                { label: 'RPC URL', value: 'https://rpc.hyperliquid.xyz/evm', href: 'https://rpc.hyperliquid.xyz/evm' },
                { label: 'Block explorer URL (optional)', items: ['https://hyperevmscan.io/', 'https://www.hypurrscan.com/'] },
                { label: 'Currency symbol', value: 'HYPE' },
              ],
              image: 'add-network',
            },
            {
              id: 'move',
              heading: 'How do I move assets to and from the HyperEVM?',
              paragraphs: [
                'HYPE can move from a HyperCore spot balance to the HyperEVM and back. On the Trade or Portfolio page, open Transfer to/from EVM in the balances table. The Portfolio page also has EVM ↔ Core Transfer at the top.',
                'The same HYPE transfer can be sent to 0x2222222222222222222222222222222222222222, from spot or from the HyperEVM. That address takes HYPE only. Any other asset sent there is lost. Each spot asset has its own transfer address.',
                'Moving HYPE from the HyperEVM to spot pays the gas in HYPE on the HyperEVM. Moving HYPE from spot to the HyperEVM pays the gas in HYPE on HyperCore spot.',
              ],
              image: 'evm-transfer',
              center: true,
            },
            {
              id: 'what',
              heading: 'What can I do on the HyperEVM?',
              paragraphs: [
                'Teams are building apps and tools on the HyperEVM. Lists of new releases: [https://www.hypurr.co/ecosystem-projects](https://www.hypurr.co/ecosystem-projects), [https://data.asxn.xyz/dashboard/hyperliquid-ecosystem](https://data.asxn.xyz/dashboard/hyperliquid-ecosystem), [https://hl.eco](https://hl.eco/), and the HyperEVM ecosystem channel in [https://discord.gg/hyperliquid](https://discord.gg/hyperliquid).',
              ],
            },
            {
              id: 'interact',
              heading: 'How does the HyperEVM interact with the rest of the Hyperliquid blockchain?',
              paragraphs: [
                'HyperCore and the HyperEVM are one state. Perpetuals, spot, order books, and the other trading features sit beside contract state, and HyperBFT orders all of it. An application can lend, trade, or pay yield, and it can read the order book directly, so an onchain app can offer an order-book market without a bridge. Its token can be listed for trading without permission, and that trading settles on the same chain.',
              ],
            },
            {
              id: 'gas',
              heading: 'Why does gas spike?',
              paragraphs: [
                'The trading path is built for high throughput. HyperEVM opened with a lower limit on purpose. The two sides share state, so giving contracts too much bandwidth at the start would crowd out trading. That limit is raised over time.',
                'The fee rises when more transactions want room in a block than the block has. HyperEVM uses the same base fee and priority fee as Ethereum and many layer-2 networks. See [EIP-1559](https://github.com/ethereum/EIPs/blob/master/EIPS/eip-1559.md).',
              ],
            },
            {
              id: 'cex',
              heading: 'Can I send HYPE on the HyperEVM to a centralized exchange?',
              paragraphs: [
                'Only after you confirm that the exchange deposits HYPE on the HyperEVM. HyperEVM is one part of the chain. HyperCore, where perpetuals, spot, and the other trading balances live, is a different part of the same chain. Some exchanges accept HYPE from the HyperCore spot balance and do not accept HYPE from the HyperEVM. Send a small test first.',
              ],
            },
            {
              id: 'bridge',
              heading: 'How do I bridge assets to the HyperEVM from another chain?',
              paragraphs: ['There are many different bridges / swaps, including:'],
              items: [
                'Stargate (Powered by LayerZero): [https://stargate.finance/](https://stargate.finance/)',
                'DeBridge: [https://app.debridge.finance/](https://app.debridge.finance/)',
                'Gas.zip: [https://www.gas.zip/](https://www.gas.zip/)',
                'Jumper: [https://jumper.exchange/](https://jumper.exchange/)',
                'Cortex for HYPE: [https://cortexprotocol.com/agent?q=buy%20hype](https://cortexprotocol.com/agent?q=buy%20hype)',
                'Garden for BTC: [https://app.garden.finance/](https://app.garden.finance/)',
                'Mintify for ETH: [https://mintify.xyz/crypto](https://mintify.xyz/crypto)',
                'USDT0 for USDT0: [https://usdt0.to/transfer](https://usdt0.to/transfer)',
                'Stargate for USDe: [https://stargate.finance/bridge?srcChain=ethereum&srcToken=0x4c9EDD5852cd905f086C759E8383e09bff1E68B3&dstChain=hyperliquid&dstToken=0x5d3a1Ff2b6BAb83b63cd9AD0787074081a52f34](https://stargate.finance/bridge?srcChain=ethereum&srcToken=0x4c9EDD5852cd905f086C759E8383e09bff1E68B3&dstChain=hyperliquid&dstToken=0x5d3a1Ff2b6BAb83b63cd9AD0787074081a52f34)',
              ],
            },
            { id: 'builders', heading: 'For builders:', toc: 'label' },
            {
              id: 'build',
              heading: 'What can I build on the HyperEVM?',
              paragraphs: [
                'Any application from other chains can already be built with the limited launch. The HyperEVM is a fully functional EVM of its own. Other features live on testnet will gradually roll out to mainnet.',
              ],
            },
            {
              id: 'rpc',
              heading: 'How do I set up an RPC? What RPCs are available?',
              paragraphs: [
                'There is one rpc hosted at rpc.hyperliquid.xyz/evm. Other builders are launching their own as well. Users may run a node, but it is not a requirement to serve an RPC, as all data is uploaded real-time to S3. See Python SDK for an example: https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/examples/evm_block_indexer.py.'
              ],
            },
            {
              id: 'get-gas',
              heading: 'How do I get gas on the HyperEVM?',
              paragraphs: [
                'The native token, HYPE, is the gas token on the HyperEVM. You can buy HYPE with USDC on Hyperliquid and then transfer from HyperCore to the HyperEVM. You can also use the bridges mentioned in  [How do I bridge assets to the HyperEVM from another chain?](#bridge)',
              ],
            },
            {
              id: 'version',
              heading: 'What version of the EVM is the HyperEVM based on?',
              paragraphs: ['Cancun, without blobs.'],
            },
            {
              id: 'diff',
              heading: 'What is the difference between the HyperEVM and other EVMs, like Ethereum?',
              paragraphs: [
                'Functionality is largely the same, which makes it easy to build similar tooling and applications. The main differences are:',
              ],
              steps: [
                'Dual block system: fast small blocks and slow big blocks.',
                'Interactions with HyperCore: allowing HyperEVM users to access the order book liquidity, etc.',
              ],
            },
          ],
        },
        {
          slug: 'stake-hype',
          title: 'How to stake HYPE',
          blocks: [
            {
              id: 'where',
              paragraphs: ['You can use different websites to stake HYPE on HyperCore, including:'],
              items: [
                '[https://app.hyperliquid.xyz/staking/](https://app.hyperliquid.xyz/staking/)',
                '[https://stake.nansen.ai/stake/hyperliquid](https://stake.nansen.ai/stake/hyperliquid)',
                '[https://app.validao.xyz/stake/hyperliquid](https://app.validao.xyz/stake/hyperliquid)',
                '[https://hypurrscan.io/staking](https://hypurrscan.io/staking)',
              ],
            },
            {
              id: 'steps',
              steps: [
                'You will need HYPE in your Spot Balance on HyperCore. If you have HYPE on the HyperEVM, you would need to [transfer it from the HyperEVM](/docs/use-hyperevm#move) to HyperCore.',
                'Transfer HYPE from your Spot Balance to your Staking Balance.',
              ],
            },
            {
              id: 'transfer-figure',
              image: 'transfer-hype',
              center: true,
            },
            {
              id: 'validator',
              start: 3,
              steps: [
                'Choose a validator to stake to. Staking to a validator has a 1 day lockup.',
              ],
            },
            {
              id: 'unstake',
              paragraphs: ['To unstake, follow the same process in reverse:'],
              steps: [
                'Unstake from a validator.',
                'Transfer from your Staking Balance to your Spot Balance. This takes 7 days.',
                'After 7 days, the HYPE will appear in your Spot Balance.',
              ],
            },
            {
              id: 'more',
              paragraphs: ['For further questions, you can refer to the [Staking](/docs/staking) section.'],
            },
          ],
        },
        {
          slug: 'mobile-qr',
          title: 'Connect mobile via QR code',
          blocks: [
            {
              id: 'steps',
              steps: [
                'Connect the wallet extension, such as Rabby or MetaMask, on the desktop browser.',
                'On the phone, press Connect and choose Link Desktop Wallet. Allow the camera and scan the QR code.',
                'On the desktop, press the mobile-link icon at the top right of the navigation bar and sign the prompt. A QR code appears in the extension.',
                'Scan that QR code with the phone.',
              ],
            },
          ],
        },
        {
          slug: 'export-wallet',
          title: 'Export your email wallet',
          blocks: [
            {
              id: 'steps',
              paragraphs: ['If you accidentally send an unsupported asset to your defi wallet:'],
              steps: [
                'Make sure you are logged in with the same email address',
                'Click "Export Email Wallet" in the settings dropdown in the navigation bar',
                'Follow the steps in the pop-up to copy your private key',
                'Import your private key into the wallet extension of your choice (e.g., [https://support.rabby.io/en/articles/14120234-getting-started-with-rabby-extension#h_be51e8edb6](https://support.rabby.io/en/articles/14120234-getting-started-with-rabby-extension#h_be51e8edb6))',
              ],
            },
          ],
        },
        {
          slug: 'testnet',
          title: 'Testnet faucet',
          blocks: [
            {
              id: 'faucet',
              paragraphs: [
                'To use the testnet faucet, you need to have deposited on mainnet with the same address. Users who have deposited on mainnet may then receive 1,000 mock USDC for testnet use:',
                '[https://app.hyperliquid-testnet.xyz/drip](https://app.hyperliquid-testnet.xyz/drip)',
                'If you are using an email login, Privy generates a different wallet address for mainnet and testnet. You can [Export your email wallet](/docs/export-wallet) from mainnet, import it into a wallet extension (e.g., [Rabby](https://rabby.io/)), and connect it to testnet.',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'HyperCore',
      items: [
        {
          slug: 'hypercore',
          title: 'HyperCore',
          index: true,
          blocks: [],
        },
        {
          slug: 'hypercore-overview',
          title: 'Overview',
          blocks: [
            {
              id: 'consensus',
              heading: 'Consensus',
              paragraphs: [
                'Hyperliquid is secured by HyperBFT, a variant of HotStuff consensus. Like most proof-of-stake chains, blocks are produced by validators in proportion to the native token staked to each validator. '
              ],
            },
            {
              id: 'execution',
              heading: 'Execution',
              paragraphs: [
                'The Hyperliquid state consists of HyperCore and the general purpose HyperEVM. ',
                'HyperCore includes margin and matching engine state. Importantly, HyperCore does not rely on the crutch of off-chain order books. A core design principle is full decentralization with one consistent order of transactions achieved through HyperBFT consensus. '
              ],
            },
            {
              id: 'latency',
              heading: 'Latency',
              paragraphs: [
                'Consensus currently uses an optimized consensus algorithm called HyperBFT, which is optimized for end-to-end latency. End-to-end latency is measured as duration between sending request and receiving committed response. ',
                'For an order placed from a geographically co-located client, end-to-end latency has a median 0.2 seconds and 99th percentile 0.9 seconds. This performance allows users to port over automated strategies from other crypto venues with minimal changes and gives retail users instant feedback through the UI.'
              ],
            },
            {
              id: 'throughput',
              heading: 'Throughput',
              paragraphs: [
                'Mainnet currently supports approximately 200k orders/sec. The current bottleneck is execution. The consensus algorithm and networking stack can scale to millions of orders per second once the execution can keep up. There are plans to further optimize the execution logic once the need arises. '
              ],
            },
          ],
        },
        {
          slug: 'usdc',
          title: 'USDC',
          blocks: [
            {
              id: 'usdc',
              paragraphs: [
                'USDC is natively minted on the Hyperliquid L1. Circle\'s contracts on HyperEVM can be found here: [https://hyperevmscan.io/token/0xb88339cb7190b77e23db6e890353e22632ba630f](https://hyperevmscan.io/token/0xb88339cb7190b77e23db6e890353e22632ba630f)',
                'See [https://developers.circle.com/cctp/howtos/transfer-usdc-from-arbitrum-to-hypercore](https://developers.circle.com/cctp/howtos/transfer-usdc-from-arbitrum-to-hypercore) for Circle\'s documentation on Arbitrum to HyperCore CCTP transfers.',
                'The legacy Arbitrum bridge holds less than 10% of the USDC supply on HyperCore. The legacy bridge and its logic in relation to the L1 staking have been audited by Zellic. See the [Hyperliquid GitHub repository](https://github.com/hyperliquid-dex) for the full bridge code, and the [Audits](/docs/audits) section for the audit reports.',
              ],
            },
          ],
        },
        {
          slug: 'api-servers',
          title: 'API servers',
          blocks: [
            {
              id: 'api-servers',
              paragraphs: [
                'API servers listen to updates from a node and maintain the blockchain state locally. The API server serves information about this state and also forwards user transactions to the node. The API serves two sources of data: REST and WebSocket. ',
                'When user transactions are sent to an API server, they are forwarded to the connected node, which then gossips the transaction as part of the HyperBFT consensus algorithm. Once the transaction has been included in a committed block on the L1, the API server responds to the original request with the execution response from the L1.'
              ],
            },
          ],
        },
        {
          slug: 'clearinghouse',
          title: 'Clearinghouse',
          blocks: [
            {
              id: 'clearinghouse',
              paragraphs: [
                'The perps clearinghouse is a component of the execution state on HyperCore. It manages the perps margin state for each address, which includes balance and positions. ',
                `Deposits are first credited to an address's cross margin balance. Positions by default are also opened in cross margin mode. Isolated margin is also supported, which allows users to allocate margin towards a specific position, disassociating the liquidation risk of that position from all other positions.`,
                'The spot clearinghouse analogously manages spot user state for each address, including token balances and holds.',
              ],
            },
          ],
        },
        {
          slug: 'oracle',
          title: 'Oracle',
          blocks: [
            {
              id: 'oracle',
              paragraphs: [
                'The validators are responsible for publishing spot oracle prices for each perp asset every 3 seconds. The oracle prices are used to compute funding rates. They are also a component in the mark price which is used for margining, liquidations, and triggering TP/SL orders.',
                'The spot oracle prices are computed by each validator as the weighted median of Binance, OKX, Bybit, Kraken, Kucoin, Gate IO, MEXC, and Hyperliquid spot mid prices for each asset, with weights 3, 2, 2, 1, 1, 1, 1, 1 respectively. Perps on assets which have primary spot liquidity on Hyperliquid (e.g. HYPE) do not include external sources in the oracle until sufficient liquidity is met. Perps on assets that have primary spot liquidity outside of Hyperliquid (e.g. BTC) do not include Hyperliquid spot prices in the oracle.',
                `The final oracle price used by the clearinghouse is the weighted median of each validator's submitted oracle prices, where the validators are weighted by their stake.`,
              ],
            },
          ],
        },
        {
          slug: 'order-book',
          title: 'Order book',
          blocks: [
            {
              id: 'order-book',
              paragraphs: [
                'HyperCore state includes an order book for each asset. The order book works similarly to that of centralized exchanges. Orders are added where price is an integer multiple of the tick size, and size is an integer multiple of lot size. Orders are matched in price-time priority.',
                'Operations on order books for perp assets take a reference to the clearinghouse, as all positions and margin checks are handled there. Margin checks happen on the opening of a new order, and again for the resting side at the matching of each order. This ensures that the margining system is consistent despite oracle price fluctuations after the resting order is placed.',
                'One unique aspect of the Hyperliquid L1 is that the mempool and consensus logic are semantically aware of transactions that interact with HyperCore order books. Within a block, actions are sorted within each consensus batch (there are usually 1-2 consensus batches of actions in a block) as',
              ],
              steps: [
                'Actions that do not send GTC or IOC orders to any book',
                'Cancels',
                'Actions that send at least one GTC or IOC',
              ],
            },
            {
              id: 'order-book-sort',
              paragraphs: [
                'Within each category, actions are sorted in the order they were proposed by the block proposer. Modifies are categorized according to the new order they place.     ',
              ],
            },
          ],
        },
        {
          slug: 'staking',
          title: 'Staking',
          blocks: [
            {
              id: 'basics',
              heading: 'Basics',
              paragraphs: [
                'HYPE staking on Hyperliquid happens within HyperCore. Just as USDC can be transferred between perps and spot accounts, HYPE can be transferred between spot and staking accounts. ',
                'Within the staking account, HYPE may be staked to any number of validators. Here and in other docs, delegate and stake are used interchangeably, as Hyperliquid only supports delegated proof-of-stake. ',
                `Each validator has a self-delegation requirement of 10k HYPE to become active. The self-delegation requirement is locked for one year. Any time that the self-delegation for a validator drops below 10k HYPE, the validator enters undelegate-only mode (i.e., where all future delegations to this validator are disabled), so the validator's total stake can only decrease going forward. `,
                'Once active, validators produce blocks and receive rewards proportional to their total delegated stake. Validators may charge a commission to their delegators. This commission cannot be increased unless the new commission is less than or equal to 1%. This prevents scenarios where a validator attracts a large amount of stake and then raises the commission significantly to take advantage of unaware stakers.',
                'Delegations to a particular validator have a lockup duration of 1 day. After this lockup, delegations may be partially or fully undelegated at any time. Undelegated balances instantly reflect in staking account balance. ',
                'Transfers from spot account to staking account are instant. However, transfers from staking account to spot account have a 7 day unstaking queue. Most other proof-of-stake chains have a similar mechanism, which ensures that large-scale consensus attacks are penalized by slashing or social layer mechanisms. There is currently no automatic slashing implemented. Each address may have at most 5 pending withdrawals in the unstaking queue. ',
                'As an example, if you initiate a staking to spot transfer of 100 HYPE at 08:00:00 UTC on March 11 and a transfer of 50 HYPE at 09:00:00 UTC on March 12, the 100 HYPE transfer will be finalized at 08:00:01 UTC on March 18 and the 50 HYPE transfer will be finalized at 09:00:01 UTC on March 19. ',
                'The staking reward rate formula is inspired by Ethereum, where the reward rate is inversely proportional to the square root of total HYPE staked. At 400M total HYPE staked, the reward rate is approximately 2.37% per year. Staking rewards come from the future emissions reserve.',
                'Rewards are accrued every minute and distributed to stakers every day. Rewards are redelegated automatically to the staked validator, i.e., compounded. Rewards are based on the minimum balance that a delegator has staked during each staking epoch (100k rounds, as explained below).',
              ],
            },
            {
              id: 'technical',
              heading: 'Technical Details',
              paragraphs: [
                'The notion of a quorum is essential to modern proof-of-stake consensus algorithms such as HyperBFT. A quorum is any set of validators that has more than ⅔ of the total stake in the network. The operating requirement of consensus is that a quorum of stake is honest (non-Byzantine). Therefore it is an essential responsibility of every staker to only delegate to trusted validators. ',
                'HyperBFT consensus proceeds in rounds, which is a fundamental discrete bundle of transactions along with signatures from a quorum of validators. Each round may be committed after certain conditions are met, after which it is sent to the execution state for processing. A key property of the consensus algorithm is that all honest nodes agree on the ordered list of committed rounds.',
                'Rounds may result in a new execution state block. Execution blocks are indexed by a separate increasing counter called height. Height only increments on consensus rounds with at least one transaction.',
                'The validator set evolves in epochs of 100k rounds, which is approximately 90 minutes on mainnet. The validators and consensus stakes are static for each staking epoch.',
                'Validators may vote to jail peers that do not respond with adequate latency or frequency to the consensus messages of the voter. Upon receiving a quorum of jail votes, a validator becomes jailed and no longer participates in consensus. A jailed validator does not produce rewards for its delegators. A validator may unjail itself by diagnosing and fixing the causes, subject to onchain unjailing rate limits. Note that jailing is not the same as slashing, which is reserved for provably malicious behavior such as double-signing blocks at the same round. ',
              ],
            },
          ],
        },
        {
          slug: 'vaults',
          title: 'Vaults',
          blocks: [
            {
              id: 'vaults',
              paragraphs: [
                'Vaults are a general case of the powerful functionality that HyperEVM enables via CoreWriter and precompiles. Builders can create and tokenize vaults on the HyperEVM with fully customizable accounting. Builders can follow specs such as [https://eips.ethereum.org/EIPS/eip-4626](https://eips.ethereum.org/EIPS/eip-4626) with the added benefit of trustless read and write operations on HyperCore. For example, vaults can trade onchain via CoreWriter, or they can delegate any number of authorized agents using CoreWriter. The net result is fully onchain accounting via precompiles, and full access to Core features including spot and HIP-3 in all quote assets. ',
                'This is a strict improvement over the "legacy" HyperCore vaults, which were introduced in 2023 and do not support HIP-3 or spot trading.',
              ],
            },
          ],
          children: [
            {
              slug: 'protocol-vaults',
              title: 'Protocol vaults',
              blocks: [
                {
                  id: 'protocol-vaults',
                  paragraphs: [
                    'Hyperliquidity Provider (HLP) is a protocol vault that provides liquidity to Hyperliquid through multiple market making strategies, performs liquidations, supplies USDC in Earn, and accrues a portion of trading fees.',
                    'HLP democratizes strategies typically reserved for privileged parties on other exchanges. The community can provide liquidity for the vault and share its pnl. HLP is fully community-owned.',
                    'The deposit lock-up period is 4 days. This means you can withdraw 4 days after your most recent deposit. E.g., if you deposited on Sep 14 at 08:00, you would be able to withdraw on Sep 18 at 08:00.',
                  ],
                },
              ],
            },
            {
              slug: 'hypercore-vaults',
              title: 'HyperCore vaults (legacy)',
              blocks: [
                {
                  id: 'hypercore-vaults',
                  paragraphs: [
                    'HyperCore supports a limited set of functionality for onchain vaults, but additional features should be built permissionlessly by builders on the HyperEVM. See [here](/docs/vaults) for more details.',
                    'Vault owners receive 10% of the total profits. Note that protocol vaults do not have any fees or profit share. Vaults can be managed by an individual trader or automated by a market maker. All strategies come with their own risk, and users should carefully assess the risks and performance history of a vault before depositing.  ',
                  ],
                },
              ],
            },
            {
              slug: 'vault-leaders',
              title: 'For vault leaders (legacy)',
              blocks: [
                {
                  id: 'leader-benefits',
                  heading: 'What are the benefits of creating a vault as a leader?',
                  paragraphs: [
                    'A leader receives a 10% profit share for running the vault. The vault is also how a trader can show a community the approach they trade.',
                  ],
                },
                {
                  id: 'leader-create',
                  heading: 'How do I create a vault?',
                  paragraphs: ['Anyone can create a vault:'],
                  steps: [
                    'Choose a name and write a description. Neither can be changed later.',
                    'Deposit at least 100 USDC into the vault.',
                  ],
                },
                {
                  id: 'leader-create-fee',
                  paragraphs: [
                    'Creating a vault costs a 100k USDC fee. The protocol distributes that fee the same way it distributes trading fees.',
                    'The leader has to keep skin in the game: your share of the vault must stay at or above 5%. A withdrawal that would take the share under 5% is rejected.',
                  ],
                },
                {
                  id: 'leader-manage',
                  heading: 'How do I manage my vault?',
                  paragraphs: [
                    'On the Trade page, open the address menu in the navigation bar and select the vault you want to trade for. Fills from then on belong to the vault, and the Trade page shows the vault.',
                    'To go back to your own account, choose "Master" at the top of that menu.',
                  ],
                },
                {
                  id: 'leader-assets',
                  heading: 'What assets can a vault trade?',
                  paragraphs: [
                    'A legacy vault can trade validator-operated perpetuals. It cannot trade spot or HIP-3 perpetuals.',
                  ],
                },
                {
                  id: 'leader-close',
                  heading: 'How do I close my vault?',
                  paragraphs: [
                    'On the vault page, open Leader Actions and choose "Close Vault." Confirm in the dialog. Every position has to be closed before the vault can close. Each depositor then receives their share.',
                  ],
                },
                {
                  id: 'leader-withdraw',
                  heading: 'What happens to open positions in a vault when someone withdraws?',
                  paragraphs: [
                    'If the vault still has enough margin for its open positions at the leverages that are set, a withdrawal leaves those positions in place.',
                    'If margin is short, open orders that use margin are canceled, starting with the ones that use the least margin.',
                    'If margin is still short, 20% of positions are closed, and that repeats until the withdrawal can go through. A leader can also set the vault to close positions in proportion on every withdrawal, so liquidation prices stay similar.',
                  ],
                },
              ],
            },
            {
              slug: 'vault-depositors',
              title: 'For vault depositors (legacy)',
              blocks: [
                {
                  id: 'depositor-benefits',
                  heading: 'What are the benefits of depositing into a vault?',
                  paragraphs: [
                    'A deposit is a share of the vault’s profits and of its losses. Depositing with one trader is a way to take exposure to how that trader works.',
                    'Suppose the vault already holds 900 USDC and you deposit 100 USDC. The vault is now 1,000 USDC and you own 10%. If it later grows to 2,000 USDC and nobody else has deposited or withdrawn, your 10% is 200 USDC. The leader’s 10% profit share on that gain is 10 USDC, so you withdraw 190 USDC. Closing positions as you leave can add slippage.',
                    'Trading is risky. A vault’s past results do not say what it will return next.',
                  ],
                },
                {
                  id: 'depositor-find',
                  heading: 'How do I find a vault to deposit into?',
                  paragraphs: [
                    'On [https://app.hyperliquid.xyz/vaults](https://app.hyperliquid.xyz/vaults) you can compare vaults, including APY and total deposits (TVL).',
                    'Open a vault for pnl, max drawdown, volume, open positions, and trade history. The page also shows how many people have deposited and how long they have stayed.',
                  ],
                },
                {
                  id: 'depositor-deposit',
                  heading: 'How do I deposit into a vault?',
                  paragraphs: [
                    'On the vault page, click Deposit, enter the amount, and confirm.',
                  ],
                },
                {
                  id: 'depositor-performance',
                  heading: 'How do I check the performance of vaults I\'ve deposited into?',
                  paragraphs: [
                    'Each vault page tracks that vault. Open the "Your Performance" section to see how your own deposits have done.',
                    'The Portfolio page shows your balance across every vault.',
                  ],
                },
                {
                  id: 'depositor-withdraw',
                  heading: 'How do I withdraw from a vault?',
                  paragraphs: [
                    'On the vault page, click Withdraw, enter the amount, and confirm.',
                    'HLP locks a deposit for 4 days. A user vault locks a deposit for 1 day.',
                  ],
                },
              ],
            },
          ],
        },
        {
          slug: 'multi-sig',
          title: 'Multi-sig',
          kicker: 'Advanced Feature',
          blocks: [
            {
              id: 'multi-sig',
              paragraphs: [
                'HyperCore supports native multi-sig actions. This allows multiple private keys to control a single account for additional security. Unlike other chains, multi-sig is available as a built-in primitive on HyperCore as opposed to relying on smart contracts.',
                'The multi-sig workflow is described below:',
              ],
              items: [
                'To convert a user to a multi-sig user, the user sends a `ConvertToMultiSigUser` action with the authorized users and the minimum number of authorized users required to sign an action. Authorized users must be existing users on Hyperliquid. Once a user has been converted into a multi-sig user, all its actions must be sent via multi-sig.',
                'To send an action, each authorized user must sign a payload to produce a signature. A `MultiSig` action wraps around any normal action and includes a list of signatures from authorized users.',
                {
                  text: 'The `MultiSig` payload also contains the target multi-sig user and the authorized user who will ultimately send the `MultiSig` action to the blockchain. The sender of the final action is also known as the `leader` (transaction lead address) of the multi-sig action.',
                  items: [
                    'When a multi-sig action is sent, only the nonce set of the authorized user who sent the transaction is validated and updated.',
                    'Similar to normal actions, the leader can also be an API wallet of an authorized user. In this case, the nonce of the API wallet is checked and updated.',
                  ],
                },
                'A multi-sig user\'s set of authorized users and/or the threshold may be updated by sending a `MultiSig` action wrapping a `ConvertToMultiSigUser` action describing the new state.',
                'A multi-sig user can be converted back to a normal user by sending a `ConvertToMultiSigUser` via multi-sig. In this case, the set of authorized users can be set to empty and conversion to a normal user will be performed.',
              ],
            },
            {
              id: 'multi-sig-notes',
              paragraphs: ['**Miscellaneous notes:**'],
              items: [
                'The leader (transaction lead address) must be an authorized user, not the multi-sig account',
                'Each signature must use the same information, e.g., same nonce, transaction lead address, etc.',
                'The leader must collect all signatures before submitting the action',
                'A user can be a multi-sig user and an authorized user for another multi-sig user at the same time.',
                'A user may be an authorized user for multiple multi-sig users. The maximum allowed number of authorized users for a given multi-sig user is 10.',
              ],
            },
            {
              id: 'multi-sig-evm',
              paragraphs: [
                '**Important for HyperEVM users:** Converting a user to a multi-sig still leaves the HyperEVM user controllable by the original wallet. CoreWriter does not work for multi-sig users. In general, multi-sig users should not interact with the HyperEVM before or after conversion.',
                'See the [Python SDK](https://github.com/hyperliquid-dex/hyperliquid-python-sdk) for code examples.',
              ],
            },
          ],
        },
        {
          slug: 'permissionless-quote',
          title: 'Permissionless spot quote assets',
          blocks: [
            {
              id: 'permissionless-quote',
              paragraphs: [
                'Becoming a spot quote asset is permissionless.',
                'The requirements for becoming a permissionless spot quote asset are as follows:',
              ],
              steps: [
                'Wei decimals of 8 and size decimals of 2',
                'Zero deployer fee share on the quote token',
                {
                  text: '200k HYPE staked, subject to the following slashing criteria based on validator voting:',
                  steps: [
                    {
                      text: 'A peg mechanism to a price of 1 USD. A future network upgrade could increase the scope to other non-dollar stable assets',
                      steps: [
                        'QUOTE/USDC should have 100k USDC size on both sides within the price range from 0.998 to 1.002, inclusive',
                        'QUOTE/USDC should have 1M USDC size on both sides within 0.99 and 1.01, inclusive',
                      ],
                    },
                    {
                      text: 'A liquid HYPE/QUOTE book',
                      steps: [
                        'HYPE/QUOTE should have 50k QUOTE size on both sides within a spread of 0.5%, inclusive',
                      ],
                    },
                  ],
                },
              ],
            },
            {
              id: 'permissionless-quote-stake',
              paragraphs: [
                'USDC and USDT are not subject to the staking requirement due to their longstanding track record and established scale.',
                'The 200k HYPE staked by the deployer are subject to slashing based on validator vote for poor quality quote assets. Upon deployment, this stake is committed for 3 years, after which it can be unstaked. This gives builders and users some assurance when choosing a quote asset.',
                'For any of the conditions above, if there is a three-day period during which the condition is not satisfied for a majority of uniformly spaced 1 second samples, the quote asset will be considered slashable. Validators will vote on the amount to slash when such conditions are violated.',
                'Becoming a quote asset is now permissionless on testnet, where the staking requirement is 50 HYPE for ease of testing. Once the requirements above are met, the token deployer sends an `enableQuoteToken` transaction to convert the token into a quote token. This deployer action is irreversible and has no gas cost.',
                'Transfer fees for new accounts can be paid in 1 unit of a spot quote asset.',
              ],
            },
          ],
        },
        {
          slug: 'aligned-quote',
          title: 'Aligned quote assets',
          blocks: [
            {
              id: 'aligned-quote',
              paragraphs: [
                'The Hyperliquid protocol supports "aligned stablecoins" as a permissionless primitive for stablecoin issuers to leverage Hyperliquid\'s unique distribution and scale together with the protocol.',
                'The motivation behind alignment is to introduce an opt-in setting for new stablecoin teams to bootstrap their network effects and share upside proportionally with the protocol. Similar to the builder-protocol synergy of permissionless spot listings, HIP-3, and builder codes, aligned stablecoins are part of the infrastructure to move all of finance onchain.',
              ],
            },
            {
              id: 'aqav2',
              heading: 'AQAv2',
              paragraphs: [
                'Based on user and deployer feedback, the AQAv2 spec extends the designation of "aligned quote asset" to stablecoins that are not exclusive to Hyperliquid. Under AQAv2, stablecoin deployers share approximately 90% of cost-adjusted reserve yield revenue on their Hyperliquid supply with the protocol.',
                'AQAv2 will be a requirement for quote assets to be listed against HIP-4 and validator-operated perp markets on a future network upgrade. There is no trading fee or volume contribution benefit to AQAv2. Other quote assets will continue to be supported for other markets, including spot and HIP-3 perps.',
                'AQAv2 allows specification of a "technical deployer" and a "treasury deployer." The treasury deployer will designate a treasury address which will share 100% of the AQA rate (the cost-adjusted onchain reference rate oracle) with the protocol through the onchain AQA mechanic. This is twice the rate of revenue share of the existing AQA spec. The treasury deployer must stake 500K HYPE, which is slashable if the treasury address does not have sufficient balance for onchain revenue to be deducted. The technical deployer must stake 500K HYPE and ensure reliable mint, redemption, and cross-chain transfer infrastructure for the aligned quote asset. Both treasury and technical deployers require 6 months minimum notice before ceasing operation, during which their stake is slashable for the commitments above. The activation of AQAv2 is by validator vote, after both deployers have staked and sent the authorization transactions from the staking accounts. Under AQAv2, the linked HyperEVM contract that connects to HyperCore will also rebalance with the treasury address. The HyperEVM balance corresponding to minted HyperCore tokens will be held in a ratio of 9:1 between the treasury address and technical deployer\'s linked EVM contract address, respectively. Reserve yield revenue accrues in 30 day intervals based on the block on each UTC date, automatically sent to the Assistance Fund 8 days after each interval completes. In the event that there is insufficient balance to deduct from the system interest address (balance < tokens owed), the treasury deployer\'s stake is eligible to be slashed at an interest rate of 2% per day. The 30 day intervals begin on the date of activation.',
                '**As a concrete example**',
              ],
              code: [
                'Jan 1: X1 = balance at 0 UTC, RATE1 = AQA publisher effective rate, published onchain by validators',
                'Jan 2: X2, RATE2 (analogously defined)',
                '...',
                'Jan 31: X31, RATE31',
                'Feb 1: X32, RATE32',
                'Feb 7: X38, RATE38',
                'Feb 28: X59, RATE59',
                'Mar 1: X60, RATE60',
                '',
                'System interest address pays X1 * RATE1 + X2 * RATE2 + ... X30 * RATE30 on Feb 7 at 0 UTC',
                'System interest address pays X31 * RATE31 + ... + X60 * RATE60 on Mar 9 at 0 UTC',
              ].join('\n'),
            },
            {
              id: 'aqav1',
              heading: 'AQAv1',
              paragraphs: [
                'AQAv1 offers lower trading fees, larger market maker rebates, and higher volume contribution toward fee tiers when used as the quote asset for a spot pair or the collateral asset for HIP-3 perps.',
                '**Onchain requirements:**',
              ],
              steps: [
                'Enabled as a permissionless quote token',
                '800k additional staked HYPE by deployer, meaning a total of 1M staked HYPE including the 200k staked HYPE for the quote token deployment. This is to give builders and users assurance to use the aligned stablecoin.',
                '50% of the AQA rate flows to the protocol. Validators may vote to update the calculation methodology as regulatory standards evolve. The AQA rate is updated according to an onchain stake-weighted median of validator-reported values. A CoreWriter action allows the deployer to reflect the exact minted balance from HyperEVM directly to HyperCore, allowing a fully automated fee share mechanism as part of L1 execution.',
              ],
            },
            {
              id: 'aqav1-offchain',
              paragraphs: [
                '**Offchain requirements, enforced through onchain quorum of validator votes:**',
              ],
              steps: [
                'The stablecoin is 1:1 backed by cash, short-term US treasuries, and tokenized US treasury or money market funds to the extent permitted under applicable regulatory frameworks. Aligned issuers must also provide par redemption at all times, with a publicly disclosed and timely redemption service consistent with their applicable regulatory regime. These conditions can be revisited by the validators, in the spirit of building a regulatorily compliant chain for payments and banking opportunities. The guiding requirement is that a large percentage of the world\'s circulating dollars could compliantly be converted to the aligned stablecoin in the context of existing businesses and use cases in the financial world.',
                'The full supply is natively minted on HyperEVM. Any supply on other chains or offchain must first be minted on HyperEVM as the source chain.',
                'The deployer can only deploy assets that directly support the aligned stablecoin. For example, the underlying treasuries could be issued onchain. The net effect is that the deployer must share half of its offchain yield income through the existence of the aligned stablecoin. The deployer and its affiliates may not receive any economic benefits tied to conversion of the aligned stablecoin into another asset. "Benefit" includes but is not limited to revenue share, order-flow payments, or any form of rate-linked compensation.',
                'The team building an aligned stablecoin must be independent and dedicated to building on Hyperliquid.',
              ],
            },
            {
              id: 'aqav1-benefits',
              paragraphs: [
                '**AQAv1 benefits, applied to spot and perp trading:**',
              ],
              steps: [
                '20% lower taker fees',
                '50% larger maker rebates',
                '20% more volume contribution toward fee tiers',
              ],
            },
            {
              id: 'aqav1-vote',
              paragraphs: [
                'Offchain conditions are ultimately voted upon by validator quorum, as any such conditions are not able to be reflected directly in protocol execution. Like on most other blockchains, independent validators on Hyperliquid achieve consensus on a self-contained state machine\'s execution. This state machine\'s evolution is entirely onchain. In the case of the offchain conditions for an aligned stablecoin, this evolution is driven by validator vote.',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'HyperEVM',
      items: [
        {
          slug: 'hyperevm',
          title: 'HyperEVM',
          blocks: [
            {
              id: 'hyperevm',
              paragraphs: [
                'The Hyperliquid blockchain features two key parts: HyperCore and HyperEVM. The HyperEVM is not a separate chain, but rather, secured by the same HyperBFT consensus as HyperCore. A theme of the HyperEVM is to abstract away the deep liquidity on HyperCore as a building block for arbitrary user applications. This lets the HyperEVM interact directly with parts of HyperCore, such as spot and perp order books.',
              ],
            },
            {
              id: 'hyperevm-do',
              heading: 'What can I do on the HyperEVM?',
              paragraphs: [
                'Explore directories of apps, tools, and more built by community members: [ASXN](https://www.asxn.xyz/), [HypurrCo](https://hypurr.co/), and [HL Eco](https://www.hl.eco/). Visit the [HyperEVM onboarding FAQ](/docs/use-hyperevm) for more questions.',
              ],
            },
            {
              id: 'hyperevm-why',
              heading: 'Why build on the HyperEVM?',
              paragraphs: [
                'Builders can plug into the onchain order book liquidity of HyperCore via the HyperEVM. In addition, many Hyperliquid users are early adopters and want to try new onchain financial applications. See the [HyperEVM developer section](/docs/dev-hyperevm) for more technical details and [tools for HyperEVM builders](/docs/hyperevm-builders) for resources.',
                'As one example, a project XYZ could deploy an ERC20 contract on the HyperEVM using standard EVM tooling and deploy a corresponding spot asset XYZ permissionlessly in the HyperCore spot auction. Once the HyperCore token and HyperEVM contract are linked, users can use the same XYZ token on HyperEVM applications and trade it on the native spot order book. This has two key improvements compared to CEX listings: 1) The entire process is permissionless, with no behind-the-scenes negotiations for preferential treatment and 2) There is no bridging risk between HyperCore and HyperEVM as one unified state.',
                'As another example, a lending protocol could set up a pool contract that accepts token XYZ as collateral and lends out another token ABC to the borrower. To determine the liquidation threshold, the lending smart contract can read XYZ/ABC prices directly from the HyperCore order books using a read precompile. For a Solidity developer, this is as simple as calling a built-in function. Suppose the borrower\'s position requires liquidation. The lending smart contract can send orders directly swapping XYZ and ABC on the HyperCore order books using a write system contract. Again, this is a simple built-in function in Solidity. In a few lines of code, the lending protocol has implemented protocolized liquidations similar to how perps function on HyperCore. The theme of the HyperEVM is to abstract away the deep liquidity on HyperCore as a building block for arbitrary user applications.',
              ],
            },
            {
              id: 'hyperevm-stage',
              heading: 'What stage is the HyperEVM in?',
              paragraphs: [
                'The HyperEVM is in the alpha stage. There are three reasons behind this gradual roll-out approach.',
                'First, this stays true to Hyperliquid\'s "no insiders" principle; everyone has equal access and starts on a level playing field. The tradeoff is that HyperEVM did not launch with the same tooling you might see on other chains, since no one is given a heads up nor paid for an integration or marketing. These short-term obstacles are worth it to be a fair, credibly neutral platform in the long run.',
                'Second, a gradual roll-out is the safest way to upgrade a complex system doing billions of dollars of volume a day and protect against performance degradation or downtime.',
                'Third, shipping an MVP and iterating live with user feedback allows development to adjust more nimbly. Testnets are useful for technical testing, but systems can only be hardened through real economic use.',
                'As such, higher throughput and write system contracts are not live on mainnet yet, but will be in due time.',
              ],
            },
          ],
        },
        {
          slug: 'hyperevm-builders',
          title: 'Tools for HyperEVM builders',
          blocks: [
            {
              id: 'hyperevm-builders',
              paragraphs: [
                'See the [Builder Tools section](/docs/api).',
              ],
            },
          ],
        },
      ],
    },
    {
      title: 'Hyperliquid Improvement Proposals (HIPs)',
      items: [
        {
          slug: 'hips',
          title: 'Hyperliquid Improvement Proposals (HIPs)',
          index: true,
          blocks: [],
        },
        {
          slug: 'hip-1',
          title: 'HIP-1: Native token standard',
          blocks: [
            {
              id: 'hip-1',
              paragraphs: [
                'HIP-1 is a capped supply fungible token standard. It also features onchain spot order books between pairs of HIP-1 tokens.',
                'The sender of the token genesis transaction will specify the following:',
              ],
              steps: [
                '`name`: human readable, maximum 6 characters, no uniqueness constraints.',
                '`weiDecimals`: the conversion rate from the minimal integer unit of the token to a human-interpretable float. For example, ETH on EVM networks has `weiDecimals = 10` and BTC on the Bitcoin network has `weiDecimals = 8`.',
                '`szDecimals`: the minimum tradable number of decimals on spot order books. In other words, the lot size of the token on all spot order books will be `10 ** (weiDecimals - szDecimals)`. It is required that `szDecimals + 5 <= weiDecimals`.',
                '`maxSupply`: the maximum and initial supply. The supply may decrease over time due to spot order book fees or future burn mechanisms.',
                '`initialWei`: optional genesis balances specified by the sender of the transaction. This could include a multisig treasury, an initial bridge mint, etc.',
                '`anchorTokenWei`: the sender of the transaction can specify existing HIP-1 tokens to proportionally receive genesis balances.',
                '`hyperliquidityInit`: parameters for initializing the Hyperliquidity for the USDC spot pair. See [HIP-2 section](/docs/hip-2) for more details.',
              ],
            },
            {
              id: 'hip-1-deploy',
              paragraphs: [
                'The deployment transaction of the token will generate a globally unique hash by which the execution logic will index the token.',
              ],
            },
            {
              id: 'hip-1-gas',
              heading: 'Gas cost for deployment',
              paragraphs: [
                'Like all transactions, gas costs will ultimately be paid in the native Hyperliquid token. Currently, the following gas cost is in HYPE.',
              ],
              steps: [
                'The gas cost of deployment is decided through a Dutch auction with duration 31 hours. In this period, the deployment gas decreases linearly from `initial_price` to 500 HYPE. The initial price is 500 HYPE if the last auction failed to complete, otherwise 2 times the last gas price.',
                'Genesis to existing anchor token holders are proportional to `balance * 1e6 * anchorTokenWei / maxSupply` at the time of this deployed token\'s genesis. If this value is negative, no genesis tokens are received. In particular, this means genesis holders must hold at least 0.0001% of the anchor token\'s max supply at genesis to be included in the deployed token\'s genesis.',
                'Potential workaround for constraint (2): a small initial USDC gas fee (value TBD) for the initial state update of each `(address, token)` pair, either through trading or transfer. Further trades and transfers to initialized ledgers are gas free within the standard Hyperliquid fill rate conditions.',
              ],
            },
            {
              id: 'hip-1-gas-details',
              heading: 'IMPORTANT GAS DETAILS:',
              paragraphs: [
                'The only time-sensitive step of the process is the very first step of deploying the token, where the deployer specifies name, szDecimals, and weiDecimals. This step is when the gas is charged and the token is locked in. It is recommended to take all the necessary time after this step to reduce errors. There is no time limit once the gas is paid.',
                'Deployment is a complex multi-stage process, and it is possible to get in a state where your deployment is stuck. For example, Hyperliquidity and total supply may be incompatible. It is the deployer\'s responsibility to try the exact deployment on testnet first: [https://app.hyperliquid-testnet.xyz/deploySpot](https://app.hyperliquid-testnet.xyz/deploySpot). Gas cannot be refunded if the deployment is stuck.',
              ],
            },
            {
              id: 'hip-1-existing',
              heading: 'Deploying existing assets',
              paragraphs: [
                'One common deployment pattern is to use HyperCore\'s onchain spot order books for trading an asset that exists externally. For example, this includes assets bridged from other chains or tokenized RWAs like stablecoins. These deployers often use the HyperEVM for minting in order to leverage battle-tested multichain bridging, including the following options:',
              ],
              items: [
                'LayerZero: [https://docs.layerzero.network/v2/developers/hyperliquid/hyperliquid-concepts](https://docs.layerzero.network/v2/developers/hyperliquid/hyperliquid-concepts)',
                'Axelar: [https://axelarscan.io/resources/chains](https://axelarscan.io/resources/chains)',
                'Chainlink: [https://docs.chain.link/ccip/tools-resources/network-specific/hyperliquid-integration-guide](https://docs.chain.link/ccip/tools-resources/network-specific/hyperliquid-integration-guide)',
                'Debridge: [https://docs.debridge.com/dmp-details/dmp/protocol-overview](https://docs.debridge.com/dmp-details/dmp/protocol-overview)',
                'Wormhole: [https://wormhole.com/docs/products/messaging/get-started/](https://wormhole.com/docs/products/messaging/get-started/)',
              ],
            },
            {
              id: 'hip-1-evm',
              paragraphs: [
                'To deploy a HyperEVM minted ERC-20 token for trading on HyperCore, the deployer must pay the deployment gas cost in the permissionless HIP-1 Dutch auction on HyperCore detailed above. The gas cost pays for order book and HyperCore token states, which are charged to the deployer instead of future users. The ticker is a unique onchain identifier, but as with all onchain data, frontends may display a different name.',
                'For the simplest setup, during the genesis step, the deployer can put the max supply (or `2^64-1` for maximum flexibility) in the system address. See here for how system address is determined based on the HyperCore token index. Usually deployers of bridged assets elect not to use Hyperliquidity, which can be configured with the `onlyHyperliquidity` field.',
                'Once the HyperCore token and HyperEVM ERC-20 address are linked, transfers to the system address on the HyperEVM will reflect in the sender\'s HyperCore balance, and vice versa. It\'s highly recommended to test the exact setup on testnet.',
              ],
            },
            {
              id: 'hip-1-usdc',
              heading: 'USDC',
              paragraphs: [
                'USDC is currently used for all perps margining. With HIP-1, USDC also becomes a spot token with an atomic transfer between perps and spot wallet USDC. Spot USDC has `szDecimals = weiDecimals = 8` to allow for a wide range of HIP-1 token prices.',
              ],
            },
            {
              id: 'hip-1-spot',
              heading: 'Spot trading',
              paragraphs: [
                'HIP-1 tokens trade on order books parametrized by `base` and `quote` tokens, where limit orders are commitments to exchange `sz * 10 ** (weiDecimalsBase - szDecimalsBase)` units of the base token for `px * sz * 10 ** (weiDecimalsQuote - szDecimalsQuote)` units of the quote token. Any HIP-1 token will be initialized with a native spot order book where the quote token is Spot USDC. Trading of arbitrary pairs of native tokens can be enabled in the future.',
              ],
            },
            {
              id: 'hip-1-fees',
              heading: 'Trading fees',
              paragraphs: [
                'Native spot and perps order books share the same volume-based fee schedule for each address.',
                'Fees collected in non-USDC HIP-1 native tokens are sent to the deployer, i.e. the deployer\'s fee share defaults to 100%. The base token deployer can set this percentage in the range of [0, 100%] but only lower than the previous value afterwards. The portion of base token fees that is not redirected to the deployer is burned. For other quote tokens besides USDC, the fees are sent to the Assistance Fund. Quote token deployers cannot configure a trading fee share.',
                'For legacy tokens that were deployed before the deployer fee share was implemented, deployers can increase the fee share once from zero to a positive value. After this one-time change, the fee share can only decrease. The deployer fee share for legacy tokens cannot be set back to exactly zero after being set to a positive value.',
              ],
            },
            {
              id: 'hip-1-dust',
              heading: 'Spot dust conversion',
              paragraphs: [
                'Spot dusting occurs once a day at 00:00 UTC. All spot balances that are less than 1 lot size with notional value <= 1 USD will be dusted. Here, the notional value is computed as the prevailing mid price of the token against USDC, times the token balance. All users\' dust across a token is aggregated, and a market sell order is automatically submitted to the book. If the aggregate dust is smaller than one lot size, then that dust is burned. Otherwise, the USDC from the successfully converted dust will be allocated back to all dusted users on a weighted basis, where the weighting is equal to the user\'s fraction of the aggregate dust.',
                'Dusting will not occur if 1) the book is one-sided or 2) the amount of notional dust is too high such that the book would be impacted by this operation. For PURR, this is 10000 USDC; for all other tokens, this is 3000 USDC. Note: the amount of USDC received may be less than the notional amount computed from the mid because of slippage incurred while dusting or if there was insufficient liquidity to convert the total dust across all users.',
              ],
            },
          ],
        },
        {
          slug: 'hip-2',
          title: 'HIP-2: Hyperliquidity',
          blocks: [
            {
              id: 'hip-2-motivation',
              heading: 'Motivation',
              paragraphs: [
                'Though HIP-1 is sufficient as a permissionless token standard, in practice it is often crucial to bootstrap liquidity. One of Hyperliquid\'s core design principles is that liquidity should be democratized. For perps trading, HLP can quote deep and tight liquidity based on CEX perp and spot prices, but a new model is needed for HIP-1 tokens that are in early phases of price discovery.',
                'Hyperliquidity is inspired by Uniswap, while interoperating with a native onchain order book to support sophisticated order book liquidity from end users. HIP-2 is a fully decentralized onchain strategy that is part of Hyperliquid\'s block transition logic. Unlike conventional automated order book strategies, there are no operators. The strategy logic is secured by the same consensus that operates the order book itself. Note that Hyperliquidity is currently only available on spot pairs against USDC.',
                'Hyperliquidity is parametrized by',
              ],
              steps: [
                '`spot`: a spot order book asset with USDC quote returned by a deployment of HIP-1',
                '`startPx`: the initial price of the range',
                '`nOrders`: the number of orders in the range',
                '`orderSz`: the size of a full order in the range',
                '`nSeededLevels`: the number of levels that begin as bids instead of asks. Note that for each additional bid level added by incrementing `nSeededLevels`, the deployer needs to fund Hyperliquidity with `px * sz` worth of USDC. For fixed `nOrders`, increasing seeded levels decreases the total supply because it reduces the genesis supply of Hyperliquidity.',
              ],
            },
            {
              id: 'hip-2-range',
              paragraphs: [
                'Each Hyperliquidity strategy has a price range defined recursively `px_0 = startPx`, `px_i = round(px_{i-1} * 1.003)`. The strategy updates on every block where the block time is at least 3 seconds since the previous update block. After each update:',
              ],
              steps: [
                'Strategy targets `nFull = floor(balance / orderSz)` full ask orders and a `balance % orderSz` partial ask order if the partial order is nonzero. To the extent that ALO orders are not rejected, these orders are ensured.',
                'Each fully filled tranche is modified to an order of size `orderSz` on the side with available balance, with the exception of the single partial order from (1) if it exists.',
              ],
            },
            {
              id: 'hip-2-result',
              paragraphs: [
                'The resulting strategy guarantees a 0.3% spread every 3 seconds. Like smart-contract based pools on general-purpose chains, Hyperliquidity requires no maintenance in the form of user transactions. One key improvement is that Hyperliquidity participates in a general-purpose order book. Active liquidity providers can join in liquidity provision alongside Hyperliquidity at any time, allowing markets to adapt to increasing demand for liquidity.',
              ],
            },
          ],
        },
        {
          slug: 'hip-3',
          title: 'HIP-3: Builder-deployed perpetuals',
          blocks: [
            {
              id: 'hip-3',
              paragraphs: [
                'The Hyperliquid protocol supports permissionless builder-deployed perps (HIP-3), a key milestone toward fully decentralizing the perp listing process.',
                'The deployer of a perp market is responsible for',
              ],
              steps: [
                'Market definition, including the oracle definition and contract specifications',
                'Market operation, including setting oracle prices, leverage limits, and settling the market if needed',
              ],
            },
            {
              id: 'hip-3-inherit',
              paragraphs: [
                'HIP-3 inherits the HyperCore stack including its high performance margining and order books. For example, the API to trade HIP-3 perps is unified with other HyperCore actions. To trade HIP-3 assets, the asset ID simply needs to be set using the schema [here](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/asset-ids).',
              ],
            },
            {
              id: 'hip-3-spec',
              heading: 'Spec',
              steps: [
                'The staking requirement for mainnet will be 500k HYPE. This requirement is expected to decrease over time as the infrastructure matures. Any amount staked above the most recent requirement can be unstaked. The staking requirement is maintained for a minimum of 183 days after the dex is deployed.',
                'Any deployer that meets the staking requirement can deploy one perp dex. As a reminder, each perp dex features independent margining, order books, and deployer settings. A future upgrade may support multiple dex deployments sharing the same deployer and staking requirement.',
                'Any quote asset can be used as the collateral asset for a dex. As a reminder, assets that fail to meet the permissionless quote asset requirements will lose quote asset status based on onchain validator vote. Such a vote would also disable perp dexes that use this asset as collateral. A deployer-initiated disabling of quote asset does not disable the corresponding perp dexes.',
                'HIP-3 deployers are not subject to slashing related to quote assets. On a future upgrade, dexes with disabled quote assets would support migration to a new collateral token. This is not expected to happen on mainnet, as quote token deployers have their separate staking and slashing conditions. In summary, the quote asset choice is important for trading fee and product considerations, but is not an existential risk for HIP-3 deployers.',
                'The first 3 assets deployed in any perp dex do not require auction participation. Additional assets go through a Dutch auction with the same hyperparameters (including frequency and minimum price) as the HIP-1 auction. The HIP-3 auction for additional perps is shared across all perp dexes. Future upgrades will support improved ergonomics around reserving assets for time-sensitive future deployments. Deployers also get `7 * 0.2 = n_auction_deployments` reserve deployments that can be used at the current auction price, but bypassing the auction timer.',
                'HIP-3 markets incorporate the usual sources of trading fee discounts, including staking discounts, referral rewards, and aligned collateral discount. HIP-3 deployers can configure an additional fee share between 0-300% (0-100% for growth mode). If the share is above 100%, the protocol fee is also increased to be equal to the deployer fee.',
                'Aligned stablecoin collateral will automatically receive reduced fees once the alignment condition (which is being updated based on user and deployer feedback) is implemented.',
              ],
            },
            {
              id: 'hip-3-settlement',
              heading: 'Settlement',
              paragraphs: [
                'The deployer may settle an asset using the `haltTrading` action. This cancels all orders and settles positions to the current mark price. The same action can be used to resume trading, effectively recycling the asset. This could be used to list dated contracts without participating in the deployment auction for each new contract.',
                'Once all assets are settled, a deployer\'s required stake is free to be unstaked.',
              ],
            },
            {
              id: 'hip-3-oracle',
              heading: 'Oracle',
              paragraphs: [
                'While the oracle is completely general at the protocol level, perps make the most mathematical sense when there is a well-defined underlying asset or data feed which is difficult to manipulate and has underlying economic significance. Most price indices are not amenable as perp oracle sources. Deployers should consider edge cases carefully before listing markets, as they are subject to slashing for all listed markets on their DEX.',
              ],
            },
            {
              id: 'hip-3-slashing',
              heading: 'Slashing',
              paragraphs: [
                'Note: in all usages below, "slashing" is only in the context of HIP-3.',
                'To ensure high quality markets and protect users, deployers must maintain 500k staked HYPE. In the event of malicious market operation, validators have the authority to slash the deployer\'s stake by conducting a stake-weighted vote. Even if the deployer has unstaked and initiated a staking withdrawal, the stake is still slashable during the 7-day unstaking queue.',
                'While slashing is ultimately by validator quorum, the protocol guidelines have been distilled from careful testnet analysis, user feedback, and deployer feedback. The guiding principle is that slashing is to prevent behavior that jeopardizes protocol correctness, uptime, or performance. A useful rule of thumb is that any slashable behavior should be accompanied by a bug fix in the protocol implementation. Therefore, HIP-3 should not require slashing in its final state. However, slashing is an important safety mechanism for a practical rollout of this large feature set.',
                'Slashing is technical and does not distinguish between malicious and incompetent behavior. Relatedly, slashing does not distinguish between',
              ],
              steps: [
                'A deployer that deviates from a well-designed contract spec',
                'A deployer that faithfully follows a poorly designed contract spec',
                'A deployer whose private keys are compromised',
              ],
            },
            {
              id: 'hip-3-slashing-more',
              paragraphs: [
                'The key factor is the effect of the deployer\'s actions on the protocol. Note that any bugs discovered are generously covered by the bug bounty program, provided such discoveries meet the terms of that program, including being responsibly disclosed without being exploited. These reports are greatly appreciated.',
                'Even attempted malicious deployer inputs that do not cause protocol issues are slashable. Similarly, inputs that do cause protocol issues but that are not irregular are not slashable. In particular, bugs under normal operation that are unrelated to the deployer inputs are not within scope of slashing. The interpretation of "irregular" inputs is to be determined by validator vote, and includes inputs that exploit edge cases or loopholes that circumvent system limits. All deployer transactions are onchain, and can be independently analyzed by any interested parties.',
                'Some malicious behavior is valid by protocol definition, but incorrect by certain subjective interpretations. The slashing principle provides that the protocol should not intervene in subjective matters. The motivation is that while proof-of-stake blockchains could hard fork on undesirable state transitions, they very rarely do. Neutrality of the platform is an incredibly important feature to preserve. Relatedly, the slashed stake by the deployer is burned instead of being distributed to affected users. This is again based on proof-of-stake principles and prevents some forms of misaligned incentives between users and deployers. While the protocol layer does not enforce subjective irregularities, the downstream application and social layers can. Ultimately, the deployer\'s reputation and future success are always at stake.',
                'The amount slashed in a given instance is ultimately a stake-weighted median of validator votes. However, as a general guideline, irregular inputs that cause invalid state transitions or prolonged network downtime can be slashed up to 100%. Irregular inputs causing brief network downtime can be partially slashed up to 50%. Invalid inputs that cause network degradation or performance issues can be partially slashed up to 20%.',
                'Lastly, the slashing conditions are independent of the staker composition. Therefore, LST operators should carefully diligence deployers. LST operators should also carefully and clearly communicate slashing risks to their users. A self-bonding requirement for deployers could make sense.',
                'In the most likely outcome, slashing never happens on mainnet. A large amount of technical work has gone into making HIP-3 a self-contained and technically robust system. Barring implementation issues, HIP-3 inherits Hyperliquid\'s carefully designed mathematical solvency guarantees.',
              ],
            },
            {
              id: 'hip-3-cross',
              heading: 'Cross margin',
              paragraphs: [
                '**IMPORTANT:** Enabling cross margin on an asset is irreversible. Deployers should carefully consider the conditions below before enabling.',
                'Despite the system-level protection, users still take greater risk when using cross margin across DEXs with different deployers. To better protect users, mainnet validators will enforce that HIP-3 deployers only enable cross margin on assets that satisfy defined eligibility standards, including: sufficient observable liquidity, a reliable external oracle source, and resilience to price manipulation. In particular, each time the `externalPerpPx` of an asset moves more than 50% relative to the start of day price, validators will conduct a review to determine whether the deployer should be slashed due to manipulation. Assets where 50% daily moves are expected more than once a month are ineligible for cross margin and are subject to deployer slashing.',
              ],
            },
            {
              id: 'hip-3-backstop',
              heading: 'Backstop liquidator',
              paragraphs: [
                'Each HIP-3 DEX is associated with a fully onchain strategy at `{0x400...00 + [dex index]}` that takes over backstop liquidatable positions from the designated HIP-3 DEX. The onchain backstop liquidators only accept assets where cross margin is enabled, making those assets significantly less likely to experience ADL going forward during high volatility events. Each DEX\'s onchain backstop liquidator is an independent user and falls back to ADL to mathematically guarantee solvency of the DEX.',
                'There is no action item for users. Once scaled out, the backstop liquidators will absorb undercollateralized positions while simultaneously avoiding bad debt and reducing the need for ADL.',
              ],
            },
          ],
        },
        {
          slug: 'hip-4',
          title: 'HIP-4: Outcome markets',
          blocks: [
            {
              id: 'hip-4-overview',
              heading: 'Overview',
              paragraphs: [
                'Outcomes are fully collateralized contracts that settle within a fixed range. HIP-4 is a general-purpose primitive that is useful for applications such as prediction markets and bounded options-like instruments.',
                'Outcomes bring non-linearity, dated contracts, and an alternative form of derivative trading that does not involve leverage or liquidations. The outcome primitive expands the expressivity of HyperCore, while composing with other primitives such as portfolio margin and the HyperEVM.',
                'The first market is a recurring binary outcome that settles daily at 06:00 UTC to the BTC mark price on HyperCore mark prices. See the spec here. Multi-outcome markets will be supported but are not part of the initial mainnet release. Additional features and markets will be rolled out in stages.',
                'The outcome trading API is similar to spot, with key differences highlighted here: [https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/asset-ids](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/asset-ids).',
              ],
            },
            {
              id: 'hip-4-mechanics',
              heading: 'Mechanics',
              paragraphs: [
                'Each outcome market consists of two sides, each with a token. The tokens are labeled by `sideSpecs` in the `outcomeMeta` info endpoint, often `Yes` and `No`. Settlement automatically converts either Yes to `settleFraction` quote tokens and No to `1 - settleFraction` quote tokens. In particular, `settleFraction = 1` for "binary yes" and `settleFraction = 0` for "binary no" settlement.',
                'The order books of Yes and No tokens for the same outcome are merged to share liquidity. For example, an order to buy Yes at price `p` is equivalent to an order to sell No at price `1 - p`. Under the merged book, price-time priority generalizes to price-side-time priority. In other words, for orders at the same merged price level, the resting sell orders are sorted before all resting buy dual orders. Advanced users may also manually split and merge outcomes to convert between primary and dual balances. See [here](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/asset-ids) for API examples.',
                'Questions are collections of outcomes where exactly one outcome will settle to Yes, and all others will settle to No. Each outcome trades on a separate order book, but is linked by `negRisk` and `resize` operations. See [here](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/asset-ids) for API examples. In other words, users with No shares on different outcomes of the same question can redeem quote tokens before the underlying outcomes settle.',
              ],
            },
          ],
        },
        {
          slug: 'frontend-checks',
          title: 'Frontend checks',
          blocks: [
            {
              id: 'frontend-checks-intro',
              paragraphs: [
                'There are many ways to reach invalid configurations during the spot deploy process. To avoid this, deployers can try intended deployments on testnet first. For automated deployment integrations, the following is a list of client-side checks that may be helpful.',
              ],
            },
            {
              id: 'token-deployment',
              heading: 'Token Deployment',
              code: [
                'if (szDecimals === undefined || weiDecimals === undefined) {',
                '  displayAlert(',
                '    "Size decimals and Wei decimals must be specified.",',
                '    "error"',
                '  );',
                '  return;',
                '}',
                'if (szDecimals > 2 || szDecimals < 0) {',
                '  displayAlert("Size decimals must be between 0 and 2.", "error");',
                '  return;',
                '}',
                'if (weiDecimals > 8 || weiDecimals < 0) {',
                '  displayAlert("Wei decimals must be between 0 and 8.", "error");',
                '  return;',
                '}',
                'if (szDecimals + 5 > weiDecimals) {',
                '  displayAlert("weiDecimals must be at least szDecimals + 5.", "error");',
                '  return;',
                '}',
              ].join('\n'),
            },
            {
              id: 'deployer-fee-share',
              heading: 'Set Deployer Trading Fee Share',
              code: [
                '    if (deployerTradingFeeShare === undefined) {',
                '      displayAlert("Deployer trading fee share must be specified.", "error");',
                '      return;',
                '    }',
                '  ',
                '    if (deployerTradingFeeShare < 0 || deployerTradingFeeShare > 100) {',
                '      displayAlert(',
                '        "Deployer trading fee share must be between 0 and 100.",',
                '        "error"',
                '      );',
                '      return;',
                '    }',
              ].join('\n'),
            },
            {
              id: 'user-anchor-genesis',
              heading: 'User and Anchor Token Genesis',
              code: [
                '    if (blacklistUser !== "") {',
                '      if (amount !== "" || user !== "" || existingToken !== undefined) {',
                '        displayAlert("Can only specify blacklist user by itself.", "error");',
                '        return;',
                '      }',
                '    } else {',
                '      if (amount.toString().length > 19) {',
                '        displayAlert(`Can only enter up to 19 digits for Amount.`, "error");',
                '        return;',
                '      }',
                '',
                '      const hypotheticalTotalSupply =',
                '        BigInt(activeTokenDeployState?.totalGenesisBalanceWei ?? 0) +',
                '        BigInt(amount);',
                '',
                '      if (hypotheticalTotalSupply > MAX_UINT_64 / BigInt(2)) {',
                '        displayAlert(',
                '          "Total supply would be too large with this addition",',
                '          "error"',
                '        );',
                '        return;',
                '      }',
                '',
                '      const minStartPrice = getMinStartPrice(szDecimals);',
                '      if (',
                '        minStartPrice *',
                '          Number(formatUnits(hypotheticalTotalSupply, weiDecimals)) >',
                '        MAX_MARKET_CAP_MILLIONS_START * 1e6',
                '      ) {',
                '        displayAlert(',
                '          "Total supply would be too large even at smallest possible Hyperliquidity initial price",',
                '          "error"',
                '        );',
                '        return;',
                '      }',
                '',
                '      if (',
                '        (!isAddress(user) && existingToken === undefined) ||',
                '        (isAddress(user) && existingToken !== undefined)',
                '      ) {',
                '        displayAlert(',
                '          "Exactly one of user or existing token must be specified.",',
                '          "error"',
                '        );',
                '        return;',
                '      }',
                '',
                '      if (user.toLowerCase() === HYPERLIQUIDITY_USER) {',
                '        displayAlert(',
                '          "Cannot assign genesis balance to hyperliquidity user",',
                '          "error"',
                '        );',
                '        return;',
                '      }',
                '    }',
                '',
                '    if (!activeTokenDeployState || activeTokenDeployState.token === undefined) {',
                '      displayAlert(',
                '        "Need to handle fetching previously created token.",',
                '        "error"',
                '      );',
                '      return;',
                '    }',
                '',
                '    const minWei = getWei(100000, activeTokenDeployState.spec.weiDecimals);',
                '    if (',
                '      existingToken !== undefined &&',
                '      !isAddress(user) &&',
                '      BigInt(amount) < BigInt(minWei)',
                '    ) {',
                '      displayAlert(',
                '        `Using an existing token as anchor token for genesis requires a minimum amount of 100,000 ${activeTokenDeployState.spec.name} (wei=${minWei}).`,',
                '        "error"',
                '      );',
                '      return;',
                '    }',
                '',
              ].join('\n'),
            },
            {
              id: 'hyperliquidity-checks',
              heading: 'Hyperliquidity',
              code: [
                'const PX_GAP = 0.003;',
                'const MAX_N_ORDERS = 4000;',
                'const MAX_MARKET_CAP_BILLIONS_END = 100;',
                'const MIN_MARKET_CAP_BILLIONS_END = 1;',
                'const MAX_MARKET_CAP_MILLIONS_START = 10;',
                'const MAX_UINT_64 = BigInt("18446744073709551615");',
                '',
                'if (',
                '  startPx === undefined ||',
                '  orderSz === undefined ||',
                '  orderCount === undefined ||',
                '  nSeededLevels === undefined',
                ') {',
                '  displayAlert(',
                '    "Lowest price, order size, number of orders and number of seeded levels must be specified.",',
                '    "error"',
                '  );',
                '  return;',
                '}',
                '',
                'const minStartPx = getMinStartPx(szDecimals);',
                'if (startPx < minStartPx) {',
                '  displayAlert(',
                '    `Final order price must be at least ${round(',
                '      minStartPx,',
                '      szDecimals,',
                '      true',
                '    )}`,',
                '    "error"',
                '  );',
                '  return;',
                '}',
                '',
                'if (startPx * orderSz < 1) {',
                '  displayAlert("First order size must be at least 1 USDC", "error");',
                '  return;',
                '}',
                '',
                'if (!activeTokenDeployState || activeTokenDeployState.spots.length === 0) {',
                '  displayAlert(',
                '    "Unexpected error: spot and token should already be registered.",',
                '    "error"',
                '  );',
                '  return;',
                '}',
                '',
                'if (endMarketCap < MIN_MARKET_CAP_BILLIONS_END * 1e9) {',
                '  displayAlert(',
                '    `Market cap must be >${MIN_MARKET_CAP_BILLIONS_END}B USDC at Hyperliquidity end price`,',
                '    "error"',
                '  );',
                '  return;',
                '}',
                '',
                'if (totalSupply * startPx > MAX_MARKET_CAP_MILLIONS_START * 1e6) {',
                '  displayAlert(',
                '    `Market cap must be <${MAX_MARKET_CAP_MILLIONS_START}M USDC at Hyperliquidity start`,',
                '    "error"',
                '  );',
                '  return;',
                '}',
                '',
                'if (orderCount < 10) {',
                '  displayAlert("Hyperliquidity must have at least 10 orders", "error");',
                '  return;',
                '}',
                '',
                'if ((orderSz * orderCount) / totalSupply <= 0.6) {',
                '  displayAlert("Hyperliquidity must be >60% of total supply", "error");',
                '  return;',
                '}',
                '',
                'if (usdcNeeded > webData.clearinghouseState.withdrawable) {',
                '  displayAlert(',
                '    "Insufficient perps USDC to deploy seeded levels",',
                '    "error"',
                '  );',
                '  return;',
                '}',
              ].join('\n'),
            },
          ],
        },
      ],
    },
    {
      title: 'Trading',
      items: [
        {
          slug: 'trading',
          title: 'Trading',
          index: true,
          blocks: [],
        },
        {
          slug: 'fees',
          title: 'Fees',
          blocks: [
            {
              id: 'fees-intro',
              paragraphs: [
                'Fees are based on your rolling 14 day volume and are assessed at the end of each day in UTC. Sub-account volume counts toward the master account and all sub-accounts share the same fee tier. Vault volume counts toward the master account. Referral rewards apply for a user\'s first $1B in volume and referral discounts apply for a user\'s first $25M in volume.',
                'Maker rebates are paid out continuously on each trade directly to the trading wallet.',
                'There are separate fee schedules for perps vs spot. Perps and spot volume will be counted together to determine your fee tier, and spot volume will count double toward your fee tier. i.e., `(14d weighted volume) = (14d perps volume) + 2 * (14d spot volume)`.',
                'For each user, there is one fee tier across all assets, including perps, HIP-3 perps, and spot. When growth mode is activated for an HIP-3 perp, protocol fees, rebates, volume contributions, and L1 user rate limit contributions are reduced by 90%. HIP-3 deployers can configure an additional fee share between 0-300% (0-100% for growth mode). If the share is above 100%, the protocol fee is also increased to be equal to the deployer fee.',
                'Spot pairs between two spot quote assets have 80% lower taker fees, maker rebates, and user volume contribution.',
                '[Aligned quote assets](/docs/aligned-quote) benefit from 20% lower taker fees, 50% better maker rebates, and 20% more volume contribution toward fee tiers.',
              ],
            },
            {
              id: 'perps-fee-tiers',
              heading: 'Perps fee tiers',
              table: {
                search: true,
                groups: [
                  { label: '', span: 2 },
                  { label: 'Base rate', span: 2 },
                  { label: 'Diamond', span: 2 },
                  { label: 'Platinum', span: 2 },
                  { label: 'Gold', span: 2 },
                  { label: 'Silver', span: 2 },
                  { label: 'Bronze', span: 2 },
                  { label: 'Wood', span: 2 },
                ],
                columns: ['Tier', '14d weighted volume ($)', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker'],
                rows: [
                  ['0', '', '0.045%', '0.015%', '0.0270%', '0.0090%', '0.0315%', '0.0105%', '0.0360%', '0.0120%', '0.0383%', '0.0128%', '0.0405%', '0.0135%', '0.0428%', '0.0143%'],
                  ['1', '>5M', '0.040%', '0.012%', '0.0240%', '0.0072%', '0.0280%', '0.0084%', '0.0320%', '0.0096%', '0.0340%', '0.0102%', '0.0360%', '0.0108%', '0.0380%', '0.0114%'],
                  ['2', '>25M', '0.035%', '0.008%', '0.0210%', '0.0048%', '0.0245%', '0.0056%', '0.0280%', '0.0064%', '0.0298%', '0.0068%', '0.0315%', '0.0072%', '0.0333%', '0.0076%'],
                  ['3', '>100M', '0.030%', '0.004%', '0.0180%', '0.0024%', '0.0210%', '0.0028%', '0.0240%', '0.0032%', '0.0255%', '0.0034%', '0.0270%', '0.0036%', '0.0285%', '0.0038%'],
                  ['4', '>500M', '0.028%', '0.000%', '0.0168%', '0.0000%', '0.0196%', '0.0000%', '0.0224%', '0.0000%', '0.0238%', '0.0000%', '0.0252%', '0.0000%', '0.0266%', '0.0000%'],
                  ['5', '>2B', '0.026%', '0.000%', '0.0156%', '0.0000%', '0.0182%', '0.0000%', '0.0208%', '0.0000%', '0.0221%', '0.0000%', '0.0234%', '0.0000%', '0.0247%', '0.0000%'],
                  ['6', '>7B', '0.024%', '0.000%', '0.0144%', '0.0000%', '0.0168%', '0.0000%', '0.0192%', '0.0000%', '0.0204%', '0.0000%', '0.0216%', '0.0000%', '0.0228%', '0.0000%'],
                ],
              },
            },
            {
              id: 'spot-fee-tiers',
              heading: 'Spot fee tiers',
              table: {
                search: true,
                groups: [
                  { label: 'Spot', span: 2 },
                  { label: 'Base rate', span: 2 },
                  { label: 'Diamond', span: 2 },
                  { label: 'Platinum', span: 2 },
                  { label: 'Gold', span: 2 },
                  { label: 'Silver', span: 2 },
                  { label: 'Bronze', span: 2 },
                  { label: 'Wood', span: 2 },
                ],
                columns: ['Tier', '14d weighted volume ($)', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker', 'Taker', 'Maker'],
                rows: [
                  ['0', '', '0.070%', '0.040%', '0.0420%', '0.0240%', '0.0490%', '0.0280%', '0.0560%', '0.0320%', '0.0595%', '0.0340%', '0.0630%', '0.0360%', '0.0665%', '0.0380%'],
                  ['1', '>5M', '0.060%', '0.030%', '0.0360%', '0.0180%', '0.0420%', '0.0210%', '0.0480%', '0.0240%', '0.0510%', '0.0255%', '0.0540%', '0.0270%', '0.0570%', '0.0285%'],
                  ['2', '>25M', '0.050%', '0.020%', '0.0300%', '0.0120%', '0.0350%', '0.0140%', '0.0400%', '0.0160%', '0.0425%', '0.0170%', '0.0450%', '0.0180%', '0.0475%', '0.0190%'],
                  ['3', '>100M', '0.040%', '0.010%', '0.0240%', '0.0060%', '0.0280%', '0.0070%', '0.0320%', '0.0080%', '0.0340%', '0.0085%', '0.0360%', '0.0090%', '0.0380%', '0.0095%'],
                  ['4', '>500M', '0.035%', '0.000%', '0.0210%', '0.0000%', '0.0245%', '0.0000%', '0.0280%', '0.0000%', '0.0298%', '0.0000%', '0.0315%', '0.0000%', '0.0333%', '0.0000%'],
                  ['5', '>2B', '0.030%', '0.000%', '0.0180%', '0.0000%', '0.0210%', '0.0000%', '0.0240%', '0.0000%', '0.0255%', '0.0000%', '0.0270%', '0.0000%', '0.0285%', '0.0000%'],
                  ['6', '>7B', '0.025%', '0.000%', '0.0150%', '0.0000%', '0.0175%', '0.0000%', '0.0200%', '0.0000%', '0.0213%', '0.0000%', '0.0225%', '0.0000%', '0.0238%', '0.0000%'],
                ],
              },
            },
            {
              id: 'staking-tiers',
              heading: 'Staking tiers',
              table: {
                columns: ['Tier', 'HYPE staked', 'Trading fee discount'],
                rows: [
                  ['Wood', '>10', '5%'],
                  ['Bronze', '>100', '10%'],
                  ['Silver', '>1,000', '15%'],
                  ['Gold', '>10,000', '20%'],
                  ['Platinum', '>100,000', '30%'],
                  ['Diamond', '>500,000', '40%'],
                ],
              },
            },
            {
              id: 'maker-rebates',
              heading: 'Maker rebates',
              table: {
                columns: ['Tier', '14d weighted maker volume', 'Maker fee'],
                rows: [
                  ['1', '>0.5%', '-0.001%'],
                  ['2', '>1.5%', '-0.002%'],
                  ['3', '>3.0%', '-0.003%'],
                ],
              },
            },
            {
              id: 'maker-rebates-note',
              paragraphs: [
                'On most other protocols, the team or insiders are the main beneficiaries of fees. On Hyperliquid, fees are entirely directed to the community (HLP, the assistance fund, and deployers). Spot and HIP-3 perp deployers may choose to keep up to 50% of trading fees generated by their deployed assets. The assistance fund uses the system address `0xfefefefefefefefefefefefefefefefefefefefe`. It converts trading fees to HYPE in a fully automated manner as part of the L1 execution. HYPE in the assistance fund is burned, removing the tokens permanently from the circulating and total supply.',
              ],
            },
            {
              id: 'growth-mode',
              heading: 'Growth mode for HIP-3 perps',
              paragraphs: [
                'When a deployer activates growth mode, there is a ≥90% reduction on the all-in fees. Rebates and volume contributions will also be ≥90% lower. Growth mode applies on top of other multipliers, such as staking discounts. The following two conditions apply for growth mode:',
              ],
              steps: [
                'The deployer fee scale must be set between 0 and 10. As a reminder, deployer fee scale is the amount the deployer keeps as a percentage of the user\'s fees before applying aligned stablecoin collateral discount, if applicable. For more information, see: HIP-3 deployer actions. Setting growth mode has a 30 day cooldown per asset.',
                {
                  text: 'The markets must be entirely disjoint from existing validator-operated perps to prevent parasitic volume. For example, the below are not eligible for growth mode. This list of examples is illustrative and not comprehensive. Similar to delistings, the ultimate decider for disabling ineligible growth mode perps is onchain validator vote.',
                  steps: [
                    'Crypto perps against any collateral',
                    'Perps on crypto indexes, ETFs, or other baskets of crypto assets',
                    'Perps on mathematical combinations including crypto assets, such as a linear combination of BTC and another asset\'s price',
                    'Perps on vehicles or wrappers that hold primarily crypto assets',
                    'Perps tracking gold price, because PAXG-USDC already tracks gold price',
                  ],
                },
              ],
            },
            {
              id: 'growth-mode-summary',
              paragraphs: [
                'In summary, the baseline all-in taker rate under growth mode will be between 0.0045%-0.009% (5-10x lower than the 0.045% baseline fee for validator-operated perps).',
              ],
            },
            {
              id: 'staking-linking',
              heading: 'Staking linking',
              paragraphs: [
                'A "staking user" and a "trading user" can be linked so that the staking user\'s HYPE staked can be attributed to the trading user\'s fees. A few important points to note:',
              ],
              items: [
                {
                  text: 'The staking user and the trading user must be controlled by the same user. For security purposes, the staking user will be able to unilaterally transfer all funds from the trading user to the staking user\'s account in a single irreversible transaction. A trading user should therefore never link to a staking user that is controlled by another user.',
                  items: [
                    {
                      text: 'A staking user may send an EIP-712 signed action with primary type',
                      code: 'HyperliquidTransaction:StakingLinkDisableTradingUser and payload {tradingUser: String, nonce: Number} that renders the trading user unusable and funds locked. In 1 year after locking, the funds from the trading user are automatically transferred to the staking user. This action is irreversible and not recommended under normal operation.',
                    },
                  ],
                },
                'Linking is permanent. Unlinking is not supported.',
                'The staking user will not receive any staking-related fee discount after being linked.',
                'Linking requires the trading user to send an action first, and then the staking user to finalize the link. See ["Link Staking"](https://app.hyperliquid.xyz/portfolio) at [app.hyperliquid.xyz/portfolio](https://app.hyperliquid.xyz/portfolio) for details.',
                'No action is required if you plan to trade and stake from the same address.',
              ],
            },
            {
              id: 'outcome-tokens',
              heading: 'Outcome tokens',
              paragraphs: [
                'Outcome trading only charges fees when closing or settling, not when opening outcome positions. Only fee-paying volume is counted for outcome trading. There are 6 cases for outcome trades which are special cases of this logic:',
              ],
              plainList: true,
              items: [
                '1. Minting, no one pays fee: no volume is counted',
                '2a. Normal Trade where one side pays fee: both users get `fee_paying_px * sz`',
                '2b. Normal Trade where no one pays fee: no volume is counted',
                '3a. Burning, both sides pay fee: both users get `(maker_px + taker_px) * sz = 1 * sz`',
                '3b. Burning, only taker pays fee: both users get `taker_px * sz`',
                '4. Settlement: each user gets `settle_fraction * sz`',
              ],
            },
            {
              id: 'outcome-tokens-note',
              paragraphs: [
                'Outcome trading does not support rebates. Users who would receive rebates for spot and perp trading pay zero fees on maker orders.',
              ],
            },
            {
              id: 'fee-formula',
              heading: 'Fee formula for developers',
              code: [
                'type Args =',
                '  | {',
                '      type: "spot";',
                '      isStablePair: boolean;',
                '    }',
                '  | {',
                '      type: "perp";',
                '      deployerFeeScale: number;',
                '      growthMode: boolean;',
                '    };',
                '',
                'function feeRates(',
                '  fees: { makerRate: number; takerRate: number }, // fees from userFees info endpoint',
                '  activeReferralDiscount: number, // number from userFees info endpoint',
                '  isAlignedQuoteToken: boolean,',
                '  args: Args,',
                ') {',
                '  const scaleIfStablePair = args.type === "spot" && args.isStablePair ? 0.2 : 1;',
                '  let scaleIfHip3 = 1;',
                '  let growthModeScale = 1;',
                '  let deployerShare = 0;',
                '  if (args.type === "perp") {',
                '    scaleIfHip3 =',
                '      args.deployerFeeScale < 1',
                '        ? args.deployerFeeScale + 1',
                '        : args.deployerFeeScale * 2;',
                '    deployerShare =',
                '      args.deployerFeeScale < 1',
                '        ? args.deployerFeeScale / (1 + args.deployerFeeScale)',
                '        : 0.5;',
                '    growthModeScale = args.growthMode ? 0.1 : 1;',
                '  }',
                '',
                '  let makerPercentage =',
                '    fees.makerRate * 100 * scaleIfStablePair * growthModeScale;',
                '  if (makerPercentage > 0) {',
                '    makerPercentage *= scaleIfHip3 * (1 - activeReferralDiscount);',
                '  } else {',
                '    const makerRebateScaleIfAlignedQuoteToken = isAlignedQuoteToken',
                '      ? (1 - deployerShare) * 1.5 + deployerShare',
                '      : 1;',
                '    makerPercentage *= makerRebateScaleIfAlignedQuoteToken;',
                '  }',
                '',
                '  let takerPercentage =',
                '    fees.takerRate *',
                '    100 *',
                '    scaleIfStablePair *',
                '    scaleIfHip3 *',
                '    growthModeScale *',
                '    (1 - activeReferralDiscount);',
                '  if (isAlignedQuoteToken) {',
                '    const takerScaleIfAlignedQuoteToken = isAlignedQuoteToken',
                '      ? (1 - deployerShare) * 0.8 + deployerShare',
                '      : 1;',
                '    takerPercentage *= takerScaleIfAlignedQuoteToken;',
                '  }',
                '',
                '  return { makerPercentage, takerPercentage };',
                '}',
              ].join('\n'),
            },
          ],
        },
        {
          slug: 'sub-accounts',
          title: 'Sub-accounts',
          blocks: [
            {
              id: 'sub-accounts-intro',
              paragraphs: [
                'Up to 10 sub-accounts can be created after reaching $100,000 in volume. Every additional $100M in volume enables the ability to create 1 additional sub-account, up to a maximum of 80 sub-accounts.',
                'Sub-accounts share the same fee tiers as the master account, but referral discounts do not apply to sub-accounts.',
                'The number of API wallets available starts at 3 for all master accounts and increases by 2 per sub-account. Refer to the [API Docs](/docs/dev-api) for trading via sub-account.',
              ],
            },
          ],
        },
        {
          slug: 'builder-codes',
          title: 'Builder codes',
          blocks: [
            {
              id: 'builder-codes-intro',
              paragraphs: [
                '**Note:** The term "builder" in the context of builder codes does not refer to block builders within consensus, but rather "defi builders" who build applications on Hyperliquid.',
                'Builder codes allow builders to receive a fee on fills that they send on behalf of a user. They are set per-order for maximal flexibility. The user must approve a maximum builder fee for each builder, and can revoke permissions at any time. Builder codes are processed entirely onchain as part of the fee logic.',
                'In order to use builder codes, the end user would first approve a max fee for the builder address via the `ApproveBuilderFee` action. This action must be signed by the user\'s main wallet, not an agent/API wallet. The builder must have at least 100 USDC in perps account value and must use standard as the account abstraction mode.',
                'Builder codes currently only apply to fees that are collected in the quote or collateral asset. In other words, builder codes do not apply to the buying side of spot trades but apply to both sides of perp trades. Builder fees charged can be at most 0.1% on perps and 1% on spot.',
                'Once the authorization is complete, future order actions sent on behalf of the user may include an optional builder parameter: `{"b": address, "f": number}`. `b` is the address of the builder and `f` is the builder fee to charge in tenths of basis points. i.e. a value of 10 means 1 basis point.',
                'Builders can claim fees from builder codes through the usual referral reward claim process.',
                'Each user can have a maximum of 10 active builder code approvals at a time.',
                'For example code see the Python SDK [https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/examples/basic_builder_fee.py](https://github.com/hyperliquid-dex/hyperliquid-python-sdk/blob/master/examples/basic_builder_fee.py)',
              ],
            },
            {
              id: 'api-for-builders',
              heading: 'API for builders',
              paragraphs: [
                'The approved maximum builder fee for a user can be queried via an info request `{"type": "maxBuilderFee", "user": "0x...", "builder": "0x..."}`.',
                'The total builder fees collected for a builder is part of the referral state response from info request `{"type": "referral", "user": "0x..."}`.',
                'The trades that use a particular builder code are uploaded in compressed LZ4 format to',
                'https://stats-data.hyperliquid.xyz/Mainnet/builder_fills/[builder_address]/[YYYYMMDD].csv.lz4',
                'e.g.',
                'https://stats-data.hyperliquid.xyz/Mainnet/builder_fills/0x123.../20241031.csv.lz4',
                '**Important:** Note that these URLs are case sensitive, and require that `builder_address` be entirely lowercase.',
              ],
            },
          ],
        },
        {
          slug: 'perpetual-assets',
          title: 'Perpetual assets',
          blocks: [
            {
              id: 'perpetual-assets-intro',
              paragraphs: [
                'Hyperliquid currently supports trading of 100+ assets. Assets are added according to community input. Ultimately Hyperliquid will feature a decentralized and permissionless listing process.',
                'Max leverage varies by asset, ranging from 3x to 40x. Maintenance margin is half of the initial margin at max leverage. E.g., if max leverage is 20x, the maintenance margin is 2.5%.',
              ],
            },
          ],
        },
        {
          slug: 'contract-specifications',
          title: 'Contract specifications',
          blocks: [
            {
              id: 'crypto-perps',
              heading: 'Crypto Perps',
              paragraphs: [
                'Hyperliquid perpetuals are derivatives products without expiration date. Instead, they rely on funding payments to ensure convergence to the underlying spot price over time. See [Funding](/docs/funding) for more information.',
                'Hyperliquid has one main style of margining for perpetual contracts: USDC margining, USDT denominated linear contracts. That is, the oracle price is denominated in USDT, but the collateral is USDC. This allows for the best combination of liquidity and accessibility. Note that no conversions with the USDC/USDT exchange rate are applied, so these contracts are technically quanto contracts where USDT pnl is denominated in USDC.',
                'When the spot asset\'s primary source of liquidity is USDC denominated, the oracle price is denominated in USDC. Currently, the only USDC-denominated perpetual contracts are PURR-USD and HYPE-USD, where the most liquid spot oracle source is Hyperliquid spot.',
                'Hyperliquid\'s contract specifications are simpler than most platforms. There are few contract-specific details and no address-specific restrictions.',
              ],
              table: {
                search: true,
                spec: true,
                columns: ['', ''],
                rows: [
                  ['Instrument type', 'Linear perpetual'],
                  ['Contract', '1 unit of underlying spot asset'],
                  ['Underlying asset / ticker', 'Hyperliquid oracle index of underlying spot asset'],
                  ['Initial margin fraction', '1 / (leverage set by user)'],
                  ['Maintenance margin fraction', 'Half of maximum initial margin fraction'],
                  ['Mark price', 'See here'],
                  ['Delivery / expiration', 'N/A (funding payments every hour)'],
                  ['Position limit', 'N/A'],
                  ['Account type', 'Per-wallet cross or isolated margin'],
                  ['Funding impact notional', '20000 USDC for BTC and ETH\n6000 USDC for all other assets'],
                  ['Maximum market order value', '$30,000,000 for max leverage >= 25, $5,000,000 for max leverage in [20, 25), $2,000,000 for max leverage in [10, 20), otherwise $500,000'],
                  ['Maximum limit order value', '10 * maximum market order value'],
                ],
              },
            },
            {
              id: 'recurring-outcomes',
              heading: 'Recurring outcomes',
              paragraphs: [
                'Recurring outcomes are automatically deployed and settled by the protocol on a fixed cadence. The specification for the current instance of the recurring outcome is found in the `description` field of `outcomeMeta`.',
              ],
            },
            {
              id: 'binary',
              heading: 'Binary',
              plain: true,
              code: '"class:priceBinary|underlying:BTC|expiry:20260503 0600|targetPrice:78213|period:1d"',
            },
            {
              id: 'binary-settlement',
              paragraphs: [
                'The target price is computed using a linear interpolation between the mark price updates immediately before and immediately after the settlement timestamp. Precisely, the contract settles to YES if and only if `markPrice0 * (settlementTime - t0) / (t1 - t0) * (markPrice1 - markPrice0) >= targetPrice` where `t0` and `t1` are the timestamps of mark price updates immediately before and after `settlementTime`.',
              ],
            },
            {
              id: 'multi-price',
              heading: 'Multi-price',
              plain: true,
              code: '"class:priceBucket|underlying:BTC|expiry:20260507-0745|priceThresholds:81538,81783|period',
            },
            {
              id: 'multi-price-buckets',
              paragraphs: [
                'There are three price buckets depending on the target price at the time of settlement: < P1, [P1, P2) and >= P2. Exactly one of the 3 outcomes settles to 1 and the others settle to 0. The target price computation uses the same interpolation as binary markets described above.',
              ],
            },
            {
              id: 'uniqueness',
              heading: 'Uniqueness',
              paragraphs: [
                'There is guaranteed to be at most one recurring series for each `(seriesType, underlying, period)` combination.',
              ],
            },
          ],
        },
        {
          slug: 'margining',
          title: 'Margining',
          blocks: [
            {
              id: 'margining-intro',
              paragraphs: [
                'Margin computations follow similar formulas to major centralized derivatives exchanges.',
              ],
            },
            {
              id: 'margin-mode',
              heading: 'Margin Mode',
              paragraphs: [
                'When opening a position, a margin mode is selected. **Cross margin** is the default, which allows for maximal capital efficiency by sharing collateral between all other cross margin positions. **Isolated margin** is also supported, which allows an asset\'s collateral to be constrained to that asset. Liquidations in that asset do not affect other isolated positions or cross positions. Similarly, cross liquidations or other isolated liquidations do not affect the original isolated position.',
                'Some assets are **strict isolated**, which functions the same as isolated margin with the additional constraint that margin cannot be removed. Margin is proportionally removed as the position is closed.',
              ],
            },
            {
              id: 'hip3-margin-modes',
              heading: 'HIP-3 Margin Modes',
              paragraphs: [
                'When users have perp positions across multiple DEXs, cross margin behaves different depending on the user\'s account abstraction. For unified account and portfolio margin, the user\'s cross margin positions in DEXs with the same collateral all share margin. For standard abstraction, cross margin only applies to the assets within the same DEX. See here for more details.',
                'HIP-3 DEXs also support "no cross" margin mode, which allows isolated margin with margin removal enabled, but does not allow cross margin.',
              ],
            },
            {
              id: 'initial-margin-leverage',
              heading: 'Initial Margin and Leverage',
              paragraphs: [
                'Leverage can be set by a user to any integer between 1 and the max leverage. Max leverage depends on the asset.',
                'The margin required to open a position is `position_size * mark_price / leverage`. The initial margin is used by the position and cannot be withdrawn for cross margin positions. Isolated positions support adding and removing margin after opening the position. Unrealized pnl for cross margin positions will automatically be available as initial margin for new positions, while isolated positions will apply unrealized pnl as additional margin for the open position.',
                'The leverage of an existing position can be increased without closing the position. Leverage is only checked upon opening a position. Afterwards, the user is responsible for monitoring the leverage usage to avoid liquidation. Possible actions to take on positions with negative unrealized pnl include partially or fully closing the position, adding margin (if isolated), and depositing USDC (if cross).',
              ],
            },
            {
              id: 'unrealized-pnl',
              heading: 'Unrealized PNL and transfer margin requirements',
              paragraphs: [
                'Unrealized pnl can be withdrawn from isolated positions or cross account, but only if the remaining margin is at least 10% of the total notional position value of all open positions. The margin remaining must also meet the initial margin requirement, i.e. `transfer_margin_required = max(initial_margin_required, 0.1 * total_position_value)`.',
                'Here, "transferring" includes any action that removes margin from a position, other than trading. Examples include withdrawals, transfer to spot wallet, and isolated margin transfers.',
              ],
            },
            {
              id: 'maintenance-margin',
              heading: 'Maintenance Margin and Liquidations',
              paragraphs: [
                'Cross positions are liquidated when the account value (including unrealized pnl) is less than the maintenance margin times the total open notional position. The maintenance margin is currently set to half of the initial margin at max leverage.',
                'Isolated positions are liquidated by the same maintenance margin logic, but the only inputs to the computation are the isolated margin and the notional value of the isolated position.',
              ],
            },
          ],
        },
        {
          slug: 'account-abstraction',
          title: 'Account abstraction modes',
          blocks: [
            {
              id: 'abstraction-modes',
              paragraphs: [
                'A user\'s account abstraction mode determines how spot and perps balances interact, and whether various assets are used as collateral for perps trading.',
                'The supported modes are:',
              ],
              steps: [
                'Unified account (recommended for most users): single balance for each asset. This balance collateralizes all cross margin positions in that asset and is unified with spot balance in that asset. For example, USDC balance is the single source for validator-operated perps, XYZ perps, and spot trading against USDC as a quote asset. USDT spot balance is the single source for CASH perps and spot trading against USDT as a quote asset.',
                'Portfolio margin (most capital efficient): single portfolio unifying all eligible assets, which are currently HYPE, BTC, USDC, USDT. See [Portfolio margin](/docs/portfolio-margin) for more details.',
                'Manual / Standard (recommended for market makers, high volume automated users, and deployers/builders): separate perp and spot balances, separate DEX balances. Cross margin applies to each DEX separately.',
              ],
            },
            {
              id: 'abstraction-discontinued',
              paragraphs: [
                'There is one more mode that was discontinued, included here for completeness:',
              ],
              steps: [
                'DEX abstraction (discontinued): USDC balances default to perps balance, all other collateral defaults to spot balance. **IMPORTANT:** Cross margin on HIP-3 DEXs does not behave intuitively for DEX abstraction users.',
              ],
              start: 4,
            },
            {
              id: 'abstraction-details',
              heading: 'Important details',
              steps: [
                'Builder code addresses must be in standard mode to accrue builder fees',
                'Portfolio margin and unified account are limited to 50k user actions per day. Standard mode has no such restrictions.',
                'For API users, unified account and portfolio margin show all balances and holds in the spot clearinghouse state. Individual perp dex user states are not meaningful.',
              ],
            },
            {
              id: 'abstraction-links',
              paragraphs: [
                'See [Python SDK](https://github.com/hyperliquid-dex/hyperliquid-python-sdk) and [API docs](/docs/dev-api) for examples on the agent- and user-signed actions for changing account abstraction modes.',
              ],
            },
            {
              id: 'unified-account-ratio',
              heading: 'Unified Account Ratio',
              paragraphs: [
                'To compute the precise unified account ratio for monitoring liquidation risk:',
              ],
              code: [
                'function computeUnifiedAccountRatio(',
                '  multiverse: Record<string, { index: number; collateralToken: number }>,',
                '  perpDexStates: Array<{',
                '    clearinghouseState: {',
                '      crossMaintenanceMarginUsed: number;',
                '      assetPositions: Array<{',
                '        position: { leverage: { type: string }; marginUsed: number };',
                '      }>;',
                '    };',
                '  }>,',
                '  spotBalances: Array<{ token: number; total: number }>,',
                '): number {',
                '  const indexToCollateralToken: Record<number, number> = {};',
                '  for (const meta of Object.values(multiverse)) {',
                '    indexToCollateralToken[meta.index] = meta.collateralToken;',
                '  }',
                '',
                '  const crossMarginByToken: Record<number, number> = {};',
                '  const isolatedMarginByToken: Record<number, number> = {};',
                '',
                '  for (let index = 0; index < perpDexStates.length; index++) {',
                '    const dex = perpDexStates[index];',
                '    const token = indexToCollateralToken[index];',
                '    if (dex === undefined || token === undefined) continue;',
                '',
                '    crossMarginByToken[token] =',
                '      (crossMarginByToken[token] ?? 0) +',
                '      dex.clearinghouseState.crossMaintenanceMarginUsed;',
                '',
                '    for (const ap of dex.clearinghouseState.assetPositions) {',
                '      if (ap.position.leverage.type === "isolated") {',
                '        isolatedMarginByToken[token] =',
                '          (isolatedMarginByToken[token] ?? 0) + ap.position.marginUsed;',
                '      }',
                '    }',
                '  }',
                '',
                '  let maxRatio = 0;',
                '  for (const [tokenStr, crossMargin] of Object.entries(crossMarginByToken)) {',
                '    const token = Number(tokenStr);',
                '    const spotTotal = spotBalances.find((b) => b.token === token)?.total ?? 0;',
                '    const isolatedMargin = isolatedMarginByToken[token] ?? 0;',
                '    const available = spotTotal - isolatedMargin;',
                '    if (available > 0) {',
                '      maxRatio = Math.max(maxRatio, crossMargin / available);',
                '    }',
                '  }',
                '',
                '  return maxRatio;',
                '}',
              ].join('\n'),
            },
          ],
        },
        ...[
        {
          slug: 'portfolio-margin',
          title: 'Portfolio margin',
          blocks: [
            {
              id: 'portfolio-margin-intro',
              paragraphs: [
                'Under portfolio margin, a user\'s spot and perps trading are unified for greater capital efficiency. Furthermore, portfolio margin accounts automatically earn yield on all borrowable assets not actively used for trading.',
                'Portfolio margin unlocks functionality such as the carry trade where a spot balance is offset by a short perps position, collateralized by the spot balance. Spot and perp pnl offset each other, protecting against liquidation on the perp position. More generally, spot and perps trading can be performed from a single unified balance. For example, a user could also hold HYPE and immediately buy BTC on the BTC/USDC book. All HIP-3 DEXs are included in portfolio margin, though not all HIP-3 DEX collateral assets are borrowable. Future HyperCore asset classes and primitives will support portfolio margin as well.',
                'Users can supply eligible quote assets to earn yield. This synergizes and composes with HyperEVM lending protocols. In a future upgrade, CoreWriter will expose the same supply action for smart contracts. Portfolio margin intentionally does not bring a full-fledged lending market to HyperCore, as that is best built by independent teams on the EVM. For example, HyperCore lending is not tokenized, but an EVM protocol could do so by launching a fully onchain yield-bearing ERC20 token contract through CoreWriter and precompiles. Portfolio margin introduces organic demand to borrow and should expand the value proposition of teams building on the HyperEVM.',
                '**IMPORTANT:** Portfolio margin is a complex technical upgrade and requires bootstrapping the supply side for borrowable assets. Portfolio margin accounts will fall back to non-portfolio margin behavior when caps are hit. The following requirements apply:',
              ],
              items: [
                'Master account >$5M in weighted volume or account value >$10k',
                'Account value <$25M',
                'USDT: 50M USDT global supply cap, 10M USDT global borrow cap, 5M USDT user supply cap, 1M USDT user borrow cap',
                'USDC: 1B USDC global supply cap, 500M USDC global borrow cap, 250M USDC user supply cap, 50M USDC user borrow cap',
                'HYPE: 25M HYPE global supply cap, 1M HYPE user supply cap',
                'BTC: 5k BTC global supply cap, 200 BTC user supply cap',
              ],
            },
            {
              id: 'ltv-and-borrowing',
              heading: 'LTV and borrowing',
              paragraphs: [
                'Under portfolio margin, eligible collateral assets have an LTV (loan-to-value) ratio between 0 and 1. HYPE has an LTV of 0.65 and BTC has an LTV of 0.5. When placing spot and perp orders under portfolio margin, insufficient balance will automatically borrowed against eligible collateral up to `token_balance * borrow_oracle_price * ltv`, where price is denominated in the asset being borrowed.',
                'Borrowed assets accrue interest continuously, and are indexed hourly to match the perp funding interval. Portfolio margin users pay interest on borrowed assets and earn interest on idle assets according to the same rate. The borrow interest rate for stablecoins is set at `0.05 + 4.75 * max(0, utilization - 0.8)` APY, compounded continuously depending on the instantaneous value of `utilization = total_borrowed_value / total_supplied_value`. Earned interest is accrued proportionally to all suppliers. The protocol retains 10% of borrowed interest as a buffer for future liquidations.',
              ],
            },
            {
              id: 'carry-trade',
              heading: 'Example: Carry trade',
              paragraphs: [
                'The carry trade becomes significantly more capital efficient with portfolio margin, as there is no trading cost to rebalance over significant price ranges. A portfolio margin account\'s spot borrow and perps pnl offset each other for accounting. The trader still needs to account for external factors such as funding, interest, and drift between spot and perp prices.',
                'For example, a user holds 1 BTC in spot and shorts 1 BTC-USDC perp at 10x leverage. If BTC\'s price is 100k, the user only pays interest on the 1/10 initial margin but earns funding on the full 100k position. If BTC\'s price moves down to 50k, the trader has unrealized pnl in USDC. The trader can choose to maintain the notional value of the trade by buying more spot BTC and increasing the perp short. If BTC\'s price moves up to 150k, portfolio margin automatically borrows 50k USDC against the spot BTC, now worth 150k. The user can sell BTC and close the perp position to maintain the notional exposure of the funding trade. If BTC\'s price moves up to 200k, the trader must reduce the notional exposure of the funding trade to avoid a borrow-lend liquidation.',
                'Note that the hedged price range increased dramatically compared to the same trade without portfolio margin, where the perp leg is collateralized by USDC.',
              ],
            },
            {
              id: 'portfolio-liquidations',
              heading: 'Liquidations',
              plain: true,
              paragraphs: [
                'Portfolio margin is a generalization of cross margin. Instead of margining all perp positions within one DEX together, all cross margin perp positions and spot balances are collectively margined together within one account. Sub-accounts are still treated separately under portfolio margin.',
                'Liquidations are triggered when the entire portfolio margin account is below its portfolio maintenance margin requirement. Users can monitor this requirement via the portfolio margin ratio, defined as',
              ],
              code: [
                'portfolio_margin_ratio = max {borrowable_token}',
                '(portfolio_maintenance_requirement(borrowable_token) /',
                'portfolio_liquidation_value(borrowable_token))',
                '',
                'where',
                '',
                'portfolio_maintenance_requirement(token) = min_borrow_offset + sum {dex}',
                'cross_maintenance_margin(dex) + borrowed_size_for_maintenance(token) *',
                'borrow_oracle_price(token)',
                '',
                'portfolio_liquidation_value(token) = portfolio_balance(token) + min(borrow_cap(token),',
                'min(portfolio_balance(token), supply_cap(token)) * borrow_oracle_price(token) *',
                'liquidation_threshold(token))',
                '',
                'liquidation_threshold(token) = 0.5 + 0.5 * LTV(token)',
                '',
                'borrow_oracle_price(token) = median(HL_spot_USDC_price, HL_perp_mark_price *',
                'USDT_USDC_oracle, HL_perp_oracle_price * USDT_USDC_oracle)',
                '',
                'USDT_USDC_oracle = 1 / HL_spot_oracle_price(USDC)',
                '',
                'min_borrow_offset = 20 USDC',
              ].join('\n'),
            },
            {
              id: 'portfolio-liquidation-rules',
              paragraphs: [
                'The account becomes liquidatable when `portfolio_margin_ratio > 0.95`. All notional values in the above definition are converted to USDC using `borrow_oracle_price(token)`.',
                'After borrow caps are hit, additional margin used must be supplied by the user using the settlement asset regardless of whether portfolio margin is active.',
                'Depending on the order of oracle price updates, either perp positions or spot borrows may be liquidated first. In other words, once portfolio margin ratio is liquidatable, users should not expect a deterministic liquidation sequence.',
                'Portfolio margin liquidations are taken over directly by the backstop liquidator at system address `0xbbb...b`. If the user health is below the full liquidation threshold, the supplied assets with positive LTV and borrowed assets are fully taken over by the backstop liquidator. If the user health is between the partial liquidation and full liquidation threshold, supplied assets with positive LTV and borrowed assets are instead taken over in 20% intervals, stopping as soon as the user is no longer liquidatable. The slippage threshold for takeover is `size_liquidated * oracle_price * (LTV(asset) + 2) / 3 * width` where width is `3M USDC` for HYPE and `300K USDC` for BTC. The backstop liquidator converts collateral assets to debt assets for repayment, using a TWAP with a half life of 10 minutes. Unlike perps, there is no market liquidation phase, as spot books have less consistent liquidity than perps.',
              ],
            },
          ],
        },
        {
          slug: 'margin-tiers',
          title: 'Margin tiers',
          blocks: [
            {
              id: 'margin-tier-formula',
              paragraphs: [
                'Like most centralized exchanges, the tiered leverage formula on Hyperliquid is as follows:',
              ],
              plain: true,
              code: 'maintenance_margin = notional_position_value * maintenance_margin_rate -\nmaintenance_deduction',
            },
            {
              id: 'margin-tier-rate',
              paragraphs: [
                'On Hyperliquid, `maintenance_margin_rate` and `maintenance_deduction` depend only on the margin tiers, not the asset.',
              ],
              plain: true,
              code: 'maintenance_margin_rate(tier = n) = (Initial Margin Rate at Maximum leverage at tier n) /\n2',
            },
            {
              id: 'margin-tier-example',
              paragraphs: [
                'For example, at 20x max leverage, `maintenance_margin_rate = 2.5%`.',
                'Maintenance deduction is defined at each tier to account for the different maintenance margin rates used at previous tiers:',
              ],
            },
            {
              id: 'margin-tier-deduction-zero',
              plain: true,
              code: 'maintenance_deduction(tier = 0) = 0',
            },
            {
              id: 'margin-tier-deduction',
              plain: true,
              code: 'maintenance_deduction(tier = n) = maintenance_deduction(tier = n - 1) +\nnotional_position_lower_bound(tier = n) * (maintenance_margin_rate(tier = n) -\nmaintenance_margin_rate(tier = n - 1)) for n > 0',
            },
            {
              id: 'margin-tier-note',
              paragraphs: [
                'In other words, maintenance deduction is defined so that new positions opened at each tier increase maintenance margin at `maintenance_margin_rate`, while having the total maintenance margin be a continuous function of position size.',
                'Margin tables have unique IDs and the tiers can be found in the `meta` info response. For IDs less than 50, there is a single tier with max leverage equal to the ID.',
              ],
            },
            {
              id: 'mainnet-margin-tiers',
              heading: 'Mainnet Margin Tiers',
              paragraphs: [
                'Mainnet margin tiers are enabled for the assets below:',
              ],
            },
            {
              id: 'tier-btc',
              heading: 'BTC',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-150M', '40'],
                  ['>150M', '20'],
                ],
              },
            },
            {
              id: 'tier-eth',
              heading: 'ETH',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-100M', '25'],
                  ['>100M', '15'],
                ],
              },
            },
            {
              id: 'tier-sol',
              heading: 'SOL',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-70M', '20'],
                  ['>70M', '10'],
                ],
              },
            },
            {
              id: 'tier-xrp',
              heading: 'XRP',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-40M', '20'],
                  ['>40M', '10'],
                ],
              },
            },
            {
              id: 'tier-mainnet-10',
              heading: 'AAVE, ADA, APT, AVAX, BCH, CRV, DOGE, ENA, FARTCOIN, HYPE, kBONK, kPEPE, LINK, LTC, NEAR, PUMP, SUI, TRUMP, UNI, WLD, ZEC',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-20M', '10'],
                  ['>20M', '5'],
                ],
              },
            },
            {
              id: 'tier-mainnet-5',
              heading: 'ARB, BNB, DOT, JUP, kSHIB, MKR, ONDO, PAXG, TON, TRX, XPL',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-3M', '10'],
                  ['>3M', '5'],
                ],
              },
            },
            {
              id: 'testnet-margin-tiers',
              heading: 'Testnet Margin Tiers',
              paragraphs: [
                'The tiers on testnet are lower than mainnet, for ease of testing.',
              ],
            },
            {
              id: 'tier-testnet-10k',
              heading: 'ARB, ATOM, AVAX, FARTCOIN, ICP, TAO - testnet only',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-10k', '10'],
                  ['>10k', '5'],
                ],
              },
            },
            {
              id: 'tier-testnet-20k',
              heading: 'DOGE, TIA, SUI, kSHIB, AAVE, TON - testnet only',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-20k', '10'],
                  ['>20k', '5'],
                ],
              },
            },
            {
              id: 'tier-testnet-eth',
              heading: 'ETH - testnet only',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-20k', '25'],
                  ['20-50k', '10'],
                  ['>50k', '5'],
                ],
              },
            },
            {
              id: 'tier-testnet-btc',
              heading: 'BTC - testnet only',
              level: 3,
              table: {
                columns: ['Notional Position Value (USDC)', 'Max Leverage'],
                rows: [
                  ['0-10k', '40'],
                  ['10-50k', '25'],
                  ['>50k', '10'],
                ],
              },
            },
          ],
        },
        ...[
          ['robust-price-indices', 'Robust price indices'],
          ['liquidations', 'Liquidations'],
          ['auto-deleveraging', 'Auto-deleveraging'],
          ['funding', 'Funding'],
          ['trading-order-book', 'Order book'],
          ['order-types', 'Order types'],
          ['tp-sl', 'Take profit and stop loss orders (TP/SL)'],
          ['entry-price-pnl', 'Entry price and pnl'],
          ['self-trade-prevention', 'Self-trade prevention'],
          ['hyperps', 'Hyperps'],
          ['delisting', 'Delisting'],
          ['market-making', 'Market making'],
          ['portfolio-graphs', 'Portfolio graphs'],
          ['miscellaneous-ui', 'Miscellaneous UI'],
        ].map(([slug, title]) => ({ slug, title, blocks: [] })),
        ],
      ],
    },
    {
      title: 'Validators',
      items: [
        doc('validators', 'Validators', [
          ['Active set', 'Stake-weighted delegation chooses the validators who sign blocks. A quorum of stake is required to commit a block.'],
          ['Operators', 'An operator runs the node software, publishes a reliable endpoint, and keeps the process online. Missed rounds show up in the validator record.'],
        ]),
      ],
    },
    {
      title: 'Referrals',
      items: [
        doc('referrals', 'Referrals', [
          ['Codes', 'A referral code attributes a new account to the person who shared it. The code is attached when the account is created.'],
          ['Rewards', 'Attributed volume is what the reward calculation uses. The current rate is shown in the app, and it applies only to volume tagged with the code.'],
        ]),
      ],
    },
    {
      title: 'Points',
      items: [
        doc('points', 'Points', [
          ['How they accrue', 'Points track activity on the exchange, such as trading volume over a season. The app shows the running total for the connected account.'],
          ['What they are not', 'Points are an activity record. They are not a token balance and cannot be transferred from this page.'],
        ]),
      ],
    },
    {
      title: 'Historical data',
      items: [
        doc('historical-data', 'Historical data', [
          ['Trades and candles', 'Past trades, funding, and candles can be read for research. Use the market data endpoints rather than scraping the website.'],
          ['Retention', 'Recent data is available directly. Older history may live in an archive or an indexer, depending on the series.'],
        ]),
      ],
    },
    {
      title: 'Bug bounty program',
      items: [
        doc('bug-bounty', 'Bug bounty program', [
          ['Scope', 'Report vulnerabilities in the node, the trading API, and the wallet connection flow. Issues that only affect a third-party site are out of scope.'],
          ['How to report', 'Send a written report with steps to reproduce and the impact you expect. Give the team time to fix it before discussing it in public.'],
        ]),
      ],
    },
    {
      title: 'Audits',
      items: [
        doc('audits', 'Audits', [
          ['What was reviewed', 'Audits cover consensus-critical code and the contracts that hold or move assets.'],
          ['How to read one', 'An audit lists findings and whether each one was fixed. A report is a point-in-time review, not a promise that later code is unchanged.'],
        ]),
      ],
    },
    {
      title: 'Brand kit',
      items: [
        doc('brand-kit', 'Brand kit', [
          ['Using the name', 'Use the name and mark when you are describing the network. Do not alter the mark or imply that a product is official when it is not.'],
          ['Downloads', 'Logo files and color values for slides and product pages are listed in the sections below.'],
        ]),
        doc('logos', 'Logos', [
          ['Files', 'Use the mark on a dark or light background as provided. Do not recolor it or add a stroke.'],
          ['Clear space', 'Leave empty space around the mark equal to the height of the icon, so it does not collide with other graphics.'],
        ]),
        doc('colors', 'Colors', [
          ['Core colors', 'The interface uses a near-black background, white text, and a mint accent for links and highlights.'],
          ['Do not substitute', 'If you are showing the product, keep the accent color consistent so screenshots match the app.'],
        ]),
      ],
    },
    {
      id: 'dev-api',
      section: 'For developers',
      title: 'API',
      items: [
        doc('dev-api', 'API', [
          ['Two endpoints', 'Read market data from the info endpoint. Send signed orders, cancels, and transfers to the exchange endpoint.'],
          ['Live updates', 'Use the websocket for trades, the order book, and account events instead of polling.'],
        ]),
        doc('dev-api-info', 'Info', [
          ['Reads', 'Prices, candles, account state, and metadata are read requests. They do not need a signature.'],
        ]),
        doc('dev-api-exchange', 'Exchange', [
          ['Writes', 'An order or a cancel is posted with a signature from the account key. An unsigned request is rejected.'],
        ]),
      ],
    },
    {
      id: 'dev-hyperevm',
      section: 'For developers',
      title: 'HyperEVM',
      items: [
        doc('dev-hyperevm', 'HyperEVM', [
          ['Same tools', 'Contracts are written and deployed with the usual EVM toolchain. The difference is that chain state also includes the exchange.'],
          ['What to read', 'A contract that needs a price or a balance should read it from chain state, so every validator sees the same value.'],
        ]),
        doc('dev-rpc', 'JSON-RPC', [
          ['Endpoint', 'Point a wallet or a script at the HyperEVM RPC and chain id. Standard eth_ calls work for balances, receipts, and contract reads.'],
        ]),
      ],
    },
    {
      id: 'dev-nodes',
      section: 'For developers',
      title: 'Nodes',
      items: [
        doc('dev-nodes', 'Nodes', [
          ['What a node does', 'A node keeps chain state, checks blocks, and can serve reads for an app that does not want to rely on a public endpoint.'],
          ['Operators', 'Validators are nodes that also sign blocks. Running a non-validator node is enough for reading data.'],
        ]),
        doc('dev-node-run', 'Run a node', [
          ['Start', 'Use the published node build, point it at the network peers, and wait until it has caught up before serving traffic from it.'],
          ['Care', 'Keep the machine online and the disk large enough for chain state. A node that falls behind serves stale reads.'],
        ]),
      ],
    },
  ],
  tools: [
    {
      title: 'Builder Tools',
      items: [
        doc('api', 'API', [
          ['Info endpoint', 'Market data, account state, and metadata are requested from the info endpoint. Read calls do not need a signature.'],
          ['Exchange endpoint', 'Orders, cancels, and transfers are posted to the exchange endpoint and must be signed by the account key.'],
          ['Websocket', 'Subscribe to trades, books, and user events over the websocket instead of polling when you need a live view.'],
        ]),
        doc('sdks', 'SDKs', [
          ['Clients', 'Official and community clients wrap signing and the two HTTP endpoints so an integration does not build the request format by hand.'],
          ['Start', 'Create a client with the network URL and the account key, then call the market-data method before sending an order.'],
        ]),
      ],
    },
  ],
  support: [
    {
      title: 'Support',
      items: [
        doc('help', 'Get help', [
          ['Trading questions', 'Check the page for the market, the order type, or the wallet step you are stuck on before opening a ticket.'],
          ['Contact', 'If funds look wrong after a confirmed transaction, include the transaction hash and the address in the message.'],
        ]),
        doc('status', 'Status', [
          ['What is covered', 'Status covers the exchange API, the websocket, and block production.'],
          ['During an incident', 'If the API is down, orders already on the book stay there until the chain processes a cancel. Do not assume an unconfirmed request was sent.'],
        ]),
      ],
    },
  ],
}

function highlight(source) {
  const tokens = []
  let i = 0
  const keywords = new Set(['if', 'else', 'return', 'const', 'let', 'var', 'function', 'for', 'of', 'continue'])
  const atoms = new Set(['undefined', 'true', 'false', 'null'])
  const push = (text, kind) => {
    if (!text) return
    const last = tokens[tokens.length - 1]
    if (last && last.kind === kind) last.text += text
    else tokens.push({ text, kind })
  }
  const scan = (inTemplate) => {
    let depth = 0
    while (i < source.length) {
      const c = source[i]
      if (c === '{') {
        push('{', 'plain')
        i += 1
        depth += 1
        continue
      }
      if (c === '}') {
        if (inTemplate && depth === 0) return
        push('}', 'plain')
        i += 1
        if (depth) depth -= 1
        continue
      }
      if (c === '"' || c === "'") {
        readQuote(c)
        continue
      }
      if (c === '`') {
        readTemplate()
        continue
      }
      if (/\s/.test(c)) {
        let j = i + 1
        while (j < source.length && /\s/.test(source[j])) j += 1
        push(source.slice(i, j), 'plain')
        i = j
        continue
      }
      if (/[0-9]/.test(c) || (c === '.' && /[0-9]/.test(source[i + 1] || ''))) {
        readNumber()
        continue
      }
      if (/[A-Za-z_$]/.test(c)) {
        readWord()
        continue
      }
      push(c, 'plain')
      i += 1
    }
  }
  const readNumber = () => {
    let j = i
    if (source[j] === '.') j += 1
    while (j < source.length && /[0-9]/.test(source[j])) j += 1
    if (source[j] === '.' && /[0-9]/.test(source[j + 1] || '')) {
      j += 1
      while (j < source.length && /[0-9]/.test(source[j])) j += 1
    }
    if ((source[j] === 'e' || source[j] === 'E') && /[0-9+-]/.test(source[j + 1] || '')) {
      j += 1
      if (source[j] === '+' || source[j] === '-') j += 1
      while (j < source.length && /[0-9]/.test(source[j])) j += 1
    }
    push(source.slice(i, j), 'num')
    i = j
  }
  const readWord = () => {
    let j = i + 1
    while (j < source.length && /[A-Za-z0-9_$]/.test(source[j])) j += 1
    const word = source.slice(i, j)
    let k = j
    while (k < source.length && /[ \t]/.test(source[k])) k += 1
    const kind = keywords.has(word) ? 'kw' : atoms.has(word) ? 'num' : source[k] === '(' ? 'fn' : 'plain'
    push(word, kind)
    i = j
  }
  const readQuote = (quote) => {
    let j = i + 1
    while (j < source.length) {
      if (source[j] === '\\') {
        j += 2
        continue
      }
      if (source[j] === quote) {
        j += 1
        break
      }
      j += 1
    }
    push(source.slice(i, j), 'str')
    i = j
  }
  const readTemplate = () => {
    push('`', 'str')
    i += 1
    let buf = ''
    while (i < source.length) {
      if (source[i] === '\\') {
        buf += source.slice(i, i + 2)
        i += 2
        continue
      }
      if (source[i] === '`') {
        buf += '`'
        i += 1
        break
      }
      if (source[i] === '$' && source[i + 1] === '{') {
        push(buf, 'str')
        buf = ''
        push('${', 'plain')
        i += 2
        scan(true)
        if (source[i] === '}') {
          push('}', 'plain')
          i += 1
        }
        continue
      }
      buf += source[i]
      i += 1
    }
    push(buf, 'str')
  }
  scan(false)
  return tokens
}

function isBlockedHref(href) {
  try {
    const host = new URL(href, 'https://local.invalid').hostname.toLowerCase()
    return host === 'hypurr.co' || host.endsWith('.hypurr.co')
  } catch {
    return /(?:^|[/.])hypurr\.co(?:\/|$)/i.test(String(href || ''))
  }
}

function parts(value) {
  const text = String(value ?? '')
  const out = []
  const re = /\[([^\]]+)\]\(([^)]+)\)|`([^`]+)`|\*\*([^*]+)\*\*|(https?:\/\/[^\s]+)/g
  let last = 0
  let match = re.exec(text)
  while (match) {
    if (match.index > last) out.push({ text: text.slice(last, match.index) })
    if (match[1]) {
      const href = match[2]
      out.push(isBlockedHref(href) ? { text: match[1] } : { text: match[1], href })
    } else if (match[3]) out.push({ text: match[3], code: true })
    else if (match[4]) out.push({ text: match[4], bold: true })
    else {
      const href = match[5]
      out.push(isBlockedHref(href) ? { text: href } : { text: href, href })
    }
    last = match.index + match[0].length
    match = re.exec(text)
  }
  if (!out.length || last < text.length) out.push({ text: text.slice(last) })
  return out
}

function doc(slug, title, sections) {
  return {
    slug,
    title,
    blocks: sections.map(([heading, text], index) => ({
      id: `${slug}-${index}`,
      heading,
      paragraphs: [text],
    })),
  }
}

const open = reactive({})
library.docs.concat(library.tools, library.support).forEach((group) => {
  open[group.id || group.title] = group.title === 'About Hyperliquid'
})

function gid(group) {
  return group.id || group.title
}

function leadOf(group) {
  return group.items.find((item) => item.title === group.title)
}

function childrenOf(group) {
  const lead = leadOf(group)
  return lead ? group.items.filter((item) => item !== lead) : group.items
}

function groupOn(group) {
  return leadOf(group)?.slug === slug.value
}

function containsSlug(group, value) {
  return group.items.some((item) => item.slug === value || item.children?.some((child) => child.slug === value))
}

const groups = computed(() => library[tab.value])

const visibleGroups = computed(() => {
  const q = query.value.trim().toLowerCase()
  if (!q) return groups.value
  return groups.value
    .map((group) => ({
      ...group,
      items: group.items
        .map((item) => {
          const groupHit = group.title.toLowerCase().includes(q)
          const selfHit = item.title.toLowerCase().includes(q)
          if (!item.children) return groupHit || selfHit ? item : null
          if (groupHit || selfHit) return item
          const children = item.children.filter((child) => child.title.toLowerCase().includes(q))
          return children.length ? { ...item, children } : null
        })
        .filter(Boolean),
    }))
    .filter((group) => group.items.length)
})

const pageMap = computed(() => {
  const map = {}
  Object.values(library).flat().forEach((group) => {
    group.items.forEach((item) => {
      map[item.slug] = item
      item.children?.forEach((child) => {
        map[child.slug] = child
      })
    })
  })
  return map
})

const page = computed(() => pageMap.value[slug.value] || pageMap.value.about)

const currentGroup = computed(() => {
  const lists = Object.values(library)
  for (const list of lists) {
    const group = list.find((item) => containsSlug(item, slug.value))
    if (group) return group
  }
  return null
})

const crumbs = computed(() => {
  const group = currentGroup.value
  if (!group) return []
  const trail = []
  const lead = leadOf(group)
  if (lead && lead.slug !== slug.value) trail.push(lead)
  const parent = group.items.find((item) => item.children?.some((child) => child.slug === slug.value))
  if (parent) trail.push(parent)
  return trail
})

const childCards = computed(() => {
  if (!page.value?.index || !currentGroup.value) return []
  return childrenOf(currentGroup.value)
})

const sequence = computed(() =>
  (groups.value || []).flatMap((group) => group.items.flatMap((item) => [item, ...(item.children || [])])),
)

const pageIndex = computed(() => sequence.value.findIndex((item) => item.slug === slug.value))

const prevPage = computed(() => (pageIndex.value > 0 ? sequence.value[pageIndex.value - 1] : null))

const nextPage = computed(() => {
  const index = pageIndex.value
  return index >= 0 && index < sequence.value.length - 1 ? sequence.value[index + 1] : null
})

const tocBlocks = computed(() => {
  const blocks = page.value.blocks.filter((block) => block.heading)
  if (page.value.footnotes) blocks.push({ id: 'footnotes', heading: 'Footnotes' })
  return blocks
})

watch(slug, async () => {
  const owner = Object.entries(library).find(([, groups]) => groups.some((group) => containsSlug(group, slug.value)))
  if (owner) {
    tab.value = owner[0]
    const group = owner[1].find((item) => containsSlug(item, slug.value))
    if (group) {
      open[gid(group)] = true
      const parent = group.items.find((item) => item.slug === slug.value || item.children?.some((child) => child.slug === slug.value))
      if (parent?.children) open[parent.slug] = true
    }
  }
  await nextTick()
  const root = document.documentElement
  const previous = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  window.scrollTo(0, 0)
  root.style.scrollBehavior = previous
}, { immediate: true })

function selectTab(name) {
  tab.value = name
  const firstGroup = library[name][0]
  if (firstGroup) open[gid(firstGroup)] = true
  const first = firstGroup?.items[0]
  if (first && first.slug !== slug.value) router.push(`/docs/${first.slug}`)
}

function toggle(title) {
  open[title] = !open[title]
}

function onGroupHead(group) {
  const id = gid(group)
  const opening = !open[id]
  open[id] = opening
  if (!opening) return
  const lead = leadOf(group)
  if (!lead || containsSlug(group, slug.value)) return
  router.push(`/docs/${lead.slug}`)
}

function filteredRows(block) {
  const query = (tableQuery[block.id] || '').trim().toLowerCase()
  if (!query) return block.table.rows
  return block.table.rows.filter((row) => row.join(' ').toLowerCase().includes(query))
}

async function copyCode(block) {
  try {
    await navigator.clipboard.writeText(block.code)
    copiedCode.value = block.id
    setTimeout(() => {
      if (copiedCode.value === block.id) copiedCode.value = ''
    }, 1200)
  } catch {
    copiedCode.value = ''
  }
}

async function copyPage() {
  try {
    await navigator.clipboard.writeText(window.location.href)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 1200)
  } catch {
    copied.value = false
  }
}
</script>

<style>
html.docs-scroll {
  overflow-x: clip;
  overflow-y: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.32) #17191d;
}

html.docs-scroll body {
  overflow: visible;
}

html.docs-scroll::-webkit-scrollbar {
  width: 10px;
  height: 10px;
}

html.docs-scroll::-webkit-scrollbar-button {
  display: none;
  width: 0;
  height: 0;
}

html.docs-scroll::-webkit-scrollbar-track,
html.docs-scroll::-webkit-scrollbar-corner {
  background: #17191d;
}

html.docs-scroll::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.32);
  border: 2px solid #17191d;
  border-radius: 999px;
  background-clip: padding-box;
}

html.docs-scroll::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.5);
  background-clip: padding-box;
}
</style>

<style scoped>
.docs {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  min-height: 100dvh;
  background: #17191d;
  color: #e7e9ee;
  font-family: Inter, "Segoe UI", system-ui, sans-serif;
}

.top,
.tabs,
.frame {
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  padding: 0 200px;
}

.top,
.tabs {
  position: sticky;
  z-index: 3;
  flex: none;
  background: #17191d;
}

.top {
  top: 0;
  display: flex;
  align-items: center;
  gap: 16px;
  height: 60px;
}

.tabs {
  top: 60px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  color: #fff;
  font-size: 15px;
  font-weight: 650;
}

.mark {
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background:
    radial-gradient(circle at 30% 50%, #97fce3 0 4px, transparent 5px),
    radial-gradient(circle at 70% 50%, #97fce3 0 4px, transparent 5px);
  box-shadow: inset 0 0 0 1.5px #97fce3;
}

.menu {
  display: none;
  height: 32px;
  padding: 0 10px;
  border-radius: 8px;
  color: #fff;
  background: #2a2e35;
}

.search {
  display: flex;
  align-items: center;
  gap: 8px;
  width: min(280px, 36vw);
  height: 34px;
  margin-left: auto;
  padding: 0 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  background: #121417;
}

.search input {
  width: 100%;
  border: 0;
  outline: none;
  background: transparent;
  color: #fff;
  font-size: 13px;
}

.search kbd {
  color: rgba(255, 255, 255, 0.45);
  font-size: 11px;
  white-space: nowrap;
}

.tabs {
  display: flex;
  gap: 18px;
  height: 42px;
}

.tabs button {
  position: relative;
  height: 100%;
  color: rgba(255, 255, 255, 0.55);
  font-size: 14px;
}

.tabs button.on {
  color: #fff;
}

.tabs button.on::after {
  content: "";
  position: absolute;
  right: 0;
  bottom: -1px;
  left: 0;
  height: 2px;
  background: #fff;
}

.frame {
  display: grid;
  grid-template-columns: 280px minmax(0, 1fr) 240px;
  align-items: start;
  flex: 1;
  border-bottom: 0;
}

.side,
.toc {
  position: sticky;
  top: 102px;
  align-self: start;
  height: calc(100vh - 102px);
  height: calc(100dvh - 102px);
  overflow-x: hidden;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
}

.side::-webkit-scrollbar,
.toc::-webkit-scrollbar {
  width: 8px;
  height: 8px;
}

.side::-webkit-scrollbar-track,
.toc::-webkit-scrollbar-track,
.side::-webkit-scrollbar-corner,
.toc::-webkit-scrollbar-corner {
  background: transparent;
}

.side::-webkit-scrollbar-thumb,
.toc::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.22);
  border: 2px solid transparent;
  border-radius: 999px;
  background-clip: padding-box;
}

.side::-webkit-scrollbar-thumb:hover,
.toc::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.4);
  background-clip: padding-box;
}

.side {
  padding: 28px 22px 40px 28px;
}

.toc {
  padding: 40px 32px 40px 8px;
}

.side {
  border-right: 1px solid rgba(255, 255, 255, 0.08);
}

.group+.group {
  margin-top: 18px;
}

.group-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.group-title {
  flex: 1;
  color: rgba(255, 255, 255, 0.72);
  font-size: 14px;
  font-weight: 650;
  text-align: left;
}

.group-title.on {
  color: #97fce3;
}

.chevron {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  color: rgba(255, 255, 255, 0.45);
}

.chevron i {
  width: 7px;
  height: 7px;
  border-right: 1.5px solid currentColor;
  border-bottom: 1.5px solid currentColor;
  transform: rotate(45deg) translateY(-2px);
}

.chevron i.shut {
  transform: rotate(-45deg);
}

.group-links {
  display: grid;
  gap: 8px;
  margin-top: 10px;
  padding-left: 12px;
}

.group-links a,
.toc a {
  color: rgba(255, 255, 255, 0.62);
  font-size: 13.5px;
  line-height: 1.45;
}

.toc a.sub {
  padding-left: 14px;
}

.group-links a.on {
  padding-left: 10px;
  border-left: 2px solid #97fce3;
  color: #97fce3;
}

.nested-head {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}

.nested-head a {
  flex: 1;
}

.nested-links {
  display: grid;
  gap: 8px;
  margin-top: 8px;
  padding-left: 14px;
}

.group-links a:hover,
.toc a:hover,
.crumbs a:hover {
  color: #fff;
}

.empty,
.side-label,
.powered {
  margin-top: 24px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 12px;
}

.side-label {
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.powered {
  width: fit-content;
  margin-top: 28px;
  padding: 8px 12px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 999px;
}

.sheet {
  padding: 40px 96px 96px;
}

.sheet-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: rgba(255, 255, 255, 0.45);
  font-size: 13px;
}

.crumbs {
  display: flex;
  gap: 8px;
  margin: 0;
}

.crumbs a {
  color: #97fce3;
}

.card-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 14px;
  max-width: 760px;
}

.card-grid a {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  min-height: 58px;
  padding: 16px 18px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 10px;
  color: #fff;
  font-size: 16px;
}

.card-grid a:hover {
  border-color: rgba(255, 255, 255, 0.28);
}

.card-grid i {
  width: 8px;
  height: 8px;
  border-right: 1.5px solid rgba(255, 255, 255, 0.7);
  border-bottom: 1.5px solid rgba(255, 255, 255, 0.7);
  transform: rotate(-45deg);
}

.sheet .blocks {
  min-height: 40vh;
}

.sheet section a {
  color: #97fce3;
  overflow-wrap: anywhere;
}

.sheet ol {
  max-width: 760px;
  margin: 12px 0 0;
  padding-left: 22px;
  color: rgba(231, 233, 238, 0.82);
  font-size: 16px;
  line-height: 1.7;
  list-style: decimal;
}

.sheet ol ol {
  list-style: lower-alpha;
}

.sheet ol ol ol {
  list-style: lower-roman;
}

.sheet ol ul,
.sheet section ul {
  margin-top: 8px;
}

.spec.with-figure {
  max-width: none;
  margin-right: -48px;
}

.spec>div {
  min-width: 0;
}

.spec-row p {
  margin-top: 16px;
  overflow-wrap: anywhere;
}

.spec-row strong {
  margin-right: 6px;
  color: #fff;
  font-weight: 650;
}

.spec-row a {
  overflow-wrap: anywhere;
}

.spec ol {
  margin-top: 8px;
  padding-left: 22px;
}

.spec .figure {
  width: 375px;
  max-width: none;
  margin: 16px auto;
}

.figure {
  width: min(100%, 460px);
  max-width: 460px;
  height: auto;
  margin-top: 20px;
  border-radius: 12px;
}

.figure.center {
  width: min(100%, 520px);
  max-width: 520px;
  margin-right: auto;
  margin-left: auto;
}

.toc-label {
  margin-top: 8px;
  color: rgba(255, 255, 255, 0.45);
  font-size: 13px;
}

.sheet-bar button {
  height: 28px;
  padding: 0 10px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 8px;
  color: rgba(255, 255, 255, 0.8);
}

.sheet ul.plain {
  padding-left: 0;
  list-style: none;
}

.sheet .note-code {
  margin: 8px 0 4px;
  padding: 10px 12px;
  border-radius: 8px;
  background: #121417;
  color: #e7e9ee;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.55;
  white-space: pre-wrap;
}

.sheet .fee-table {
  max-width: 760px;
  margin-top: 16px;
}

.sheet .table-search {
  display: block;
  margin-bottom: 14px;
}

.sheet .table-search input {
  width: 100%;
  height: 40px;
  padding: 0 14px 0 36px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  border-radius: 10px;
  background: #121417 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%239aa0a8' stroke-width='1.6' viewBox='0 0 16 16'%3E%3Ccircle cx='7' cy='7' r='4.5'/%3E%3Cpath d='M10.5 10.5 14 14'/%3E%3C/svg%3E") 12px 50% no-repeat;
  color: #e7e9ee;
  font: inherit;
  font-size: 14px;
}

.sheet .table-scroll {
  overflow-x: auto;
  scrollbar-width: thin;
  scrollbar-color: rgba(255, 255, 255, 0.28) transparent;
}

.sheet .table-scroll::-webkit-scrollbar {
  height: 8px;
}

.sheet .table-scroll::-webkit-scrollbar-thumb {
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.28);
}

.sheet .fee-table table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
}

.sheet .fee-table .grouped {
  min-width: 1180px;
}

.sheet .fee-table th,
.sheet .fee-table td {
  padding: 11px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  border-right: 1px solid rgba(255, 255, 255, 0.08);
  color: #eee;
  font-weight: 450;
  text-align: left;
  white-space: nowrap;
}

.sheet .fee-table td:last-child {
  border-right: none;
}

.sheet .fee-table table.spec td {
  white-space: pre-line;
  vertical-align: top;
}

.sheet .fee-table table.spec td:first-child {
  width: 280px;
  color: rgba(255, 255, 255, 0.72);
}

/* .sheet .fee-table tbody td:first-child,
.sheet .fee-table tbody td:nth-child(2),
.sheet .fee-table .grouped thead tr:last-child th:first-child,
.sheet .fee-table .grouped thead tr:last-child th:nth-child(2) {
  text-align: left;
} */

.sheet .fee-table .grouped thead tr:last-child th:nth-child(2) {
  width: 78px;
  white-space: normal;
  line-height: 1.25;
}

.sheet .fee-table thead th {
  background: rgb(43, 44, 44);
  color: #fff;
  font-weight: 650;
}

.sheet .fee-table table:not(.grouped) thead th:first-child {
  border-radius: 8px 0 0 8px;
}

.sheet .fee-table table:not(.grouped) thead th:last-child {
  border-radius: 0 8px 8px 0;
  border-right: none;
}

.sheet .fee-table .grouped thead tr:first-child th:first-child {
  border-radius: 8px 0 0 8px;
}

.sheet .fee-table .grouped thead tr:first-child th:last-child {
  border-radius: 0 8px 8px 0;
}

.sheet .fee-table .grouped thead tr:last-child th {
  padding-top: 4px;
  background: transparent;
  color: rgba(231, 233, 238, 0.72);
  font-weight: 500;
}

.sheet ul {
  max-width: 760px;
  margin: 8px 0 0;
  padding-left: 22px;
  color: rgba(231, 233, 238, 0.82);
  font-size: 16px;
  line-height: 1.7;
  list-style: disc;
}

.sheet ul ul {
  list-style: circle;
}

.sheet li+li {
  margin-top: 10px;
}

.footnotes ol {
  max-width: 760px;
  margin: 8px 0 0;
  padding-left: 22px;
  color: rgba(231, 233, 238, 0.62);
  font-size: 14px;
  line-height: 1.6;
}

.pager {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  max-width: 760px;
  margin-top: 48px;
}

.pager.single {
  grid-template-columns: 1fr;
}

.pager a {
  display: grid;
  gap: 6px;
  padding: 16px 18px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  color: #fff;
}

.pager .next {
  text-align: right;
}

.pager .prev strong::before {
  content: "‹ ";
}

.pager .next strong::after {
  content: " ›";
}

.pager span {
  color: rgba(255, 255, 255, 0.45);
  font-size: 13px;
}

.pager strong {
  font-size: 16px;
  font-weight: 650;
}

.pager a:hover {
  border-color: rgba(255, 255, 255, 0.28);
}

.updated {
  margin-top: 16px;
  color: rgba(255, 255, 255, 0.4);
  font-size: 13px;
}

h1 {
  margin: 22px 0 28px;
  color: #fff;
  font-size: 40px;
  font-weight: 650;
  letter-spacing: -0.03em;
}

.kicker {
  margin: -16px 0 22px;
  color: #fff;
  font-size: 16px;
  font-weight: 650;
}

.sheet strong {
  color: #fff;
  font-weight: 650;
}

.sheet code {
  padding: 0.1em 0.35em;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.08);
  color: #e7e9ee;
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 0.9em;
}

.sheet .code-wrap {
  position: relative;
  max-width: 760px;
  margin-top: 16px;
}

.sheet .code-copy {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 1;
  padding: 3px 10px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 8px;
  background: #1b1e23;
  color: rgba(231, 233, 238, 0.82);
  font-size: 13px;
  line-height: 1.5;
  opacity: 0;
  pointer-events: none;
}

.sheet .code-wrap:hover .code-copy,
.sheet .code-wrap:focus-within .code-copy {
  opacity: 1;
  pointer-events: auto;
}

.sheet pre.code-block {
  max-width: 760px;
  margin-top: 16px;
  padding: 16px 18px;
  border-radius: 10px;
  background: #121417;
  color: rgba(231, 233, 238, 0.9);
  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
  font-size: 13px;
  line-height: 1.6;
  white-space: pre-wrap;
}

.sheet .code-wrap pre.code-block {
  max-width: none;
  margin-top: 0;
}

.sheet pre.code-block code {
  padding: 0;
  background: none;
  font-size: inherit;
  color: #e7e9ee;
}

.sheet pre.code-block .kw {
  color: rgb(248 168 161);
}

.sheet pre.code-block .num {
  color: rgb(224, 184, 145);
}

.sheet pre.code-block .str {
  color: rgb(155, 208, 161);
}

.sheet pre.code-block .fn {
  color: rgb(165, 201, 192);
}

h2 {
  margin: 28px 0 12px;
  color: #fff;
  font-size: 24px;
  font-weight: 650;
  letter-spacing: -0.02em;
  scroll-margin-top: 120px;
}

h3 {
  margin: 22px 0 10px;
  color: #fff;
  font-size: 18px;
  font-weight: 650;
  scroll-margin-top: 120px;
}

.sheet section {
  scroll-margin-top: 120px;
}

.sheet p {
  max-width: 760px;
  margin-top: 12px;
  color: rgba(231, 233, 238, 0.82);
  font-size: 16px;
  line-height: 1.7;
}

.toc p {
  margin-bottom: 12px;
  color: rgba(255, 255, 255, 0.45);
  font-size: 12px;
  font-weight: 650;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.toc {
  display: grid;
  align-content: start;
  gap: 10px;
}

.stack-card {
  display: block;
  width: 100%;
  max-width: 760px;
  height: auto;
  margin-top: 28px;
  border-radius: 12px;
}

@media (max-width: 980px) {
  .docs {
    height: auto;
    min-height: 100vh;
    overflow: visible;
  }

  .top,
  .tabs {
    position: sticky;
    z-index: 3;
  }

  .top {
    top: 0;
  }

  .tabs {
    top: 60px;
  }

  .frame {
    display: block;
    height: auto;
    overflow: visible;
    grid-template-columns: 1fr;
  }

  .side,
  .toc,
  .sheet {
    position: static;
    height: auto;
    overflow: visible;
  }

  .toc {
    display: none;
  }

  .menu {
    display: inline-flex;
    align-items: center;
  }

  .side {
    display: none;
    border-right: 0;
    border-bottom: 1px solid rgba(255, 255, 255, 0.08);
  }

  .side.open {
    display: block;
  }

  .sheet {
    padding: 24px 20px 64px;
  }

  h1 {
    font-size: 32px;
  }

  .pager,
  .card-grid,
  .spec.with-figure {
    grid-template-columns: 1fr;
  }
}
</style>
