import { useContent } from '../context/ContentContext.jsx'
import Button from './ui/Button.jsx'
import Icon from './ui/Icon.jsx'
import { useCountUp } from '../utils/useCountUp.js'
import { scrollToId } from '../utils/scroll.js'

function Stat({ stat, delay }) {
  const { ref, value } = useCountUp(Number(stat.value))
  return (
    <div className="hero__stat anim" style={{ animationDelay: `${delay}ms` }}>
      <div className="hero__stat-num" ref={ref}>
        {Number(value).toLocaleString('en-IN')}
        <span className="hero__stat-suffix">{stat.suffix}</span>
      </div>
      <div className="hero__stat-label">{stat.label}</div>
    </div>
  )
}

export default function Hero() {
  const { content, site } = useContent()
  const hero = content.hero

  return (
    <section id="home" className="hero" aria-label="Welcome">
      <div className="hero__glow hero__glow--1" aria-hidden="true" />
      <div className="hero__glow hero__glow--2" aria-hidden="true" />

      <div className="container">
        <div className="hero__grid">
          <div className="hero__copy">
            <span className="hero__badge anim anim-1">
              <Icon name="sparkle" size={15} />
              {hero.badge}
            </span>

            <h1 className="hero__title anim anim-2">
              {hero.title}{' '}
              <em className="hero__title-accent">{hero.titleAccent}</em>
            </h1>

            <p className="hero__desc anim anim-3">{hero.description}</p>

            <div className="hero__ctas anim anim-4">
              <Button icon="calendar" iconRight="arrowRight" onClick={() => scrollToId('appointment')}>
                Book an Appointment
              </Button>
              <Button variant="outline" onClick={() => scrollToId('treatments')}>
                Explore Our Treatments
              </Button>
            </div>

            <ul className="hero__trust anim anim-5">
              {hero.trustPoints.map((t) => (
                <li key={t.label}>
                  <span className="hero__trust-icon">
                    <Icon name={t.icon} size={17} />
                  </span>
                  {t.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="hero__media anim anim-3">
            <div className="hero__media-frame">
              <img
                src={hero.image}
                alt={hero.imageAlt}
                className="hero__img"
                fetchPriority="high"
              />
            </div>

            <div className="hero__float hero__float--1">
              <span className="hero__float-icon">
                <Icon name={hero.floatingBadge1.icon} size={18} />
              </span>
              <span>
                <strong>{hero.floatingBadge1.value}</strong>
                <small>{hero.floatingBadge1.label}</small>
              </span>
            </div>

            <div className="hero__float hero__float--2">
              <span className="hero__float-stars" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Icon key={i} name="star" size={13} />
                ))}
              </span>
              <span>
                <strong>{hero.floatingBadge2.value}</strong>
                <small>{hero.floatingBadge2.label}</small>
              </span>
            </div>
          </div>
        </div>

        <div className="hero__stats" role="list" aria-label="Clinic highlights">
          {content.stats.map((stat, i) => (
            <Stat key={stat.label} stat={stat} delay={350 + i * 90} />
          ))}
        </div>
      </div>
    </section>
  )
}
