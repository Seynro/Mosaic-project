'use client'

import { motion, useScroll, useTransform } from 'framer-motion'

export default function Hero() {
  const { scrollY } = useScroll()
  const imgY = useTransform(scrollY, [0, 800], [0, 200])
  const imgScale = useTransform(scrollY, [0, 800], [1, 1.16])

  return (
    <header className="hero">
      <motion.div
        className="hero-image"
        style={{ y: imgY, scale: imgScale }}
      />
      <div className="hero-grain" />

      <div className="tiles-cluster hero-tile-accent" aria-hidden="true">
        {Array.from({ length: 18 }).map((_, i) => (
          <span key={i} style={{ opacity: [0.9, 0.4, 0.3, 1, 0.5, 0.2, 0.4, 1, 1, 0.6, 1, 0.3, 1, 0.5, 0.2, 1, 0.7, 1][i] }} />
        ))}
      </div>

      <div className="hero-caption">
        <div>Flame Towers — Baku</div>
        <div className="dim">Golden hour · 40.3777° N</div>
      </div>

      <div className="hero-content">
        <div className="hero-meta">
          <span className="eyebrow">Est. Baku · 2025</span>
          <span className="divider" />
          <span className="small">VARA Regulated · Dubai Law</span>
        </div>

        <h1 className="hero-wordmark">
          M<em>o</em>saic
        </h1>

        <p className="hero-tag">
          Tokenized real estate for the Caucasus &amp; Türkiye.
        </p>
        <p className="hero-sub">
          Own a piece of Baku, Tbilisi, and Istanbul — fractional title held in
          regulated SPVs, settled on-chain, distributed monthly in USDC.
          Starting at $50.
        </p>

        <div className="hero-ctas">
          <a href="#properties" className="btn btn-primary">
            Browse Properties <span className="arrow">→</span>
          </a>
          <a href="#how" className="btn btn-ghost-light">
            Learn How It Works
          </a>
        </div>
      </div>

      <div className="hero-bottom-bar">
        <div className="col">
          <span>
            <strong>3</strong> Cities
          </span>
          <span>
            <strong>12</strong> Active Listings
          </span>
          <span>
            <strong>$2.4M</strong> Tokenized to date
          </span>
        </div>
        <div className="col">
          <span>Scroll to explore</span>
          <span>↓</span>
        </div>
      </div>
    </header>
  )
}
