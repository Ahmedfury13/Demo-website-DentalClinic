import { useCallback, useEffect, useRef, useState } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import SectionHeading from './ui/SectionHeading.jsx'
import Icon from './ui/Icon.jsx'

const AUTOPLAY_MS = 6500

export default function Testimonials() {
  const { content } = useContent()
  const items = content.testimonials
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchX = useRef(null)

  const prev = useCallback(() => setIndex((i) => (i - 1 + items.length) % items.length), [items.length])
  const next = useCallback(() => setIndex((i) => (i + 1) % items.length), [items.length])

  /* Gentle autoplay, paused on hover/focus */
  useEffect(() => {
    if (paused || items.length < 2) return undefined
    const t = setInterval(next, AUTOPLAY_MS)
    return () => clearInterval(t)
  }, [paused, next, items.length])

  const onTouchStart = (e) => {
    touchX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e) => {
    if (touchX.current == null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    if (Math.abs(dx) > 48) (dx < 0 ? next : prev)()
    touchX.current = null
  }

  if (!items.length) return null

  return (
    <section id="testimonials" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionHeading
          eyebrow="Patient Stories"
          title="Smiles That Speak for Us"
          subtitle="Real reviews from real patients — the reason we love what we do."
        />

        <Reveal className="testimonials__stage">
          <div
            className="testimonials__slider"
            role="group"
            aria-roledescription="carousel"
            aria-label="Patient testimonials"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="testimonials__track"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {items.map((t, i) => (
                <div
                  key={i}
                  className="testimonials__slide"
                  aria-hidden={i !== index}
                  aria-roledescription="slide"
                  aria-label={`Testimonial ${i + 1} of ${items.length}`}
                >
                  <figure className="testimonial-card">
                    <span className="testimonial-card__quote" aria-hidden="true">
                      <Icon name="quote" size={46} />
                    </span>
                    <div className="testimonial-card__stars" aria-label={`Rated ${t.rating} out of 5 stars`}>
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Icon key={s} name="star" size={16} className={s <= t.rating ? 'is-on' : 'is-off'} />
                      ))}
                    </div>
                    <blockquote className="testimonial-card__text">“{t.text}”</blockquote>
                    <figcaption className="testimonial-card__who">
                      <span className="testimonial-card__avatar" aria-hidden="true">
                        {t.avatar ? (
                          <img src={t.avatar} alt="" />
                        ) : (
                          t.name
                            .split(' ')
                            .map((w) => w[0])
                            .slice(0, 2)
                            .join('')
                        )}
                      </span>
                      <span>
                        <strong>{t.name}</strong>
                        <small>{t.treatment}</small>
                      </span>
                    </figcaption>
                  </figure>
                </div>
              ))}
            </div>
          </div>

          <div className="testimonials__controls">
            <button type="button" className="testimonials__arrow" onClick={prev} aria-label="Previous testimonial">
              <Icon name="chevronLeft" size={20} />
            </button>
            <div className="testimonials__dots" role="tablist" aria-label="Choose testimonial">
              {items.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Testimonial ${i + 1}`}
                  className={`testimonials__dot ${i === index ? 'is-active' : ''}`}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button type="button" className="testimonials__arrow" onClick={next} aria-label="Next testimonial">
              <Icon name="chevronRight" size={20} />
            </button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
