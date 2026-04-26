'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function CookieBanner() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const accepted = localStorage.getItem('mosaic-cookies')
    if (!accepted) {
      const t = setTimeout(() => setVisible(true), 1800)
      return () => clearTimeout(t)
    }
  }, [])

  const accept = () => {
    localStorage.setItem('mosaic-cookies', '1')
    setVisible(false)
  }

  const decline = () => {
    localStorage.setItem('mosaic-cookies', '0')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="cookie-banner"
          initial={{ y: '100%', opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ duration: 0.4, ease: [0.2, 0.7, 0.2, 1] }}
        >
          <div className="cookie-text">
            <span className="cookie-icon">🍪</span>
            <span>
              We use essential cookies to operate the platform and optional analytics cookies to improve your experience.{' '}
              <a href="#" className="cookie-link">Cookie policy →</a>
            </span>
          </div>
          <div className="cookie-actions">
            <button className="cookie-btn-decline" onClick={decline}>Decline</button>
            <button className="cookie-btn-accept" onClick={accept}>Accept all</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
