import { Reveal } from '@/components/ui/Reveal'

export default function HowItWorks() {
  return (
    <section className="how" id="how">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">How it works</span>
          <h2>
            Three steps from{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>capital</em>{' '}
            to{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>claim.</em>
          </h2>
          <p>
            Every property is held in a regulated single-purpose vehicle, divided
            into 20,000 transferable shares, and pays its rental yield to your
            wallet — automatically, every month.
          </p>
        </Reveal>

        <Reveal className="how-grid">
          {/* Step 1 */}
          <div className="how-step">
            <div className="num">01 / Custody</div>
            <div className="icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="4" y="10" width="20" height="14" />
                <path d="M8 10V7a6 6 0 0112 0v3" />
                <rect x="13" y="15" width="2" height="5" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <h3>
              Property held in a regulated <em>SPV.</em>
            </h3>
            <p>
              Each asset sits inside its own special-purpose vehicle, audited
              quarterly and registered under VARA — the Virtual Assets
              Regulatory Authority. Title is real, off-chain, and separable
              from Mosaic itself.
            </p>
            <div className="meta">
              <span>VARA · Dubai Law</span>
              <span>Bankruptcy remote</span>
            </div>
          </div>

          {/* Step 2 */}
          <div className="how-step">
            <div className="num">02 / Tokenize</div>
            <div className="icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
                <rect x="3" y="3" width="9" height="9" />
                <rect x="16" y="3" width="9" height="9" />
                <rect x="3" y="16" width="9" height="9" />
                <rect x="16" y="16" width="9" height="9" fill="currentColor" stroke="none" />
              </svg>
            </div>
            <h3>
              Divided into <em>20,000</em> on-chain shares.
            </h3>
            <p>
              Each property is fractionalized into ERC-3643 permissioned
              tokens, priced from $50. KYC-gated, instantly transferable on
              the Mosaic secondary market — and verifiable forever on Polygon.
            </p>
            <div className="meta">
              <span>ERC-3643 · Polygon</span>
              <span>$50 minimum</span>
            </div>
          </div>

          {/* Step 3 */}
          <div className="how-step">
            <div className="num">03 / Earn</div>
            <div className="icon">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2">
                <circle cx="14" cy="14" r="10" />
                <path d="M14 8v12M10 11h6a2 2 0 010 4h-4a2 2 0 000 4h6" />
              </svg>
            </div>
            <h3>
              Monthly <em>USDC yield,</em> on-chain.
            </h3>
            <p>
              Net rental income — after maintenance and the regulated trustee
              — flows directly to token holders in USDC, on the first business
              day of every month. No claim forms. No middlemen.
            </p>
            <div className="meta">
              <span>USDC · Auto-distribute</span>
              <span>Monthly</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
