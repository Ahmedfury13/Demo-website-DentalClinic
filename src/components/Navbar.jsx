import { useEffect, useState } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import Button from './ui/Button.jsx'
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

export default function Navbar() {
  const { site } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  /* Glass header once the page scrolls */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  /* Highlight the section currently in view */
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!sections.length || typeof IntersectionObserver === 'undefined') return undefined
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-40% 0px -55% 0px' }
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  /* Lock body scroll while the mobile menu is open */
  useEffect(() => {
    document.body.classList.toggle('no-scroll', open)
    return () => document.body.classList.remove('no-scroll')
  }, [open])

  const go = (id) => {
    setOpen(false)
    // Wait for the menu to close before scrolling on mobile
    setTimeout(() => scrollToId(id), open ? 60 : 0)
  }

  return (
    <header className={`header ${scrolled || open ? 'header--scrolled' : ''}`}>
      <div className="container header__inner">
        <a href="#home" className="brand" onClick={(e) => { e.preventDefault(); go('home') }} aria-label={`${site.clinic.name} — home`}>
          <img
            src={site.clinic.logo || logoMark}
            alt=""
            className="brand__mark"
            width="44"
            height="44"
          />
          <span className="brand__text">
            <span className="brand__name">{site.clinic.name}</span>
            <span className="brand__tag">{site.clinic.tagline}</span>
          </span>
        </a>

        <nav className="nav" aria-label="Primary">
          <ul className="nav__list">
            {NAV_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`nav__link ${active === link.id ? 'is-active' : ''}`}
                  onClick={(e) => { e.preventDefault(); go(link.id) }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <Button variant="primary" size="sm" icon="calendar" onClick={() => go('appointment')}>
            Book Appointment
          </Button>
          <button
            className="hamburger"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`hamburger__line ${open ? 'is-a' : ''}`} />
            <span className={`hamburger__line ${open ? 'is-b' : ''}`} />
            <span className={`hamburger__line ${open ? 'is-c' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div id="mobile-menu" className={`mobile-menu ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <nav aria-label="Mobile">
          <ul className="mobile-menu__list">
            {NAV_LINKS.map((link, i) => (
              <li key={link.id} style={{ transitionDelay: open ? `${90 + i * 55}ms` : '0ms' }}>
                <a
                  href={`#${link.id}`}
                  className={`mobile-menu__link ${active === link.id ? 'is-active' : ''}`}
                  onClick={(e) => { e.preventDefault(); go(link.id) }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mobile-menu__footer" style={{ transitionDelay: open ? '480ms' : '0ms' }}>
          <Button variant="primary" icon="calendar" className="mobile-menu__cta" onClick={() => go('appointment')}>
            Book Appointment
          </Button>
          <a className="mobile-menu__phone" href={`tel:${site.clinic.phone}`}>
            <Icon name="phone" size={16} /> {site.clinic.phone}
          </a>
        </div>
      </div>
    </header>
  )
}
