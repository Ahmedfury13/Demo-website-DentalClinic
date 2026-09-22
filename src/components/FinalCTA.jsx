import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import Button from './ui/Button.jsx'
import { scrollToId } from '../utils/scroll.js'

export default function FinalCTA() {
  const { content, site } = useContent()
  const cta = content.cta

  return (
    <section className="section cta" aria-labelledby="cta-title">
      <div className="container">
        <Reveal className="cta__banner">
          <div className="cta__pattern" aria-hidden="true" />
          <h2 id="cta-title" className="cta__title">{cta.title}</h2>
          <p className="cta__text">{cta.text}</p>
          <div className="cta__actions">
            <Button variant="white" size="lg" icon="calendar" iconRight="arrowRight" onClick={() => scrollToId('appointment')}>
              {cta.buttonLabel}
            </Button>
            <Button variant="ghost-light" size="lg" icon="phone" href={`tel:${site.clinic.phone}`}>
              {site.clinic.phone}
            </Button>
          </div>
          {cta.note && <p className="cta__note">{cta.note}</p>}
        </Reveal>
      </div>
    </section>
  )
}
