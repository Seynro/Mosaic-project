import { Reveal } from '@/components/ui/Reveal'

const pillars = [
  {
    num: '01',
    title: 'VARA-regulated under Dubai law.',
    body: 'Mosaic operates under a Virtual Asset Service Provider license. Every SPV is bankruptcy-remote and externally audited. Disputes settle in DIFC courts.',
    footnote: 'VASP-2024-0387',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M11 2L3 5v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V5l-8-3z" />
        <path d="M8 11l2.5 2.5L15 9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Embedded property insurance.',
    body: "Each asset is covered by a Lloyd's-syndicated policy for fire, structural and rental loss. Premiums are paid by the SPV — never by token holders out-of-pocket.",
    footnote: "Lloyd's of London",
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.3">
        <rect x="3" y="6" width="16" height="12" />
        <path d="M3 10h16" />
        <circle cx="11" cy="14" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'On-chain governance.',
    body: 'Major decisions — refinancing, sale, capex — go to a token-weighted vote. Quorum and supermajority rules are enforced in the smart contract, not a boardroom.',
    footnote: '1 token · 1 vote',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="11" cy="11" r="8" />
        <path d="M11 3v16M3 11h16" strokeDasharray="2 2" />
        <circle cx="11" cy="11" r="2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    num: '04',
    title: 'Monthly USDC yield.',
    body: 'Distributions hit your wallet on the first business day of each month — no portals, no delays, no FX. Settle into fiat, hold the stablecoin, or compound back in.',
    footnote: 'Auto · gas-sponsored',
    icon: (
      <svg width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="11" cy="11" r="8" />
        <path d="M11 7v8M8 9l3-2 3 2M8 13l3 2 3-2" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function WhyMosaic() {
  return (
    <section className="why" id="why">
      <div className="tiles-cluster why-mosaic-bg" aria-hidden="true">
        {Array.from({ length: 48 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Why Mosaic</span>
          <h2>
            Built for trust,{' '}
            <span style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>
              not for hype.
            </span>
          </h2>
          <p>
            Tokenization solves the plumbing. The harder problem is integrity —
            regulation, custody, recourse, and a board that answers to its
            holders. Four pillars hold up the platform.
          </p>
        </Reveal>

        <Reveal className="why-grid">
          {pillars.map((p) => (
            <div className="pillar" key={p.num}>
              <div className="num">{p.num}</div>
              <div className="icon-box">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
              <div className="footnote">{p.footnote}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
