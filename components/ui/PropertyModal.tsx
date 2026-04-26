'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUI } from './UIProvider'

function InvestCalc({ apyNum }: { apyNum: number }) {
  const [amount, setAmount] = useState(500)
  const apy = apyNum / 100
  const y1 = (amount * (1 + apy)).toFixed(0)
  const y3 = (amount * Math.pow(1 + apy, 3)).toFixed(0)
  const y5 = (amount * Math.pow(1 + apy, 5)).toFixed(0)
  const gain5 = (amount * Math.pow(1 + apy, 5) - amount).toFixed(0)

  return (
    <div className="pm-calc">
      <div className="pm-calc-label">Return calculator</div>
      <div className="pm-calc-row">
        <span>Invest</span>
        <div className="pm-calc-input-wrap">
          <span className="pm-calc-dollar">$</span>
          <input
            className="pm-calc-input"
            type="number"
            min={50}
            max={1000000}
            step={50}
            value={amount}
            onChange={e => setAmount(Math.max(50, Number(e.target.value)))}
          />
        </div>
      </div>
      <div className="pm-calc-results">
        <div className="pm-calc-result">
          <div className="pm-calc-yr">Year 1</div>
          <div className="pm-calc-val">${Number(y1).toLocaleString()}</div>
          <div className="pm-calc-gain">+${(Number(y1) - amount).toLocaleString()}</div>
        </div>
        <div className="pm-calc-result">
          <div className="pm-calc-yr">Year 3</div>
          <div className="pm-calc-val">${Number(y3).toLocaleString()}</div>
          <div className="pm-calc-gain">+${(Number(y3) - amount).toLocaleString()}</div>
        </div>
        <div className="pm-calc-result accent">
          <div className="pm-calc-yr">Year 5</div>
          <div className="pm-calc-val">${Number(y5).toLocaleString()}</div>
          <div className="pm-calc-gain">+${Number(gain5).toLocaleString()} (+{(Number(gain5) / amount * 100).toFixed(1)}%)</div>
        </div>
      </div>
      <div className="pm-calc-note">Projections based on {apyNum}% APY, compounded annually. Not a guarantee.</div>
    </div>
  )
}

export default function PropertyModal() {
  const { openProperty, setOpenProperty, openWaitlist } = useUI()

  useEffect(() => {
    if (openProperty) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [openProperty])

  useEffect(() => {
    if (!openProperty) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpenProperty(null) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [openProperty, setOpenProperty])

  return (
    <AnimatePresence>
      {openProperty && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={() => setOpenProperty(null)}
        >
          <motion.div
            className="modal-box"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={e => e.stopPropagation()}
          >
            {/* Property image */}
            <div className={`pm-img ${openProperty.imgClass}`} data-caption={openProperty.caption}>
              <button
                className="pm-close"
                onClick={() => setOpenProperty(null)}
                aria-label="Close"
              >
                ✕
              </button>
              <div className="pm-badges">
                <span className="property-chip">
                  <span className="pin" />{openProperty.location}
                </span>
                <span className="property-status">{openProperty.status}</span>
              </div>
            </div>

            <div className="pm-body">
              {/* Header */}
              <div className="pm-header">
                <h2 className="pm-title serif">
                  {openProperty.name} <em>{openProperty.subtitle}</em>
                </h2>
                <div className="pm-address">{openProperty.address}</div>
              </div>

              {/* Stats row */}
              <div className="pm-stats">
                <div className="pm-stat">
                  <div className="label">Token</div>
                  <div className="value">{openProperty.token}</div>
                </div>
                <div className="pm-stat">
                  <div className="label">APY</div>
                  <div className="value accent">{openProperty.apy}</div>
                </div>
                <div className="pm-stat">
                  <div className="label">Term</div>
                  <div className="value">{openProperty.term}</div>
                </div>
                <div className="pm-stat">
                  <div className="label">Area</div>
                  <div className="value">{openProperty.sqft.toLocaleString()} ft²</div>
                </div>
                <div className="pm-stat">
                  <div className="label">Occupancy</div>
                  <div className="value">{openProperty.occupancyRate}</div>
                </div>
                <div className="pm-stat">
                  <div className="label">Type</div>
                  <div className="value">{openProperty.propertyType}</div>
                </div>
              </div>

              {/* Progress */}
              <div className="pm-progress-wrap">
                <div className="pm-progress-header">
                  <span>{openProperty.subscribed}% subscribed</span>
                  <span>{openProperty.raised} of {openProperty.total}</span>
                </div>
                <div className="pm-progress-bar">
                  <motion.div
                    className="pm-progress-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${openProperty.subscribed}%` }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.7, 0.2, 1] }}
                  />
                </div>
              </div>

              {/* Description */}
              <div className="pm-section">
                <div className="pm-section-label">About this property</div>
                <p className="pm-desc">{openProperty.longDescription}</p>
              </div>

              {/* Highlights */}
              <div className="pm-section">
                <div className="pm-section-label">Key highlights</div>
                <div className="pm-highlights">
                  {openProperty.highlights.map((h, i) => (
                    <div className="pm-highlight" key={i}>
                      <span className="pm-highlight-dot" />
                      {h}
                    </div>
                  ))}
                </div>
              </div>

              {/* Investment calculator */}
              <div className="pm-section">
                <InvestCalc apyNum={openProperty.apyNum} />
              </div>

              {/* Documents */}
              <div className="pm-section">
                <div className="pm-section-label">Documents</div>
                <div className="pm-docs">
                  {openProperty.documents.map((doc) => (
                    <button className="pm-doc" key={doc.name}>
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.2">
                        <path d="M2 2h7l3 3v8H2V2z" />
                        <path d="M9 2v3h3" />
                      </svg>
                      <span>{doc.name}</span>
                      <span className="pm-doc-size">{doc.size}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Managed by */}
              <div className="pm-managed">
                <span className="label">Managed by</span>
                <span>{openProperty.managedBy}</span>
                <span className="label">Launched</span>
                <span>{openProperty.launchDate}</span>
              </div>

              {/* CTAs */}
              <div className="pm-ctas">
                <button
                  className="btn btn-primary"
                  onClick={() => openWaitlist(`${openProperty.name} ${openProperty.subtitle}`)}
                >
                  Invest Now <span className="arrow">→</span>
                </button>
                <button className="btn btn-ghost-dark" onClick={() => setOpenProperty(null)}>
                  Back to listings
                </button>
              </div>

              <div className="pm-disclaimer">
                Projected APYs are estimates based on stabilised rental income. Past performance is not a guarantee of future returns. Please read the full offering memorandum before investing.
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
