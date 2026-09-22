import { useContent } from '../context/ContentContext.jsx'
import Icon from './ui/Icon.jsx'
import logoMark from '../assets/logo.svg'
import { scrollToId } from '../utils/scroll.js'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'treatments', label: 'Treatments' },
  { id: 'doctors', label: 'Doctors' },
  { id: 'why', label: 'Why Choose Us' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'contact', label: 'Contact' },
]

const SOCIALS = [
  { key: 'facebook', label: 'Facebook' },
  { key: 'instagram', label: 'Instagram' },
  { key: 'twitter', label: 'X (Twitter)' },
  { key: 'youtube', label: 'YouTube' },
]

export default function Footer() {
  const { content, site } = useContent()
  const clinic = site.clinic

  return (
    <footer className="footer" aria-label="Footer">
      <div className="container">
        <div className="footer__grid">
          <div className="footer__brand">
            <a href="#home" className="brand brand--footer" onClick={(e) => { e.preventDefault(); scrollToId('home') }}>
              <img src={clinic.logo || logoMark} alt="" className="brand__mark" width="44" height="44" />
              <span className="brand__text">
                <span className="brand__name">{clinic.name}</span>
                <span className="brand__tag">{clinic.tagline}</span>
              </span>
            </a>
            <p className="footer__about">{content.footer.aboutText}</p>
            <div className="footer__social">
              {SOCIALS.filter((s) => clinic.social?.[s.key]).map((s) => (
                <a key={s.key} href={clinic.social[s.key]} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
                  <Icon name={s.key} size={16} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer__col" aria-label="Quick links">
            <h3>Quick Links</h3>
            <ul>
              {NAV_LINKS.map((l) => (
                <li key={l.id}>
                  <a href={`#${l.id}`} onClick={(e) => { e.preventDefault(); scrollToId(l.id) }}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#appointment" onClick={(e) => { e.preventDefault(); scrollToId('appointment') }}>
                  Book Appointment
                </a>
              </li>
            </ul>
          </nav>

          <nav className="footer__col" aria-label="Treatments">
            <h3>Treatments</h3>
            <ul>
              {content.treatments.map((t) => (
                <li key={t.id}>
                  <a href="#treatments" onClick={(e) => { e.preventDefault(); scrollToId('treatments') }}>
                    {t.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3>Contact</h3>
            <ul className="footer__contact">
              <li>
                <Icon name="pin" size={15} />
                <span>{clinic.address}</span>
              </li>
              <li>
                <Icon name="phone" size={15} />
                <a href={`tel:${clinic.phone}`}>{clinic.phone}</a>
              </li>
              <li>
                <Icon name="mail" size={15} />
                <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
              </li>
              {clinic.hours.map((h) => (
                <li key={h.days}>
                  <Icon name="clock" size={15} />
                  <span>{h.days}: {h.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            © {new Date().getFullYear()} {clinic.name}. {content.footer.copyrightSuffix}
          </p>
          <a className="footer__admin" href="#/admin" aria-label="Open the admin panel (clinic staff)">
            <Icon name="edit" size={13} /> Admin Panel
          </a>
        </div>
      </div>
    </footer>
  )
}
