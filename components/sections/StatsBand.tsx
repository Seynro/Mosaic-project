'use client'

import { useEffect, useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Reveal } from '@/components/ui/Reveal'
import { stats } from '@/lib/content'

function CountUp({ target, duration = 1800 }: { target: number; duration?: number }) {
  const [val, setVal] = useState(0)
  const spanRef = useRef<HTMLSpanElement>(null)
  const inView = useInView(spanRef, { once: true })

  useEffect(() => {
    if (!inView) return
    const startTime = performance.now()

    const animate = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      const current = target * eased
      if (t < 1) {
        setVal(target < 10 ? parseFloat(current.toFixed(1)) : Math.round(current))
        requestAnimationFrame(animate)
      } else {
        setVal(target)
      }
    }

    requestAnimationFrame(animate)
  }, [inView, target, duration])

  return <span ref={spanRef}>{val}</span>
}

export default function StatsBand() {
  return (
    <section className="stats" id="stats">
      <div className="tiles-cluster stats-tile-bg" aria-hidden="true">
        {Array.from({ length: 48 }).map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="container">
        <Reveal className="stats-head">
          <div>
            <span className="eyebrow" style={{ marginBottom: '18px', display: 'block' }}>
              Market in motion
            </span>
            <h2>
              A category being{' '}
              <em>built</em> in real time.
            </h2>
          </div>
          <p>
            Tokenized real-world assets are moving from pilot programs to a base
            layer of global capital markets. Mosaic enters this market regionally
            focused, fully regulated, and yield-paying from day one.
          </p>
        </Reveal>

        <Reveal className="stats-row">
          {stats.map((s, i) => (
            <div className="stat" key={i}>
              <div className="label">
                <span>
                  0{i + 1} / {s.label}
                </span>
                <span>{s.year}</span>
              </div>
              <div className="value">
                <CountUp target={s.target} />
                <span className="unit">{s.unit}</span>
              </div>
              <div className="desc">{s.description}</div>
              <div className="source">{s.source}</div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
