import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import Button from './ui/Button.jsx'
import Icon from './ui/Icon.jsx'
import { useCountUp } from '../utils/useCountUp.js'
import { scrollToId } from '../utils/scroll.js'

export default function About() {
  const { content } = useContent()
  const about = content.about
  const { ref, value } = useCountUp(Number(about.experienceBadge.value))

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <Reveal variant="left" className="about__media">
          <div className="about__media-main">
            <img src={about.image} alt={about.imageAlt} loading="lazy" />
          </div>
          <div className="about__media-badge">
            <span className="about__media-badge-num" ref={ref}>
              {Number(value).toLocaleString('en-IN')}
              {about.experienceBadge.suffix}
            </span>
            <span className="about__media-badge-label">{about.experienceBadge.label}</span>
          </div>
          <div className="about__media-accent" aria-hidden="true" />
        </Reveal>

        <Reveal variant="right" className="about__copy" delay={120}>
          <p className="section-head__eyebrow">{about.eyebrow}</p>
          <h2 id="about-title" className="section-head__title about__title">
            {about.title}
          </h2>
          {about.paragraphs.map((p, i) => (
            <p key={i} className="about__text">
              {p}
            </p>
          ))}

          <ul className="about__points">
            {about.points.map((point) => (
              <li key={point}>
                <span className="about__point-icon">
                  <Icon name="check" size={14} />
                </span>
                {point}
              </li>
            ))}
          </ul>

          <div className="about__foot">
            <Button variant="outline" iconRight="arrowRight" onClick={() => scrollToId('doctors')}>
              Meet Our Doctors
            </Button>
            <div className="about__signature">
              <strong>{about.signature}</strong>
              <span>{about.signatureRole}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
