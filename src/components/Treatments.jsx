import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Icon from './ui/Icon.jsx'
import { scrollToId } from '../utils/scroll.js'

export default function Treatments({ onBookTreatment }) {
  const { content } = useContent()

  return (
    <section id="treatments" className="section treatments" aria-labelledby="treatments-title">
      <div className="container">
        <SectionHeading
          eyebrow="Our Treatments"
          title="Complete Care for Every Smile"
          subtitle="From routine check-ups to full smile makeovers — every treatment is delivered with precision, comfort and care."
        />

        <div className="treatments__grid">
          {content.treatments.map((t, i) => (
            <Reveal key={t.id} delay={(i % 3) * 110} className="treatment-card">
              <div className="treatment-card__media">
                <img src={t.image} alt={t.name} loading="lazy" />
                <span className="treatment-card__icon" aria-hidden="true">
                  <Icon name={t.icon} size={22} />
                </span>
                {t.popular && <span className="treatment-card__flag">Popular</span>}
              </div>
              <div className="treatment-card__body">
                <span className="treatment-card__tag">{t.tagline}</span>
                <h3 className="treatment-card__title">{t.name}</h3>
                <p className="treatment-card__desc">{t.description}</p>
                <div className="treatment-card__meta">
                  {t.price && (
                    <span className="treatment-card__price">
                      From <strong>{t.price}</strong>
                    </span>
                  )}
                  {t.duration && (
                    <span className="treatment-card__duration">
                      <Icon name="clock" size={14} /> {t.duration}
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  className="treatment-card__book"
                  onClick={() => onBookTreatment(t.name)}
                >
                  Book this treatment
                  <Icon name="arrowRight" size={16} />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="treatments__cta" delay={150}>
          <p>Not sure which treatment you need?</p>
          <button type="button" className="text-link" onClick={() => scrollToId('appointment')}>
            Book a consultation — we'll guide you <Icon name="arrowRight" size={15} />
          </button>
        </Reveal>
      </div>
    </section>
  )
}
