export const properties = [
  {
    id: 'sea-breeze',
    name: 'Sea Breeze',
    subtitle: 'Residences',
    location: 'Baku · AZ',
    imgClass: 'baku',
    caption: 'Sea Breeze Resort · Nardaran beach',
    description:
      "A 38-floor seafront tower on Baku's Caspian coast — concierge service, marina access, and stabilized 92% occupancy across 2024.",
    token: '$50',
    apy: '7.1%',
    term: '5y',
    subscribed: 67,
    raised: '$1.34M',
    total: '$2M',
    status: 'Live',
  },
  {
    id: 'white-city',
    name: 'White City',
    subtitle: 'Tower',
    location: 'Baku · AZ',
    imgClass: 'whitecity',
    caption: 'White City Tower · Nizami District',
    description:
      "Mixed-use commercial in Baku's regenerated industrial quarter — anchored by international tenants on 7-year leases. Dollar-denominated rents.",
    token: '$50',
    apy: '6.8%',
    term: '7y',
    subscribed: 41,
    raised: '$0.82M',
    total: '$2M',
    status: 'Live',
  },
  {
    id: 'tbilisi-heights',
    name: 'Tbilisi',
    subtitle: 'Heights',
    location: 'Tbilisi · GE',
    imgClass: 'tbilisi',
    caption: 'Tbilisi Heights · Vake hillside',
    description:
      '28 boutique residences on the Vake hillside — short-term rental optimized, managed by a top-quartile operator across the Caucasus market.',
    token: '$50',
    apy: '6.5%',
    term: '5y',
    subscribed: 89,
    raised: '$1.78M',
    total: '$2M',
    status: 'Live',
  },
]

export const stats = [
  {
    label: 'Today',
    year: '2024',
    target: 20,
    unit: 'B USD',
    description: 'Tokenized real estate already on-chain across permissioned platforms.',
    source: 'Source · BCG / RWA.xyz',
  },
  {
    label: 'Forecast',
    year: '2035',
    target: 4,
    unit: 'T USD',
    description: 'Conservative case for the global tokenized real-estate market by 2035.',
    source: 'Source · Boston Consulting Group',
  },
  {
    label: 'Audience',
    year: 'Diaspora + GCC',
    target: 12,
    unit: 'M+',
    description: "Investors with regional ties to the Caucasus or Türkiye — Mosaic's primary market.",
    source: 'Source · UN diaspora data, 2024',
  },
]

export const faqs = [
  {
    num: '01',
    question: 'How is Mosaic regulated?',
    answer:
      'Mosaic operates as a VARA-licensed Virtual Asset Service Provider, headquartered in the DIFC and governed by Dubai law. Each property sits in a bankruptcy-remote SPV with quarterly audits by a Big Four firm. Disputes are resolved in DIFC courts, with English-language arbitration as a fallback.',
  },
  {
    num: '02',
    question: 'How are yields generated and paid out?',
    answer:
      "Net rental income — after maintenance, the regulated trustee, and a 1.25% Mosaic management fee — is converted to USDC and distributed to token holders on the first business day of every month. Yields shown are projected; actuals are published on each property's dashboard.",
  },
  {
    num: '03',
    question: 'What are the real risks?',
    answer:
      "Vacancy, FX volatility (rents are USD-denominated where possible, but not always), operator underperformance, and regulatory change in the host country. Property value can fall. Yields can be paused. Each listing's risk memo details the specific mitigants.",
  },
  {
    num: '04',
    question: 'What does the KYC process involve?',
    answer:
      "A passport or national ID, a recent address proof, and a short source-of-funds declaration. Verification is typically complete within 24 hours via our regulated KYC partner. Tokens are non-transferable to non-KYC'd wallets — enforced at the smart-contract level.",
  },
  {
    num: '05',
    question: 'Can I sell my tokens before the term ends?',
    answer:
      "Yes — the Mosaic secondary market launches in Q3 2026 and lets you list tokens at any price to other KYC'd buyers. Until then, tokens can be held or transferred peer-to-peer between approved wallets. Liquidity is improving but is not guaranteed.",
  },
  {
    num: '06',
    question: 'What happens at the end of the property term?',
    answer:
      'A token-weighted vote decides the exit: sale of the underlying property, refinancing, or a continuation vehicle. Sale proceeds are distributed in USDC pro-rata. The smart contract enforces the outcome — no manual gatekeeping.',
  },
  {
    num: '07',
    question: 'What fees does Mosaic charge?',
    answer:
      'A flat 1.25% annual management fee on net rental income, a 0.25% transfer fee on secondary-market trades, and a 5% performance fee on capital gains at exit. There are no entry fees, gas costs, or hidden FX spreads.',
  },
  {
    num: '08',
    question: 'Which jurisdictions can invest?',
    answer:
      'Mosaic accepts investors from over 90 countries — including the UAE, UK, EU, Canada, Australia, and most of the GCC. US persons are not currently supported pending Reg D framework. The full eligibility list is in the legal footer.',
  },
]

