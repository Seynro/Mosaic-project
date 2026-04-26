import { Reveal } from '@/components/ui/Reveal'
import { properties } from '@/lib/content'

export default function Properties() {
  return (
    <section className="properties" id="properties">
      <div className="container">
        <Reveal className="properties-head">
          <div>
            <span
              className="eyebrow"
              style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '18px' }}
            >
              <span
                style={{ width: '8px', height: '8px', background: 'var(--terracotta)', display: 'inline-block' }}
              />
              Featured properties
            </span>
            <h2>
              Buildings worth{' '}
              <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>
                owning a piece of.
              </em>
            </h2>
          </div>
          <div className="right">
            <span className="mono">Listings · live</span>
            <strong>03 of 12</strong>
          </div>
        </Reveal>

        <Reveal className="property-grid">
          {properties.map((p) => (
            <article className="property-card" key={p.id}>
              <div
                className={`property-img ${p.imgClass}`}
                data-caption={p.caption}
              >
                <div className="property-chip">
                  <span className="pin" />
                  {p.location}
                </div>
                <div className="property-status">{p.status}</div>
              </div>
              <div className="property-body">
                <div className="property-title serif">
                  {p.name} <em>{p.subtitle}</em>
                </div>
                <p className="property-desc">{p.description}</p>
                <div className="property-stats">
                  <div className="property-stat">
                    <div className="label">Token</div>
                    <div className="value">{p.token}</div>
                  </div>
                  <div className="property-stat">
                    <div className="label">APY</div>
                    <div className="value accent">{p.apy}</div>
                  </div>
                  <div className="property-stat">
                    <div className="label">Term</div>
                    <div className="value">{p.term}</div>
                  </div>
                </div>
                <div className="property-progress">
                  <span>{p.subscribed}% subscribed</span>
                  <div className="bar">
                    <span style={{ width: `${p.subscribed}%` }} />
                  </div>
                  <span>
                    {p.raised} / {p.total}
                  </span>
                </div>
                <div className="property-cta">
                  View details <span className="arrow">→</span>
                </div>
              </div>
            </article>
          ))}
        </Reveal>

        <div style={{ marginTop: '48px', display: 'flex', justifyContent: 'center' }}>
          <a href="#" className="btn btn-ghost-dark">
            View all 12 listings <span className="arrow">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}
