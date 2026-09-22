import { useEffect, useMemo, useRef, useState } from 'react'
import { useContent } from '../context/ContentContext.jsx'
import Reveal from './ui/Reveal.jsx'
import Icon from './ui/Icon.jsx'
import { validateBooking, formatTime12h, formatDateLong, isValidEmail } from '../utils/validation.js'
import { buildBookingMessage, openWhatsApp } from '../utils/whatsapp.js'
import { scrollToId } from '../utils/scroll.js'

const EMPTY = { name: '', phone: '', email: '', date: '', time: '', treatment: '', message: '' }

export default function Appointment({ prefill }) {
  const { site, content } = useContent()
  const clinic = site.clinic
  const settings = site.appointment

  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [confirmed, setConfirmed] = useState(null) // snapshot of the confirmed booking
  const formRef = useRef(null)

  /* Prefill treatment / doctor when the user clicks a booking CTA elsewhere */
  useEffect(() => {
    if (!prefill) return
    setValues((v) => ({
      ...v,
      treatment: prefill.treatment || v.treatment,
      message: prefill.message ? prefill.message : v.message,
    }))
  }, [prefill])

  const treatmentOptions = useMemo(() => content.treatments.map((t) => t.name), [content.treatments])

  const todayISO = useMemo(() => {
    const d = new Date()
    const off = d.getTimezoneOffset()
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
  }, [])

  const maxISO = useMemo(() => {
    const d = new Date(`${todayISO}T00:00:00`)
    d.setDate(d.getDate() + Number(settings.maxDaysAhead) || 30)
    const off = d.getTimezoneOffset()
    return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10)
  }, [todayISO, settings.maxDaysAhead])

  const isClosedDay = (iso) => {
    const d = new Date(`${iso}T00:00:00`)
    return (settings.closedDays || []).includes(d.getDay())
  }

  const set = (key) => (e) => {
    const value = e.target.value
    setValues((v) => ({ ...v, [key]: value }))
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const nextErrors = validateBooking(values, {
      closedWeekdays: settings.closedDays || [],
      maxDaysAhead: settings.maxDaysAhead,
    })
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const first = Object.keys(nextErrors)[0]
      formRef.current?.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    if (!clinic.whatsapp) {
      setErrors({ form: 'WhatsApp is not configured yet. Please set the clinic WhatsApp number in siteConfig.json or the Admin panel.' })
      return
    }

    const booking = {
      name: values.name.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
      treatment: values.treatment.trim(),
      date: formatDateLong(values.date),
      time: formatTime12h(values.time),
      message: values.message.trim(),
    }

    setSubmitting(true)
    // Short pause so the success panel renders before the redirect
    setTimeout(() => {
      openWhatsApp(clinic.whatsapp, buildBookingMessage(booking, clinic.name))
      setSubmitting(false)
      setConfirmed(booking)
    }, 550)
  }

  const resetForm = () => {
    setValues(EMPTY)
    setErrors({})
    setConfirmed(null)
  }

  const field = (key, label, required, error, children) => (
    <div className={`booking__field ${error ? 'has-error' : ''}`}>
      <label className="booking__label" htmlFor={`bk-${key}`}>
        {label} {required && <span className="booking__req" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p className="booking__error" id={`bk-${key}-error`} role="alert">
          {error}
        </p>
      )}
    </div>
  )

  return (
    <section id="appointment" className="section booking" aria-labelledby="booking-title">
      <div className="container booking__grid">
        {/* Left: why book + clinic info */}
        <Reveal variant="left" className="booking__intro">
          <div className="booking__intro-inner">
            <p className="section-head__eyebrow">Appointments</p>
            <h2 id="booking-title" className="section-head__title booking__intro-title">
              Book Your Visit in Under a Minute
            </h2>
            <p className="booking__intro-text">
              Choose a time that suits you — we'll confirm your appointment directly on WhatsApp.
              No calls, no waiting, no hassle.
            </p>
            <ol className="booking__steps">
              <li>
                <span>1</span> Select your treatment & preferred time
              </li>
              <li>
                <span>2</span> Fill in your details
              </li>
              <li>
                <span>3</span> Confirm on WhatsApp — done!
              </li>
            </ol>

            <div className="booking__intro-cards">
              <a className="booking__intro-card" href={`tel:${clinic.phone}`}>
                <span className="booking__intro-card-icon"><Icon name="phone" size={18} /></span>
                <span>
                  <small>Call us</small>
                  <strong>{clinic.phone}</strong>
                </span>
              </a>
              <div className="booking__intro-card">
                <span className="booking__intro-card-icon"><Icon name="clock" size={18} /></span>
                <span>
                  <small>Opening hours</small>
                  {clinic.hours.map((h) => (
                    <strong key={h.days} className="booking__hours-line">
                      {h.days}: {h.time}
                    </strong>
                  ))}
                </span>
              </div>
            </div>
            <p className="booking__note">
              <Icon name="checkCircle" size={15} /> {settings.note}
            </p>
          </div>
        </Reveal>

        {/* Right: the booking form */}
        <Reveal variant="right" delay={120} className="booking__form-wrap">
          {confirmed ? (
            <div className="booking__success" role="status">
              <span className="booking__success-icon">
                <Icon name="check" size={30} />
              </span>
              <h3>Almost done — check WhatsApp!</h3>
              <p>
                We've opened WhatsApp with your appointment request to <strong>{clinic.name}</strong>.
                Just press <strong>Send</strong> to confirm.
              </p>
              <ul className="booking__success-summary">
                <li><span>Name</span><strong>{confirmed.name}</strong></li>
                <li><span>Phone</span><strong>{confirmed.phone}</strong></li>
                {confirmed.email && <li><span>Email</span><strong>{confirmed.email}</strong></li>}
                <li><span>Treatment</span><strong>{confirmed.treatment}</strong></li>
                <li><span>Date</span><strong>{confirmed.date}</strong></li>
                <li><span>Time</span><strong>{confirmed.time}</strong></li>
                {confirmed.message && <li><span>Message</span><strong>{confirmed.message}</strong></li>}
              </ul>
              <div className="booking__success-actions">
                <a
                  className="btn btn--primary"
                  href={`https://wa.me/${String(clinic.whatsapp).replace(/\D/g, '')}?text=${encodeURIComponent(
                    buildBookingMessage(confirmed, clinic.name)
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" size={18} /> Open WhatsApp
                </a>
                <button type="button" className="btn btn--ghost" onClick={resetForm}>
                  Book another appointment
                </button>
              </div>
            </div>
          ) : (
            <form className="booking__form" onSubmit={handleSubmit} noValidate ref={formRef}>
              <h3 className="booking__form-title">Appointment Request</h3>

              {errors.form && (
                <p className="booking__banner" role="alert">
                  <Icon name="checkCircle" size={16} /> {errors.form}
                </p>
              )}

              <div className="booking__row">
                {field('name', 'Full Name', true, errors.name, (
                  <input
                    id="bk-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Rahul Sharma"
                    value={values.name}
                    onChange={set('name')}
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? 'bk-name-error' : undefined}
                  />
                ))}

                {field('phone', 'Phone Number', true, errors.phone, (
                  <input
                    id="bk-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    value={values.phone}
                    onChange={set('phone')}
                    aria-invalid={!!errors.phone}
                    aria-describedby={errors.phone ? 'bk-phone-error' : undefined}
                  />
                ))}
              </div>

              <div className="booking__row">
                {field('email', 'Email', false, errors.email, (
                  <input
                    id="bk-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={values.email}
                    onChange={(e) => {
                      set('email')(e)
                      const v = e.target.value.trim()
                      if (v && !isValidEmail(v) && !errors.email)
                        setErrors((er) => ({ ...er, email: 'Enter a valid email address' }))
                    }}
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? 'bk-email-error' : undefined}
                  />
                ))}

                {field('treatment', 'Treatment / Service', true, errors.treatment, (
                  <div className="booking__select">
                    <select
                      id="bk-treatment"
                      name="treatment"
                      value={values.treatment}
                      onChange={set('treatment')}
                      aria-invalid={!!errors.treatment}
                      aria-describedby={errors.treatment ? 'bk-treatment-error' : undefined}
                    >
                      <option value="">Select a treatment…</option>
                      {treatmentOptions.map((t) => (
                        <option key={t} value={t}>{t}</option>
                      ))}
                    </select>
                    <Icon name="chevronDown" size={16} />
                  </div>
                ))}
              </div>

              <div className="booking__row">
                {field('date', 'Preferred Date', true, errors.date, (
                  <input
                    id="bk-date"
                    name="date"
                    type="date"
                    min={todayISO}
                    max={maxISO}
                    value={values.date}
                    onChange={set('date')}
                    aria-invalid={!!errors.date}
                    aria-describedby={errors.date ? 'bk-date-error' : undefined}
                  />
                ))}

                {field('time', 'Preferred Time', true, errors.time, (
                  <div className="booking__times" id="bk-time" role="radiogroup" aria-labelledby="bk-time-label">
                    <span id="bk-time-label" className="sr-only">Preferred time</span>
                    {settings.timeSlots.map((slot) => {
                      const selected = values.time === slot
                      return (
                        <label
                          key={slot}
                          className={`booking__time ${selected ? 'is-selected' : ''}`}
                        >
                          <input
                            type="radio"
                            name="time"
                            value={slot}
                            checked={selected}
                            onChange={set('time')}
                            className="sr-only"
                          />
                          {formatTime12h(slot)}
                        </label>
                      )
                    })}
                  </div>
                ))}
              </div>

              {field('message', 'Message (optional)', false, undefined, (
                <textarea
                  id="bk-message"
                  name="message"
                  rows="3"
                  placeholder="Anything we should know? (e.g. preferred doctor, symptoms…)"
                  value={values.message}
                  onChange={set('message')}
                />
              ))}

              <button
                type="submit"
                className="btn btn--primary btn--lg booking__submit"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="spinner" aria-hidden="true" /> Opening WhatsApp…
                  </>
                ) : (
                  <>
                    <Icon name="whatsapp" size={19} /> Confirm Appointment
                  </>
                )}
              </button>
              <p className="booking__microcopy">
                <Icon name="shield" size={13} /> Your details are only used to prepare your appointment
                message — nothing is stored on our server.
              </p>

              {isClosedDay(values.date) && values.date && (
                <p className="booking__hint" role="note">
                  <Icon name="clock" size={14} /> The clinic is closed on this day — please choose another date.
                </p>
              )}
            </form>
          )}
        </Reveal>
      </div>
    </section>
  )
}