export const roadmapItems = [
  {
    year: '2025',
    phase: 'Year 01 · Launch',
    title: 'Baku flagship.',
    description: 'VARA license. Sea Breeze + White City listings. First $5M tokenized.',
    status: 'done',
  },
  {
    year: '2026',
    phase: 'Year 02 · Expand',
    title: 'Tbilisi opens.',
    description: 'Georgian SPV framework. Secondary market goes live. 12 listings active.',
    status: 'now',
  },
  {
    year: '2027',
    phase: 'Year 03 · Türkiye',
    title: 'Istanbul launch.',
    description: 'CMB-aligned structure. Crossing $50M AUM. Diaspora app v2.',
    status: '',
  },
  {
    year: '2028',
    phase: 'Year 04 · Depth',
    title: 'Yield products.',
    description: 'Portfolio tokens. USDC vaults. Institutional onboarding desk.',
    status: '',
  },
  {
    year: '2029',
    phase: 'Year 05 · Reach',
    title: 'Pan-regional platform.',
    description: '$500M AUM. 6 cities. Mosaic governance fully community-led.',
    status: '',
  },
]

export const investors = [
  {
    id: 'diaspora',
    num: '01',
    scale: '~6.2M people',
    portraitClass: 'diaspora',
    caption: 'Diaspora · Berlin, London, Toronto',
    title: 'Diaspora',
    titleEm: 'investors.',
    alt: false,
    description:
      'Azerbaijani, Georgian, and Turkish citizens living abroad — sending capital back home, but tired of opaque deals, FX friction, and family middlemen. Mosaic gives them clean title, monthly USDC, and a wallet they already use.',
    tag1: 'Avg ticket · $480',
    tag2: 'Repeat buyer',
  },
  {
    id: 'gcc',
    num: '02',
    scale: 'HNW & family offices',
    portraitClass: 'gcc',
    caption: 'GCC HNW · Dubai, Riyadh, Doha',
    title: 'GCC',
    titleEm: 'HNW.',
    alt: true,
    description:
      'Gulf high-net-worth and family offices already deploying into Türkiye and the Caucasus — looking for VARA-regulated rails, fractional sizing for thesis-testing, and a counterparty that understands the region.',
    tag1: 'Avg ticket · $40K',
    tag2: 'Long horizon',
  },
  {
    id: 'crypto',
    num: '03',
    scale: 'On-chain native',
    portraitClass: 'crypto',
    caption: 'RWA crypto · global',
    title: 'RWA crypto',
    titleEm: 'natives.',
    alt: false,
    description:
      "Wallet-first investors rotating from yield farms into real-world assets. They want auditable cap tables, on-chain governance, and a yield curve that doesn't depend on token incentives. Mosaic ships all three.",
    tag1: 'Avg ticket · $2.1K',
    tag2: 'USDC native',
  },
]
