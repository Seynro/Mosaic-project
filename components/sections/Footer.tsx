'use client'

import { useState } from 'react'
import { useUI } from '@/components/ui/UIProvider'

export default function Footer() {
  const [email, setEmail] = useState('')
  const { showToast } = useUI()

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.includes('@')) { showToast('Please enter a valid email address.'); return }
    showToast('Subscribed — welcome to The Mosaic Letter.')
    setEmail('')
  }

  return (
    <footer className="footer">
      <div className="tiles-cluster footer-tiles" aria-hidden="true">
        {Array.from({ length: 24 }).map((_, i) => <span key={i} />)}
      </div>

      <div className="container">
        {/* Newsletter */}
        <div className="footer-newsletter">
          <h2>The <em>Mosaic Letter.</em></h2>
          <div className="form-block">
            <p>
              A monthly note from Baku — new listings, market notes from the
              Caucasus and Türkiye, regulatory updates. No spam, unsubscribe in one click.
            </p>
            <form className="footer-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="your@email.com"
                aria-label="Email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
              />
              <button type="submit">Subscribe →</button>
            </form>
          </div>
        </div>

        {/* Footer columns */}
        <div className="footer-cols">
          <div className="footer-brand">
            <div className="wordmark"><span className="dot" /> Mosaic</div>
            <p>
              Tokenized real estate for the Caucasus &amp; Türkiye — fractional
              ownership, on-chain settlement, monthly USDC yield. Built in Baku.
            </p>
            <div className="reg">
              <span className="badge">VARA</span>
              VASP-2024-0387
            </div>
          </div>

          <div className="footer-col">
            <h5>Platform</h5>
            <ul>
              <li><a href="#properties">Properties</a></li>
              <li><a href="#how">How it works</a></li>
              <li><a href="#why">Why Mosaic</a></li>
              <li><a href="#">Secondary market</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Resources</h5>
            <ul>
              <li><a href="#">Whitepaper</a></li>
              <li><a href="#">Investor deck</a></li>
              <li><a href="#">Risk framework</a></li>
              <li><a href="#">Audit reports</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Company</h5>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Team</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h5>Connect</h5>
            <ul>
              <li><a href="#">Twitter / X</a></li>
              <li><a href="#">LinkedIn</a></li>
              <li><a href="#">Telegram</a></li>
              <li><a href="mailto:investors@mosaic.capital">investors@mosaic.capital</a></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Mosaic Holdings DIFC Ltd. All rights reserved.</span>
          <div className="links">
            <a href="#">Terms</a>
            <a href="#">Privacy</a>
            <a href="#">Disclosures</a>
            <a href="#">Cookie policy</a>
          </div>
        </div>

        <div className="footer-disclaimer">
          Mosaic Holdings DIFC Ltd is licensed by the Virtual Assets Regulatory
          Authority (VARA) under VASP license 2024-0387. Tokenized property
          interests are securities. Past performance is not a guarantee of future
          returns. Projected APYs are estimates based on stabilized rental income
          and may differ from actuals. Investing involves risk, including the
          possible loss of principal. This site is not an offer to sell securities
          in any jurisdiction where such an offer would be unlawful. US persons
          are not currently eligible. Please review the full risk disclosure on
          each property page before investing.
        </div>
      </div>
    </footer>
  )
}
