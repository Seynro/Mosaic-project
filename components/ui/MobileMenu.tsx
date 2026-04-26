'use client'

import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUI } from './UIProvider'

const NAV_LINKS = [
  { href: '#how', label: 'How it works' },
  { href: '#properties', label: 'Properties' },
  { href: '#why', label: 'Why Mosaic' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#faq', label: 'FAQ' },
]

export default function MobileMenu() {
  const { mobileMenuOpen, setMobileMenuOpen, openWaitlist } = useUI()

  useEffect(() => {
    if (mobileMenuOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [mobileMenuOpen])

  const close = () => setMobileMenuOpen(false)

  return (
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          className="mobile-menu"
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: '100%' }}
          transition={{ duration: 0.35, ease: [0.2, 0.7, 0.2, 1] }}
        >
          {/* Top bar */}
          <div className="mobile-menu-top">
            <a href="#" className="nav-brand" onClick={close}>
              <span className="dot" />
              Mosaic
            </a>
            <button className="mobile-menu-close" onClick={close} aria-label="Close menu">
              <span />
              <span />
            </button>
          </div>

          {/* Links */}
          <nav className="mobile-menu-links">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="mobile-menu-link"
                onClick={close}
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 + i * 0.06, duration: 0.3 }}
              >
                <span className="mobile-menu-num">0{i + 1}</span>
                {link.label}
              </motion.a>
            ))}
          </nav>

          {/* Bottom */}
          <div className="mobile-menu-bottom">
            <button
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center' }}
              onClick={() => { close(); openWaitlist() }}
            >
              Get early access <span className="arrow">→</span>
            </button>
            <div className="mobile-menu-meta">
              <span>VARA licensed · Dubai Law</span>
              <span>VASP-2024-0387</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
