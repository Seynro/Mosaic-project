'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUI } from './UIProvider'

const COUNTRIES = [
  'United Arab Emirates', 'Azerbaijan', 'Georgia', 'Turkey',
  'United Kingdom', 'Germany', 'United States', 'Saudi Arabia',
  'Qatar', 'Kuwait', 'Canada', 'Australia', 'France', 'Netherlands',
  'Russia', 'Ukraine', 'Kazakhstan', 'Other',
]

const AMOUNTS = [
  '$50 – $500',
  '$500 – $5,000',
  '$5,000 – $50,000',
  '$50,000+',
]

export default function WaitlistModal() {
  const { waitlistOpen, closeWaitlist, waitlistPropertyName, showToast } = useUI()
  const [step, setStep] = useState<'form' | 'success'>('form')
  const [form, setForm] = useState({ name: '', email: '', country: '', amount: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    if (!waitlistOpen) {
      setTimeout(() => { setStep('form'); setForm({ name: '', email: '', country: '', amount: '' }); setErrors({}) }, 400)
    }
  }, [waitlistOpen])

  useEffect(() => {
    if (waitlistOpen) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [waitlistOpen])

  useEffect(() => {
    if (!waitlistOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') closeWaitlist() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [waitlistOpen, closeWaitlist])

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.name.trim()) e.name = 'Required'
    if (!form.email.includes('@')) e.email = 'Valid email required'
    if (!form.country) e.country = 'Required'
    if (!form.amount) e.amount = 'Required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setStep('success')
    showToast("You're on the list — we'll be in touch.")
  }

  return (
    <AnimatePresence>
      {waitlistOpen && (
        <motion.div
          className="modal-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={closeWaitlist}
        >
          <motion.div
            className="wl-modal"
            initial={{ opacity: 0, y: 32, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.2, 0.7, 0.2, 1] }}
            onClick={e => e.stopPropagation()}
          >
            <button className="wl-close" onClick={closeWaitlist} aria-label="Close">✕</button>

            <AnimatePresence mode="wait">
              {step === 'form' ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 16 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="wl-brand">
                    <span className="dot" style={{ background: 'var(--terracotta)', width: 8, height: 8, display: 'inline-block' }} />
                    <span style={{ fontFamily: 'var(--serif)', fontSize: 18, color: 'var(--pearl)', marginLeft: 10 }}>Mosaic</span>
                  </div>

                  <h2 className="wl-title">
                    {waitlistPropertyName ? (
                      <>Invest in <em>{waitlistPropertyName}</em></>
                    ) : (
                      <>Get <em>early access.</em></>
                    )}
                  </h2>
                  <p className="wl-sub">
                    Join 2,400+ investors on the Mosaic waitlist. We'll reach out with KYC onboarding details as we open capacity.
                  </p>

                  <form className="wl-form" onSubmit={handleSubmit} noValidate>
                    <div className="wl-field">
                      <label className="wl-label">Full name</label>
                      <input
                        className={`wl-input${errors.name ? ' error' : ''}`}
                        type="text"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      />
                      {errors.name && <span className="wl-error">{errors.name}</span>}
                    </div>

                    <div className="wl-field">
                      <label className="wl-label">Email address</label>
                      <input
                        className={`wl-input${errors.email ? ' error' : ''}`}
                        type="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      />
                      {errors.email && <span className="wl-error">{errors.email}</span>}
                    </div>

                    <div className="wl-field">
                      <label className="wl-label">Country of residence</label>
                      <select
                        className={`wl-input wl-select${errors.country ? ' error' : ''}`}
                        value={form.country}
                        onChange={e => setForm(f => ({ ...f, country: e.target.value }))}
                      >
                        <option value="">Select country…</option>
                        {COUNTRIES.map(c => <option key={c}>{c}</option>)}
                      </select>
                      {errors.country && <span className="wl-error">{errors.country}</span>}
                    </div>

                    <div className="wl-field">
                      <label className="wl-label">Intended first investment</label>
                      <div className="wl-radios">
                        {AMOUNTS.map(a => (
                          <label key={a} className={`wl-radio${form.amount === a ? ' selected' : ''}`}>
                            <input
                              type="radio"
                              name="amount"
                              value={a}
                              checked={form.amount === a}
                              onChange={() => setForm(f => ({ ...f, amount: a }))}
                            />
                            {a}
                          </label>
                        ))}
                      </div>
                      {errors.amount && <span className="wl-error">{errors.amount}</span>}
                    </div>

                    <button type="submit" className="btn btn-primary wl-submit">
                      Join the waitlist <span className="arrow">→</span>
                    </button>
                  </form>

                  <div className="wl-badges">
                    <span>VARA licensed</span>
                    <span className="wl-badge-dot" />
                    <span>{"Lloyd's"} insured</span>
                    <span className="wl-badge-dot" />
                    <span>Polygon on-chain</span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  className="wl-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="wl-success-icon">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" stroke="var(--terracotta)" strokeWidth="1.5">
                      <circle cx="16" cy="16" r="14" />
                      <path d="M9 16l5 5 9-9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <h2 className="wl-title">{"You're on the list."}</h2>
                  <p className="wl-sub">
                    Thank you, {form.name.split(' ')[0]}. We'll send KYC onboarding details to <strong style={{ color: 'var(--terracotta)' }}>{form.email}</strong> as soon as your spot is confirmed.
                  </p>
                  <div className="wl-success-steps">
                    <div className="wl-success-step">
                      <span className="num">01</span>
                      <span>KYC verification email from Sumsub (~10 min)</span>
                    </div>
                    <div className="wl-success-step">
                      <span className="num">02</span>
                      <span>Wallet setup guide &amp; property access</span>
                    </div>
                    <div className="wl-success-step">
                      <span className="num">03</span>
                      <span>First USDC yield — 1st of next month</span>
                    </div>
                  </div>
                  <button className="btn btn-ghost-light" style={{ marginTop: 32, borderColor: 'rgba(244,239,230,0.3)' }} onClick={closeWaitlist}>
                    Back to Mosaic
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
