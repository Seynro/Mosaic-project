import { Reveal } from '@/components/ui/Reveal'
import { roadmapItems } from '@/lib/content'

export default function Roadmap() {
  return (
    <section className="roadmap" id="roadmap">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow">Roadmap</span>
          <h2>
            Five years,{' '}
            <em style={{ fontStyle: 'italic', color: 'var(--terracotta)' }}>
              three cities,
            </em>{' '}
            one mosaic.
          </h2>
          <p>
            Mosaic is built city-by-city, asset-by-asset. We expand only as fast
            as our regulatory licenses, asset pipeline, and operator quality allow.
          </p>
        </Reveal>

        <Reveal className="roadmap-grid">
          <div className="roadmap-line" />
          <div className="roadmap-row">
            {roadmapItems.map((item) => (
              <div
                className={`roadmap-step${item.status ? ` ${item.status}` : ''}`}
                key={item.year}
              >
                <span className="marker" />
                <div className="year">{item.year}</div>
                <div className="phase">{item.phase}</div>
                <h4>{item.title}</h4>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
