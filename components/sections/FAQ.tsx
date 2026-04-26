'use client'

import { useState } from 'react'
import { Reveal } from '@/components/ui/Reveal'
import { faqs } from '@/lib/content'

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  const toggle = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx)
  }

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="faq-grid">
          <Reveal>
            <aside className="faq-aside">
              <span className="eyebrow">Frequently asked</span>
              <h2>
                The fine print, <em>plainly.</em>
              </h2>
              <p>
                Tokenized real estate is new — and the right questions are the
                ones about regulation, recourse, and what happens when things go
                sideways. Here are the answers we get most.
              </p>
              <div className="faq-contact">
                Still unsure? Talk to our investor relations desk —
                <strong>investors@mosaic.capital</strong>
              </div>
            </aside>
          </Reveal>

          <Reveal>
            <div className="faq-list">
              {faqs.map((faq, idx) => (
                <div
                  className={`faq-item${openIdx === idx ? ' open' : ''}`}
                  key={faq.num}
                  onClick={() => toggle(idx)}
                >
                  <div className="faq-q">
                    <span className="q-num">{faq.num}</span>
                    <span className="q-text">{faq.question}</span>
                    <span className="q-toggle">
                      <span className="plus" />
                    </span>
                  </div>
                  <div className="faq-a">
                    <div className="faq-a-inner">{faq.answer}</div>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
