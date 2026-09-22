import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Icon from './ui/Icon.jsx'

const SOCIALS = [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'twitter', label: 'X (Twitter)' },
  { key: 'youtube', label: 'YouTube' },
]

export default function Contact() {
  const { content, site } = useContent()
  const clinic = site.clinic

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="container">
        <SectionHeading
          eyebrow={content.contact.eyebrow}
          title={content.contact.title}
          subtitle={content.contact.subtitle}
        />

        <div className="contact__grid">
          <Reveal variant="left" className="contact__info">
            <div className="contact__cards">
              <div className="contact__card">
                <span className="contact__card-icon"><Icon name="pin" size={20} /></span>
                <div>
                  <h3>Visit Us</h3>
                  <p>{clinic.address}</p>
                  <a
                    className="text-link"
                    href={clinic.mapDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {content.contact.directionsLabel} <Icon name="external" size={13} />
                  </a>
                </div>
              </div>

              <div className="contact__card">
                <span className="contact__card-icon"><Icon name="phone" size={20} /></span>
                <div>
                  <h3>Call Us</h3>
                  <p>
                    <a href={`tel:${clinic.phone}`}>{clinic.phone}</a>
                  </p>
                  <p className="contact__muted">Mon–Sat: 9 AM – 8 PM</p>
                </div>
              </div>

              <div className="contact__card">
                <span className="contact__card-icon"><Icon name="mail" size={20} /></span>
                <div>
                  <h3>Email Us</h3>
                  <p>
                    <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                  </p>
                </div>
              </div>

              <div className="contact__card">
                <span className="contact__card-icon"><Icon name="clock" size={20} /></span>
                <div>
                  <h3>Opening Hours</h3>
                  {clinic.hours.map((h) => (
                    <p key={h.days} className="contact__hours">
                      <span>{h.days}</span>
                      <strong>{h.time}</strong>
                    </p>
                  ))}
                </div>
              </div>
            </div>

            <div className="contact__social">
              <span>Follow us</span>
              <div>
                {SOCIALS.filter((s) => clinic.social?.[s.key]).map((s) => (
                  <a
                    key={s.key}
                    href={clinic.social[s.key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                  >
                    <Icon name={s.key} size={17} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={120} className="contact__map-wrap">
            <iframe
              className="contact__map"
              title={`Map — ${clinic.name} location`}
              src={clinic.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <div className="contact__map-badge">
              <span className="contact__map-badge-icon"><Icon name="pin" size={16} /></span>
              <span>
                <strong>{clinic.name}</strong>
                <small>{clinic.address}</small>
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
