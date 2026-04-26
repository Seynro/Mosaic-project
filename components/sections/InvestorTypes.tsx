import { Reveal } from '@/components/ui/Reveal'
import { investors } from '@/lib/content'

export default function InvestorTypes() {
  return (
    <section className="investors" id="investors">
      <div className="container">
        <Reveal className="investors-head">
          <div className="left">
            <span className="eyebrow" style={{ marginBottom: '18px', display: 'block' }}>
              Who buys in
            </span>
            <h2>
              People buy not for yield,{' '}
              <em>but for connection.</em>
            </h2>
          </div>
          <div className="quote">
            A return is a return anywhere. Owning a piece of where you&apos;re{' '}
            <em>from</em> — that&apos;s something else.
          </div>
        </Reveal>

        <Reveal className="investor-grid">
          {investors.map((inv) => (
            <div className={`investor-card${inv.alt ? ' alt' : ''}`} key={inv.id}>
              <div className={`investor-portrait ${inv.portraitClass}`}>
                <div className="caption">{inv.caption}</div>
              </div>
              <div className="investor-num">
                <span>{inv.num}</span>
                <span>{inv.scale}</span>
              </div>
              <h3>
                {inv.title} <em>{inv.titleEm}</em>
              </h3>
              <p>{inv.description}</p>
              <div className="investor-tag">
                <span>{inv.tag1}</span>
                <span>{inv.tag2}</span>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
