'use client'

import { useEffect, useState } from 'react'
import { useUI } from './UIProvider'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { openWaitlist, setMobileMenuOpen } = useUI()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} id="nav">
      <a href="#" className="nav-brand">
        <span className="dot" />
        Mosaic
      </a>

      <div className="nav-links">
        <a href="#how">How it works</a>
        <a href="#properties">Properties</a>
        <a href="#why">Why Mosaic</a>
        <a href="#roadmap">Roadmap</a>
        <a href="#faq">FAQ</a>
      </div>

      <div className="nav-right">
        <button className="btn nav-cta" onClick={() => openWaitlist()}>
          Get early access <span className="arrow">→</span>
        </button>
        <button
          className="hamburger"
          aria-label="Open menu"
          onClick={() => setMobileMenuOpen(true)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
