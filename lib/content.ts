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
    longDescription:
      "Sea Breeze Residences is a flagship project on Baku's Nardaran coastline. The 38-floor tower offers panoramic Caspian views, a full concierge team, private marina access, and resort-grade amenities. All 240 units are fully furnished to a 5-star specification. The property is managed by Sea Breeze Management Co. under a long-term operator agreement with capped fee structure.",
    token: '$50',
    apy: '7.1%',
    apyNum: 7.1,
    term: '5y',
    subscribed: 67,
    raised: '$1.34M',
    total: '$2M',
    totalNum: 2000000,
    status: 'Live',
    sqft: 1200,
    occupancyRate: '92%',
    propertyType: 'Residential',
    launchDate: 'Jan 2025',
    managedBy: 'Sea Breeze Management Co.',
    address: 'Nardaran Hwy, Sabunchu, Baku AZ-1078',
    highlights: ['Caspian seafront · Marina access', '38 floors · 240 units', 'VARA bankruptcy-remote SPV', "Lloyd's title + yield insurance"],
    documents: [
      { name: 'Offering Memorandum', size: '2.4 MB' },
      { name: 'Due Diligence Report', size: '4.1 MB' },
      { name: 'SPV Structure Diagram', size: '0.8 MB' },
      { name: 'Insurance Certificate', size: '1.2 MB' },
    ],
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
    longDescription:
      "White City Tower anchors Baku's ambitious White City regeneration district — a 350-hectare urban renewal project modelled on London Docklands. The 22-floor mixed-use tower is 88% leased to international tenants including two embassies, a regional bank, and a co-working operator, all on USD-denominated leases of 5–9 years. Capital appreciation potential is strong as the district matures.",
    token: '$50',
    apy: '6.8%',
    apyNum: 6.8,
    term: '7y',
    subscribed: 41,
    raised: '$0.82M',
    total: '$2M',
    totalNum: 2000000,
    status: 'Live',
    sqft: 950,
    occupancyRate: '88%',
    propertyType: 'Commercial',
    launchDate: 'Feb 2025',
    managedBy: 'White City Partners LLC',
    address: 'White City Blvd, Nizami, Baku AZ-1010',
    highlights: ['USD-denominated leases only', '22 floors · Grade A office', 'Embassy-grade security fit-out', 'Ground-floor retail + F&B'],
    documents: [
      { name: 'Offering Memorandum', size: '3.1 MB' },
      { name: 'Tenant Register', size: '1.8 MB' },
      { name: 'SPV Structure Diagram', size: '0.9 MB' },
      { name: 'Valuation Report', size: '2.6 MB' },
    ],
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
    longDescription:
      "Tbilisi Heights is a curated collection of 28 boutique residences on the Vake hillside — Tbilisi's most prestigious residential address. The property is purpose-built for short-term rental and managed by Vake Property Group, whose portfolio averages 87% occupancy year-round. Foreign buyer activity in Tbilisi tripled after 2022, driving a 23% price appreciation in the Vake district in 2024.",
    token: '$50',
    apy: '6.5%',
    apyNum: 6.5,
    term: '5y',
    subscribed: 89,
    raised: '$1.78M',
    total: '$2M',
    totalNum: 2000000,
    status: 'Live',
    sqft: 1100,
    occupancyRate: '87%',
    propertyType: 'Residential',
    launchDate: 'Jun 2025',
    managedBy: 'Vake Property Group',
    address: 'Vake Hillside, Tbilisi 0162, Georgia',
    highlights: ['Vake district · premium hillside', '28 boutique units · STR-optimised', "87% avg occupancy (operator's portfolio)", '+23% Vake price appreciation (2024)'],
    documents: [
      { name: 'Offering Memorandum', size: '2.8 MB' },
      { name: 'Due Diligence Report', size: '3.5 MB' },
      { name: 'SPV Structure Diagram', size: '0.7 MB' },
      { name: 'STR Operator Agreement', size: '1.4 MB' },
    ],
  },
]

export type Property = (typeof properties)[0]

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
